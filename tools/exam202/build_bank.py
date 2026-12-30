# -*- coding: utf-8 -*-
"""Kompiler web/js/examBank202.js dari 13 modul sumber di tools/exam202/.

Menjalankan:
1. Pengacakan deterministik & seimbang posisi kunci PG/MCMA agar distribusi merata.
2. Validasi ketat bebas duplikat internal & eksternal (bank19.js + data.js MAPEL_MODUL).
3. Validasi bebas bocoran, opsi unik, simbol Unicode, dan akurasi struktur.
"""
import hashlib
import json
import os
import random
import re
import subprocess
import sys
from collections import Counter, defaultdict

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import tka_6_mat
import tka_6_ind
import tka_9_mat
import tka_9_ind
import math_gen
import bindo_sd
import bindo_smp
import ppkn_sd
import ppkn_smp
import ipas_sd
import ipa_smp
import bing_sd
import bing_smp

STOP_WORDS = {
    'yang', 'dan', 'di', 'ke', 'dari', 'pada', 'untuk', 'dengan', 'adalah', 'atau',
    'dalam', 'ini', 'itu', 'sebagai', 'oleh', 'akan', 'tidak', 'jika', 'bila',
    'the', 'is', 'are', 'of', 'to', 'in', 'a', 'an', 'what', 'which', 'manakah',
    'berikut', 'soal', 'pernyataan', 'titik', 'empat', 'pilih', 'lebih', 'satu',
    'jawaban', 'benar', 'salah', 'sesuai', 'hasil', 'nilai',
}

