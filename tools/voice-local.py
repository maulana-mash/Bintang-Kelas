"""Offline fallback only. Real Gemini clips always take precedence and have independent file names."""
import json,subprocess,sys,pathlib,hashlib,re,tempfile
import sherpa_onnx as so
import numpy as np
from pathlib import Path
base=Path('android/app/src/main/assets/tts-id')
cfg=so.OfflineTtsConfig()
cfg.model.vits.model=str(base/'id.onnx')
cfg.model.vits.tokens=str(base/'tokens.txt')
cfg.model.vits.data_dir=str(base/'espeak-ng-data')
cfg.model.num_threads=3
engine=so.OfflineTts(cfg)
lines=json.loads(subprocess.check_output(['node','-e',"process.stdout.write(JSON.stringify(require('./tools/gen-voice-gemini.cjs').items()))"]))
dest=Path('web/assets/voice')
dest.mkdir(exist_ok=True,parents=True)
for idx,i in enumerate(lines):
    name=i['file']
    out=dest/('piper-'+name)
    if (dest/name).is_file() or out.is_file():continue
    v=int(hashlib.sha256(i['voiceName'].encode()).hexdigest()[:4],16)
    text=re.sub(r'(\d)\s*[×x]\s*(?=\d)',r'\1 kali ',i['teks']).replace(' + ',' ditambah ').replace(' - ',' dikurangi ').replace('÷',' dibagi ').replace('...',' titik titik ').replace('____',' titik titik ')
    text=re.sub(r'(\d):(\d\d)',r'\1 \2',text)
    a=engine.generate(text,speed=.94 if name.startswith('paud-') else .92+.015*(v%9))
    x=np.asarray(a.samples,dtype='<f4')
    if len(x)<8000 or not np.isfinite(x).all() or x.std()<.001:
        print('Periksa',name,flush=True)
        continue
    rate=int(a.sample_rate*(1.025 if name.startswith(('paud-','suara-')) else .97+.01*((v//9)%12)))
    with tempfile.TemporaryDirectory(dir='artifacts') as tmp:
        temp=Path(tmp)/out.name
        subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(rate),'-ac','1','-i','pipe:0','-af','acompressor=threshold=0.13:ratio=2:attack=8:release=110:makeup=1.4,alimiter=limit=0.92','-ar','24000','-ac','1','-c:a','aac','-profile:a','aac_low','-b:a','36k','-movflags','+faststart',str(temp)],input=x.tobytes(),check=True)
        temp.replace(out)
    if idx%10==0:print(idx+1,name,flush=True)
print('Piper selesai',flush=True)