def norm(s):
    s = re.sub(r'<[^>]+>', ' ', str(s or '')).lower()
    s = re.sub(r'[^a-z0-9\s]', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()

def tokens(s):
    return {w for w in norm(s).split() if len(w) >= 3 and w not in STOP_WORDS}

def seed_int(text):
    return int(hashlib.sha256(text.encode('utf-8')).hexdigest()[:12], 16)

def balance_pack_options(pack):
    """Acak opsi PG secara seimbang di tiap paket & MCMA secara deterministik."""
    pid = pack['id']
    rng = random.Random(seed_int('BK202-' + pid))
    pg_slots_by_len = {}
    for idx, q in enumerate(pack['soal']):
        t = q['type']
        if t == 'pg':
            n = len(q['opsi'])
            if n not in pg_slots_by_len:
                pg_slots_by_len[n] = []
            pg_slots_by_len[n].append(idx)
        elif t == 'mcma':
            opts = list(q['opsi'])
            rng.shuffle(opts)
            q['opsi'] = opts

    # Assign balanced target indices for PG of each option-count (3 or 4)
    for n, indices in pg_slots_by_len.items():
        targets = []
        full = len(indices) // n
        rem = len(indices) % n
        for pos in range(n):
            targets.extend([pos] * full)
        extra_positions = list(range(n))
        rng.shuffle(extra_positions)
        targets.extend(extra_positions[:rem])
        rng.shuffle(targets)
        # Avoid 3 identical target slots in a row when possible
        for k in range(2, len(targets)):
            if targets[k] == targets[k - 1] == targets[k - 2]:
                for j in range(k + 1, len(targets)):
                    if targets[j] != targets[k]:
                        targets[k], targets[j] = targets[j], targets[k]
                        break
        for q_idx, tgt in zip(indices, targets):
            q = pack['soal'][q_idx]
            key = q['kunci']
            distractors = [o for o in q['opsi'] if o != key]
            rng.shuffle(distractors)
            arranged = distractors[:tgt] + [key] + distractors[tgt:]
            q['opsi'] = arranged
    return pack

def load_external_questions():
    js = r"""
    const fs = require('fs');
    const b = JSON.parse(fs.readFileSync('web/js/bank19.js','utf8').match(/const bank19 = ([\s\S]+?);\s*$/)[1]);
    const bq = Object.values(b).flat().map(x => x.tanya);
    const dSrc = fs.readFileSync('web/js/data.js','utf8').replace(/^export /gm,'');
    const {MAPEL_MODUL} = Function(dSrc + '\nreturn {MAPEL_MODUL};')();
    const dq = Object.values(MAPEL_MODUL).flatMap(m => m.bab.flatMap(bb => bb.soal.map(x => x.tanya)));
    console.log(JSON.stringify({bank19: bq, data: dq}));
    """
    out = subprocess.check_output(['node', '-e', js], cwd=ROOT, encoding='utf-8')
    return json.loads(out)

def validate_packs(packs):
    errors = []
    seen = {}
    all_items = []
    global_pg4 = Counter()
    global_pg3 = Counter()
    kode_totals = Counter()

    for p in packs:
        pid = p['id']
        kode_totals[p['kode']] += len(p['soal'])
        pack_pg4 = Counter()
        for idx, q in enumerate(p['soal'], 1):
            t = q['type']
            nq = norm(q['tanya'])
            if nq in seen:
                errors.append(f"DUP INTERNAL: {pid}#{idx} == {seen[nq]} -> {q['tanya'][:60]}")
            else:
                seen[nq] = f"{pid}#{idx}"
            all_items.append((pid, idx, tokens(q['tanya']), q['tanya'][:70]))
            if not q.get('langkah') or any(len(s.strip()) < 4 for s in q['langkah']):
                errors.append(f"EMPTY LANGKAH: {pid}#{idx}")
            joined = q['tanya'] + ' ' + ' '.join(q.get('langkah', []))
            if re.search(r'(>=|<=|!=|\bTODO\b|\bFIXME\b|\bPlaceholder\b)', joined):
                errors.append(f"BAD FORMAT: {pid}#{idx} -> {joined[:80]}")
            if t == 'pg':
                if len(q['opsi']) not in (3, 4) or len(q['opsi']) != len(set(q['opsi'])):
                    errors.append(f"BAD PG OPTS: {pid}#{idx}")
                if q['kunci'] not in q['opsi']:
                    errors.append(f"BAD PG KEY: {pid}#{idx}")
                pos = q['opsi'].index(q['kunci'])
                if len(q['opsi']) == 4:
                    global_pg4[pos] += 1
                    pack_pg4[pos] += 1
                else:
                    global_pg3[pos] += 1
            elif t == 'bs':
                if q['opsi'] != ['Benar', 'Salah'] or q['kunci'] not in q['opsi']:
                    errors.append(f"BAD BS: {pid}#{idx}")
            elif t == 'isian':
                if not q.get('kunci') or not q.get('terima'):
                    errors.append(f"BAD ISIAN: {pid}#{idx}")
            elif t == 'mcma':
                if len(q['opsi']) < 4 or len(q['opsi']) != len(set(q['opsi'])):
                    errors.append(f"BAD MCMA OPTS: {pid}#{idx}")
                if len(q['kunci']) < 2 or not all(k in q['opsi'] for k in q['kunci']):
                    errors.append(f"BAD MCMA KEY: {pid}#{idx}")
            elif t == 'kategori':
                lbls = q.get('labelKategori', [])
                if len(lbls) != 2 or not q.get('pernyataan'):
                    errors.append(f"BAD KATEGORI: {pid}#{idx}")
                for st in q['pernyataan']:
                    if st.get('kunci') not in lbls:
                        errors.append(f"BAD KATEGORI KEY: {pid}#{idx}")
            else:
                errors.append(f"UNKNOWN TYPE: {pid}#{idx} {t}")
        if pack_pg4:
            vals = [pack_pg4[k] for k in range(4)]
            if max(vals) - min(vals) > 2:
                errors.append(f"UNBALANCED PACK {pid}: {dict(pack_pg4)}")

    # Internal near-dup (Jaccard >= 0.85, >= 6 tokens)
    inv = defaultdict(list)
    for i, (_, _, toks, _) in enumerate(all_items):
        for w in toks:
            inv[w].append(i)
    for i, (pid, qn, ti, raw) in enumerate(all_items):
        if len(ti) < 6:
            continue
        cands = Counter()
        for w in ti:
            for j in inv[w]:
                if j > i:
                    cands[j] += 1
        for j, inter in cands.items():
            if inter < 5:
                continue
            tj = all_items[j][2]
            if len(tj) < 6:
                continue
            jacc = inter / len(ti | tj)
            if jacc >= 0.85:
                errors.append(f"NEAR-DUP INTERNAL ({jacc:.2f}): {pid}#{qn} vs {all_items[j][0]}#{all_items[j][1]} | {raw}")

    # External checks against bank19.js & data.js
    ext = load_external_questions()
    ext_map = {norm(x): 'bank19' for x in ext['bank19']}
    for x in ext['data']:
        ext_map[norm(x)] = 'data'
    for p in packs:
        for idx, q in enumerate(p['soal'], 1):
            nq = norm(q['tanya'])
            if nq in ext_map:
                errors.append(f"DUP EXTERNAL ({ext_map[nq]}): {p['id']}#{idx} -> {q['tanya'][:60]}")

    ext_items = [(src, tokens(x), x[:65]) for src, arr in [('bank19', ext['bank19']), ('data', ext['data'])] for x in arr]
    einv = defaultdict(list)
    for i, (_, toks, _) in enumerate(ext_items):
        for w in toks:
            einv[w].append(i)
    for pid, qn, ti, raw in all_items:
        if len(ti) < 6:
            continue
        cands = Counter()
        for w in ti:
            for j in einv[w]:
                cands[j] += 1
        for j, inter in cands.items():
            if inter < 5:
                continue
            tj = ext_items[j][1]
            if len(tj) < 6:
                continue
            jacc = inter / len(ti | tj)
            if jacc >= 0.85:
                errors.append(f"NEAR-DUP EXTERNAL ({jacc:.2f} {ext_items[j][0]}): {pid}#{qn} | {raw} ~~ {ext_items[j][2]}")

    print(f"Packs: {len(packs)} | Questions: {sum(kode_totals.values())} | Breakdown: {dict(kode_totals)}")
    print(f"PG 4-opt key distribution (A/B/C/D): {[global_pg4[i] for i in range(4)]}")
    print(f"PG 3-opt key distribution (A/B/C):   {[global_pg3[i] for i in range(3)]}")
    if errors:
        print(f"FAILED with {len(errors)} error(s):")
        for e in errors[:40]:
            print("  -", e)
        sys.exit(1)
    print("ALL BUILD VALIDATIONS PASSED (0 duplicates, 0 near-duplicates, balanced keys)!")

def main():
    packs = [tka_6_mat.build(), tka_6_ind.build(), tka_9_mat.build(), tka_9_ind.build()]
    for mod in [math_gen, bindo_sd, bindo_smp, ppkn_sd, ppkn_smp, ipas_sd, ipa_smp, bing_sd, bing_smp]:
        packs.extend(mod.build_all())

    # Sort packs nicely by kode -> kelas -> mapel order
    kode_order = {'STS': 0, 'SAS': 1, 'TKA': 2}
    mapel_order = {
        'matematika': 0,
        'bahasa-indonesia': 1,
        'ipas': 2,
        'ipa': 2,
        'bahasa-inggris': 3,
        'pendidikan-pancasila': 4,
    }
    packs.sort(key=lambda p: (kode_order[p['kode']], p['kelas'], mapel_order.get(p['mapel'], 9)))
    packs = [balance_pack_options(p) for p in packs]
    validate_packs(packs)

    bank_obj = {p['id']: p for p in packs}
    out_path = os.path.join(ROOT, 'web', 'js', 'examBank202.js')
    header = (
        "// Bank soal mandiri Latihan Ujian (#/ujian): STS, SAS, dan TKA (EYD Edisi V).\n"
        "// Dihasilkan oleh tools/exam202/build_bank.py — sunting modul sumber lalu jalankan ulang.\n"
        "// Latihan mandiri menyerupai format resmi, bukan soal resmi pemerintah/sekolah.\n"
    )
    js = (
        header
        + "export const EXAM_BANK_202 = "
        + json.dumps(bank_obj, ensure_ascii=False, separators=(',', ':'))
        + ";\n\n"
        + "export function getExamPack202(kode, kelas, mapel) {\n"
        + "  const key = `${kode}-${Number(kelas)}-${mapel}`;\n"
        + "  return Object.hasOwn(EXAM_BANK_202, key) ? EXAM_BANK_202[key] : null;\n"
        + "}\n\n"
        + "export function getExamSubjects202(kode, kelas) {\n"
        + "  const k = Number(kelas);\n"
        + "  if (kode === 'TKA') {\n"
        + "    if (![6, 9].includes(k)) return [];\n"
        + "    return [\n"
        + "      { key: 'matematika', label: 'Matematika' },\n"
        + "      { key: 'bahasa-indonesia', label: 'Bahasa Indonesia' },\n"
        + "    ];\n"
        + "  }\n"
        + "  if (k <= 2) {\n"
        + "    return [\n"
        + "      { key: 'matematika', label: 'Matematika' },\n"
        + "      { key: 'bahasa-indonesia', label: 'Bahasa Indonesia' },\n"
        + "      { key: 'pendidikan-pancasila', label: 'Pendidikan Pancasila' },\n"
        + "    ];\n"
        + "  }\n"
        + "  if (k <= 6) {\n"
        + "    return [\n"
        + "      { key: 'matematika', label: 'Matematika' },\n"
        + "      { key: 'bahasa-indonesia', label: 'Bahasa Indonesia' },\n"
        + "      { key: 'ipas', label: 'IPAS' },\n"
        + "      { key: 'bahasa-inggris', label: 'Bahasa Inggris' },\n"
        + "      { key: 'pendidikan-pancasila', label: 'Pendidikan Pancasila' },\n"
        + "    ];\n"
        + "  }\n"
        + "  return [\n"
        + "    { key: 'matematika', label: 'Matematika' },\n"
        + "    { key: 'bahasa-indonesia', label: 'Bahasa Indonesia' },\n"
        + "    { key: 'ipa', label: 'IPA' },\n"
        + "    { key: 'bahasa-inggris', label: 'Bahasa Inggris' },\n"
        + "    { key: 'pendidikan-pancasila', label: 'Pendidikan Pancasila' },\n"
        + "  ];\n"
        + "}\n\n"
        + "export function getExamGrades202(kode) {\n"
        + "  return kode === 'TKA' ? [6, 9] : [1, 2, 3, 4, 5, 6, 7, 8, 9];\n"
        + "}\n"
    )
    with open(out_path, 'w', encoding='utf-8', newline='\n') as f:
        f.write(js)
    print(f"Wrote {out_path} ({len(js.encode('utf-8')):,} bytes)")

if __name__ == '__main__':
    main()
