import { settings, write } from './ui.js';
import { wallet } from './wallet.js';

// ============================================================================
// Mesin Soundscape & Musik Dunia Koko (BGS + BGM Adaptif 100% Offline)
// - 6 Dunia unik: Orbit, Laut, Rimba, Es, Nusantara, Surya
// - Lapisan 1 (BGS): Atmosfer lingkungan stereo terus-menerus + kejadian alam
//   organik acak (gelembung & paus, kicau burung, suling & angklung, bintang
//   jatuh, kristal aurora, harpa & burung api) agar terasa hidup di dalam game.
// - Lapisan 2 (BGM): Komposisi 4 bagian (A Tema -> B Petualangan -> C Jeda
//   Keajaiban -> D Puncak Ceria = 16 bar / 256 langkah) + variasi generatif
//   halus & stereo delay hangat agar tidak monoton berulang-ulang.
// - Lapisan 3 (Reaktif): Adaptif konteks halaman (explore / focusPlay / closet)
//   + stinger musikal sesuai tangga nada kostum saat tap Koko, ganti kostum,
//   jawaban benar/keliru, dan misi selesai.
// ============================================================================

const bgmHz = (m) => 440 * Math.pow(2, (m - 69) / 12);
const bgmPick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const bgmRand = (min, max) => min + Math.random() * (max - min);

const BGM_WORLDS = {
  orbit: {
    name: 'Galaksi Ungu · Ruang Angkasa',
    shortName: 'Galaksi Ungu',
    bpm: 112,
    swing: 0.025,
    scale: [60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84], // C Major Pentatonic
    leadVoice: 'spaceRhodes',
    counterVoice: 'stardust',
    bassVoice: 'warmBass',
    padType: 'sine',
    percMode: 'orbit',
    ambFreq: 310,
    ambQ: 1.4,
    ambGain: 0.14,
    ambLfoHz: 0.11,
    ambLfoDepth: 140,
    droneMidi: [48, 55],
    droneGain: 0.036,
    delayL: 0.27,
    delayR: 0.4,
    delaySend: 0.34,
    eventMin: 2.8,
    eventMax: 5.4,
    leadVol: 0.11,
    counterVol: 0.06,
    bassVol: 0.115,
    padVol: 0.038,
    sections: {
      // A: Tema Melayang Angkasa (4 bar, 64 langkah)
      A: {
        chords: [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 67]],
        bass: [48, 45, 41, 43],
        lead: [
          72, 0, 0, 76, 79, 0, 76, 0, 84, 0, 81, 0, 79, 0, 0, 0,
          76, 0, 0, 72, 74, 0, 76, 0, 79, 0, 76, 74, 72, 0, 0, 0,
          69, 0, 72, 0, 76, 0, 79, 0, 81, 0, 79, 76, 74, 0, 0, 0,
          74, 0, 79, 0, 83, 0, 79, 0, 76, 0, 74, 0, 72, 0, 0, 0,
        ],
        counter: [
          0, 0, 79, 0, 0, 0, 84, 0, 0, 79, 0, 0, 0, 76, 0, 0,
          0, 0, 76, 0, 0, 0, 81, 0, 0, 76, 0, 0, 0, 72, 0, 0,
          0, 0, 77, 0, 0, 0, 81, 0, 0, 77, 0, 0, 0, 72, 0, 0,
          0, 0, 79, 0, 0, 0, 83, 0, 0, 79, 0, 74, 0, 0, 0, 0,
        ],
        energy: 0.78,
      },
      // B: Menjelajah Planet Baru
      B: {
        chords: [[53, 57, 60, 64], [55, 59, 62, 67], [52, 55, 59, 64], [57, 60, 64, 67]],
        bass: [41, 43, 40, 45],
        lead: [
          81, 0, 79, 0, 76, 0, 72, 76, 79, 0, 81, 0, 84, 0, 0, 0,
          83, 0, 81, 0, 79, 0, 74, 79, 83, 0, 79, 0, 76, 0, 0, 0,
          79, 0, 76, 0, 74, 0, 76, 79, 84, 0, 83, 0, 79, 0, 0, 0,
          81, 0, 79, 76, 74, 0, 76, 0, 72, 0, 0, 0, 76, 0, 79, 0,
        ],
        counter: [
          0, 72, 0, 77, 0, 81, 0, 77, 0, 72, 0, 77, 0, 81, 0, 84,
          0, 74, 0, 79, 0, 83, 0, 79, 0, 74, 0, 79, 0, 83, 0, 79,
          0, 71, 0, 76, 0, 79, 0, 76, 0, 71, 0, 76, 0, 79, 0, 83,
          0, 72, 0, 76, 0, 81, 0, 76, 0, 72, 0, 76, 0, 81, 0, 76,
        ],
        energy: 1.0,
      },
      // C: Jeda Keajaiban Nebula (drum rehat, suasana angkasa menonjol)
      C: {
        chords: [[53, 57, 60, 67], [60, 64, 67, 74], [50, 53, 57, 64], [55, 59, 62, 69]],
        bass: [41, 48, 38, 43],
        lead: [
          84, 0, 0, 0, 81, 0, 0, 0, 79, 0, 0, 76, 74, 0, 0, 0,
          76, 0, 0, 0, 79, 0, 0, 0, 84, 0, 0, 0, 0, 0, 0, 0,
          81, 0, 0, 0, 79, 0, 76, 0, 74, 0, 0, 72, 74, 0, 0, 0,
          79, 0, 0, 0, 83, 0, 0, 0, 86, 0, 0, 84, 79, 0, 0, 0,
        ],
        counter: [
          0, 0, 0, 88, 0, 0, 0, 84, 0, 0, 0, 81, 0, 0, 0, 0,
          0, 0, 0, 86, 0, 0, 0, 84, 0, 0, 0, 79, 0, 0, 0, 0,
          0, 0, 0, 84, 0, 0, 0, 81, 0, 0, 0, 77, 0, 0, 0, 0,
          0, 0, 0, 83, 0, 0, 0, 86, 0, 0, 0, 91, 0, 0, 0, 0,
        ],
        energy: 0.25,
      },
      // D: Terbang Bersama Roket Koko (klimaks ceria kembali ke A)
      D: {
        chords: [[60, 64, 67, 72], [55, 59, 62, 67], [57, 60, 64, 69], [53, 57, 60, 67]],
        bass: [48, 43, 45, 41],
        lead: [
          84, 0, 81, 0, 79, 0, 76, 79, 84, 0, 86, 0, 84, 0, 79, 0,
          83, 0, 79, 0, 76, 0, 74, 76, 79, 0, 83, 0, 79, 0, 0, 0,
          81, 0, 79, 0, 76, 0, 72, 76, 79, 0, 81, 0, 84, 0, 81, 0,
          79, 0, 76, 0, 74, 0, 72, 74, 76, 0, 79, 0, 72, 0, 0, 0,
        ],
        counter: [
          0, 76, 0, 79, 0, 84, 0, 79, 0, 76, 0, 79, 0, 84, 0, 88,
          0, 74, 0, 79, 0, 83, 0, 79, 0, 74, 0, 79, 0, 83, 0, 79,
          0, 72, 0, 76, 0, 81, 0, 76, 0, 72, 0, 76, 0, 81, 0, 84,
          0, 72, 0, 77, 0, 81, 0, 79, 0, 74, 0, 79, 0, 83, 0, 79,
        ],
        energy: 0.95,
      },
    },
  },

  laut: {
    name: 'Samudra Bintang · Bawah Laut',
    shortName: 'Samudra Bintang',
    bpm: 102,
    swing: 0.06,
    scale: [53, 55, 57, 60, 62, 65, 67, 69, 72, 74, 77], // F Major Pentatonic
    leadVoice: 'marimba',
    counterVoice: 'aquaHarp',
    bassVoice: 'deepWave',
    padType: 'sine',
    percMode: 'laut',
    ambFreq: 250,
    ambQ: 1.9,
    ambGain: 0.24,
    ambLfoHz: 0.14,
    ambLfoDepth: 175,
    droneMidi: [41, 48],
    droneGain: 0.034,
    delayL: 0.31,
    delayR: 0.46,
    delaySend: 0.38,
    eventMin: 2.3,
    eventMax: 4.6,
    leadVol: 0.125,
    counterVol: 0.068,
    bassVol: 0.12,
    padVol: 0.038,
    sections: {
      A: {
        chords: [[53, 57, 60, 64], [55, 60, 64, 67], [50, 53, 57, 60], [58, 62, 65, 69]],
        bass: [41, 48, 38, 46],
        lead: [
          69, 0, 0, 72, 77, 0, 74, 0, 72, 0, 69, 0, 72, 0, 0, 0,
          72, 0, 0, 76, 79, 0, 76, 0, 74, 0, 72, 0, 67, 0, 0, 0,
          69, 0, 74, 0, 77, 0, 81, 0, 79, 0, 77, 74, 72, 0, 0, 0,
          70, 0, 74, 0, 77, 0, 74, 0, 72, 0, 76, 0, 77, 0, 0, 0,
        ],
        counter: [
          0, 0, 77, 0, 0, 81, 0, 0, 0, 77, 0, 0, 81, 0, 84, 0,
          0, 0, 76, 0, 0, 79, 0, 0, 0, 76, 0, 0, 79, 0, 84, 0,
          0, 0, 74, 0, 0, 77, 0, 0, 0, 81, 0, 0, 77, 0, 74, 0,
          0, 0, 74, 0, 0, 77, 0, 0, 0, 79, 0, 0, 84, 0, 0, 0,
        ],
        energy: 0.72,
      },
      B: {
        chords: [[58, 62, 65, 69], [53, 57, 60, 64], [55, 58, 62, 65], [55, 60, 64, 67]],
        bass: [46, 41, 43, 48],
        lead: [
          77, 0, 74, 0, 70, 0, 74, 77, 81, 0, 77, 0, 74, 0, 0, 0,
          81, 0, 77, 0, 72, 0, 74, 77, 79, 0, 77, 0, 72, 0, 0, 0,
          74, 0, 77, 0, 79, 0, 81, 0, 82, 0, 81, 79, 77, 0, 74, 0,
          76, 0, 79, 0, 84, 0, 81, 79, 76, 0, 74, 0, 72, 0, 0, 0,
        ],
        counter: [
          0, 74, 0, 77, 0, 81, 0, 77, 0, 74, 0, 77, 0, 82, 0, 81,
          0, 72, 0, 77, 0, 81, 0, 77, 0, 72, 0, 77, 0, 81, 0, 77,
          0, 70, 0, 74, 0, 79, 0, 74, 0, 70, 0, 74, 0, 79, 0, 82,
          0, 72, 0, 76, 0, 79, 0, 84, 0, 79, 0, 76, 0, 79, 0, 72,
        ],
        energy: 0.95,
      },
      C: {
        // Jeda arus laut tenang: paus & gelembung terdengar jelas!
        chords: [[50, 53, 57, 64], [58, 62, 65, 69], [53, 57, 60, 67], [55, 60, 64, 69]],
        bass: [38, 46, 41, 48],
        lead: [
          81, 0, 0, 0, 77, 0, 0, 0, 74, 0, 0, 72, 69, 0, 0, 0,
          74, 0, 0, 0, 77, 0, 0, 0, 81, 0, 0, 0, 0, 0, 0, 0,
          79, 0, 0, 0, 77, 0, 74, 0, 72, 0, 0, 69, 72, 0, 0, 0,
          76, 0, 0, 0, 79, 0, 0, 0, 84, 0, 0, 81, 79, 0, 0, 0,
        ],
        counter: [
          0, 0, 0, 81, 0, 0, 0, 77, 0, 0, 0, 74, 0, 0, 0, 0,
          0, 0, 0, 82, 0, 0, 0, 77, 0, 0, 0, 74, 0, 0, 0, 0,
          0, 0, 0, 81, 0, 0, 0, 77, 0, 0, 0, 72, 0, 0, 0, 0,
          0, 0, 0, 84, 0, 0, 0, 79, 0, 0, 0, 76, 0, 0, 0, 0,
        ],
        energy: 0.22,
      },
      D: {
        chords: [[53, 57, 60, 65], [58, 62, 65, 70], [50, 53, 57, 62], [55, 60, 64, 67]],
        bass: [41, 46, 38, 48],
        lead: [
          77, 0, 81, 0, 84, 0, 81, 77, 79, 0, 77, 0, 74, 0, 72, 0,
          74, 0, 77, 0, 82, 0, 81, 77, 74, 0, 77, 0, 79, 0, 0, 0,
          81, 0, 77, 0, 74, 0, 72, 74, 77, 0, 81, 0, 77, 0, 74, 0,
          76, 0, 74, 0, 72, 0, 74, 76, 77, 0, 81, 0, 77, 0, 0, 0,
        ],
        counter: [
          0, 77, 0, 81, 0, 84, 0, 81, 0, 77, 0, 72, 0, 77, 0, 81,
          0, 74, 0, 77, 0, 82, 0, 77, 0, 74, 0, 77, 0, 81, 0, 77,
          0, 74, 0, 77, 0, 81, 0, 77, 0, 74, 0, 77, 0, 81, 0, 74,
          0, 76, 0, 79, 0, 84, 0, 79, 0, 76, 0, 79, 0, 77, 0, 0,
        ],
        energy: 0.92,
      },
    },
  },

  rimba: {
    name: 'Hutan Kunang-kunang · Rimba',
    shortName: 'Hutan Rimba',
    bpm: 108,
    swing: 0.045,
    scale: [55, 57, 59, 62, 64, 67, 69, 71, 74, 76, 79], // G Major Pentatonic
    leadVoice: 'kalimba',
    counterVoice: 'woodFlute',
    bassVoice: 'warmBass',
    padType: 'triangle',
    percMode: 'rimba',
    ambFreq: 840,
    ambQ: 1.5,
    ambGain: 0.15,
    ambLfoHz: 0.16,
    ambLfoDepth: 340,
    droneMidi: [43, 50],
    droneGain: 0.028,
    delayL: 0.25,
    delayR: 0.37,
    delaySend: 0.3,
    eventMin: 2.1,
    eventMax: 4.4,
    leadVol: 0.13,
    counterVol: 0.065,
    bassVol: 0.115,
    padVol: 0.03,
    sections: {
      A: {
        chords: [[55, 59, 62, 66], [54, 57, 62, 66], [52, 55, 59, 62], [55, 60, 64, 67]],
        bass: [43, 50, 40, 48],
        lead: [
          71, 0, 74, 0, 79, 0, 76, 74, 71, 0, 67, 0, 71, 0, 74, 0,
          74, 0, 78, 0, 81, 0, 78, 74, 76, 0, 74, 0, 71, 0, 0, 0,
          76, 0, 79, 0, 83, 0, 79, 0, 76, 0, 74, 71, 74, 0, 0, 0,
          72, 0, 76, 0, 79, 0, 76, 0, 74, 0, 78, 0, 79, 0, 0, 0,
        ],
        counter: [
          79, 0, 0, 0, 0, 0, 83, 0, 79, 0, 0, 0, 74, 0, 0, 0,
          78, 0, 0, 0, 0, 0, 81, 0, 78, 0, 0, 0, 74, 0, 0, 0,
          79, 0, 0, 0, 0, 0, 83, 0, 79, 0, 0, 0, 76, 0, 0, 0,
          79, 0, 0, 0, 76, 0, 0, 0, 81, 0, 0, 0, 78, 0, 0, 0,
        ],
        energy: 0.78,
      },
      B: {
        chords: [[55, 60, 64, 67], [55, 59, 62, 67], [57, 60, 64, 67], [54, 57, 62, 66]],
        bass: [48, 43, 45, 50],
        lead: [
          79, 0, 76, 0, 72, 0, 76, 79, 83, 0, 79, 0, 76, 0, 0, 0,
          83, 0, 79, 0, 74, 0, 76, 79, 81, 0, 79, 0, 74, 0, 0, 0,
          76, 0, 79, 0, 81, 0, 84, 0, 83, 0, 81, 79, 76, 0, 74, 0,
          78, 0, 81, 0, 86, 0, 83, 81, 78, 0, 74, 0, 76, 0, 0, 0,
        ],
        counter: [
          0, 0, 84, 0, 0, 0, 79, 0, 0, 0, 83, 0, 0, 0, 79, 0,
          0, 0, 83, 0, 0, 0, 79, 0, 0, 0, 81, 0, 0, 0, 74, 0,
          0, 0, 84, 0, 0, 0, 81, 0, 0, 0, 79, 0, 0, 0, 76, 0,
          0, 0, 86, 0, 0, 0, 81, 0, 0, 0, 78, 0, 0, 0, 74, 0,
        ],
        energy: 1.0,
      },
      C: {
        // Jeda hutan berkilau kunang-kunang (seruling kayu bernyanyi lembut)
        chords: [[52, 55, 59, 66], [55, 60, 64, 71], [55, 59, 62, 69], [54, 57, 62, 67]],
        bass: [40, 48, 43, 50],
        lead: [
          79, 0, 0, 0, 76, 0, 0, 0, 74, 0, 0, 71, 74, 0, 0, 0,
          76, 0, 0, 0, 79, 0, 0, 0, 83, 0, 0, 0, 0, 0, 0, 0,
          81, 0, 0, 0, 79, 0, 74, 0, 71, 0, 0, 74, 76, 0, 0, 0,
          78, 0, 0, 0, 81, 0, 0, 0, 83, 0, 0, 81, 78, 0, 0, 0,
        ],
        counter: [
          0, 0, 0, 83, 0, 0, 0, 79, 0, 0, 0, 76, 0, 0, 0, 0,
          0, 0, 0, 84, 0, 0, 0, 79, 0, 0, 0, 76, 0, 0, 0, 0,
          0, 0, 0, 83, 0, 0, 0, 79, 0, 0, 0, 74, 0, 0, 0, 0,
          0, 0, 0, 86, 0, 0, 0, 81, 0, 0, 0, 78, 0, 0, 0, 0,
        ],
        energy: 0.25,
      },
      D: {
        chords: [[55, 59, 62, 67], [52, 55, 59, 64], [55, 60, 64, 67], [54, 57, 62, 66]],
        bass: [43, 40, 48, 50],
        lead: [
          83, 0, 79, 0, 76, 0, 74, 76, 79, 0, 83, 0, 86, 0, 83, 0,
          79, 0, 76, 0, 74, 0, 71, 74, 76, 0, 79, 0, 76, 0, 0, 0,
          79, 0, 76, 0, 72, 0, 76, 79, 84, 0, 83, 0, 79, 0, 76, 0,
          78, 0, 76, 0, 74, 0, 76, 78, 79, 0, 83, 0, 79, 0, 0, 0,
        ],
        counter: [
          0, 74, 0, 79, 0, 83, 0, 79, 0, 74, 0, 79, 0, 83, 0, 86,
          0, 71, 0, 76, 0, 79, 0, 76, 0, 71, 0, 76, 0, 79, 0, 76,
          0, 72, 0, 76, 0, 79, 0, 84, 0, 79, 0, 76, 0, 79, 0, 76,
          0, 74, 0, 78, 0, 81, 0, 78, 0, 74, 0, 78, 0, 79, 0, 0,
        ],
        energy: 0.94,
      },
    },
  },

  es: {
    name: 'Aurora Salju · Negeri Es',
    shortName: 'Aurora Salju',
    bpm: 106,
    swing: 0.02,
    scale: [62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86], // D Major Pentatonic
    leadVoice: 'celesta',
    counterVoice: 'stardust',
    bassVoice: 'warmBass',
    padType: 'sine',
    percMode: 'es',
    ambFreq: 1100,
    ambQ: 1.7,
    ambGain: 0.14,
    ambLfoHz: 0.09,
    ambLfoDepth: 420,
    droneMidi: [50, 57],
    droneGain: 0.036,
    delayL: 0.3,
    delayR: 0.44,
    delaySend: 0.4,
    eventMin: 2.4,
    eventMax: 5.0,
    leadVol: 0.112,
    counterVol: 0.062,
    bassVol: 0.105,
    padVol: 0.042,
    sections: {
      A: {
        chords: [[62, 66, 69, 73], [61, 64, 69, 73], [59, 62, 66, 69], [59, 62, 67, 71]],
        bass: [50, 45, 47, 43],
        lead: [
          74, 0, 78, 0, 81, 0, 86, 0, 85, 0, 81, 0, 78, 0, 0, 0,
          76, 0, 81, 0, 85, 0, 81, 0, 78, 0, 76, 0, 74, 0, 0, 0,
          78, 0, 81, 0, 83, 0, 86, 0, 85, 0, 83, 81, 78, 0, 0, 0,
          79, 0, 78, 0, 76, 0, 78, 79, 81, 0, 85, 0, 86, 0, 0, 0,
        ],
        counter: [
          0, 0, 86, 0, 0, 81, 0, 0, 0, 86, 0, 0, 81, 0, 78, 0,
          0, 0, 85, 0, 0, 81, 0, 0, 0, 85, 0, 0, 81, 0, 76, 0,
          0, 0, 83, 0, 0, 78, 0, 0, 0, 83, 0, 0, 78, 0, 74, 0,
          0, 0, 83, 0, 0, 79, 0, 0, 0, 85, 0, 0, 88, 0, 0, 0,
        ],
        energy: 0.72,
      },
      B: {
        chords: [[59, 62, 67, 71], [62, 66, 69, 74], [61, 64, 69, 73], [59, 62, 66, 71]],
        bass: [43, 50, 45, 47],
        lead: [
          83, 0, 81, 0, 79, 0, 78, 79, 83, 0, 86, 0, 83, 0, 0, 0,
          86, 0, 85, 0, 81, 0, 78, 81, 86, 0, 81, 0, 78, 0, 0, 0,
          85, 0, 81, 0, 76, 0, 81, 85, 88, 0, 85, 0, 81, 0, 0, 0,
          83, 0, 81, 78, 76, 0, 78, 0, 74, 0, 0, 0, 78, 0, 81, 0,
        ],
        counter: [
          0, 79, 0, 83, 0, 86, 0, 83, 0, 79, 0, 83, 0, 86, 0, 91,
          0, 78, 0, 81, 0, 86, 0, 81, 0, 78, 0, 81, 0, 86, 0, 81,
          0, 76, 0, 81, 0, 85, 0, 81, 0, 76, 0, 81, 0, 85, 0, 88,
          0, 78, 0, 83, 0, 86, 0, 83, 0, 78, 0, 83, 0, 86, 0, 83,
        ],
        energy: 0.94,
      },
      C: {
        // Jeda salju & aurora berkilau tenang
        chords: [[59, 62, 66, 73], [59, 62, 67, 74], [62, 66, 69, 76], [61, 64, 69, 76]],
        bass: [47, 43, 50, 45],
        lead: [
          86, 0, 0, 0, 83, 0, 0, 0, 81, 0, 0, 78, 76, 0, 0, 0,
          79, 0, 0, 0, 83, 0, 0, 0, 86, 0, 0, 0, 0, 0, 0, 0,
          85, 0, 0, 0, 81, 0, 78, 0, 76, 0, 0, 74, 78, 0, 0, 0,
          81, 0, 0, 0, 85, 0, 0, 0, 88, 0, 0, 86, 81, 0, 0, 0,
        ],
        counter: [
          0, 0, 0, 90, 0, 0, 0, 86, 0, 0, 0, 83, 0, 0, 0, 0,
          0, 0, 0, 91, 0, 0, 0, 86, 0, 0, 0, 83, 0, 0, 0, 0,
          0, 0, 0, 88, 0, 0, 0, 86, 0, 0, 0, 81, 0, 0, 0, 0,
          0, 0, 0, 88, 0, 0, 0, 85, 0, 0, 0, 81, 0, 0, 0, 0,
        ],
        energy: 0.2,
      },
      D: {
        chords: [[62, 66, 69, 74], [59, 62, 67, 71], [61, 64, 69, 73], [62, 66, 69, 74]],
        bass: [50, 43, 45, 50],
        lead: [
          86, 0, 85, 0, 81, 0, 78, 81, 86, 0, 88, 0, 86, 0, 81, 0,
          83, 0, 81, 0, 79, 0, 78, 79, 83, 0, 86, 0, 83, 0, 0, 0,
          85, 0, 81, 0, 78, 0, 76, 78, 81, 0, 85, 0, 88, 0, 85, 0,
          86, 0, 81, 0, 78, 0, 76, 78, 81, 0, 85, 0, 86, 0, 0, 0,
        ],
        counter: [
          0, 78, 0, 81, 0, 86, 0, 81, 0, 78, 0, 81, 0, 86, 0, 90,
          0, 79, 0, 83, 0, 86, 0, 83, 0, 79, 0, 83, 0, 86, 0, 83,
          0, 76, 0, 81, 0, 85, 0, 81, 0, 76, 0, 81, 0, 85, 0, 88,
          0, 78, 0, 81, 0, 86, 0, 81, 0, 78, 0, 81, 0, 86, 0, 0,
        ],
        energy: 0.9,
      },
    },
  },

  nusantara: {
    name: 'Pesona Nusantara · Gamelan & Suling',
    shortName: 'Pesona Nusantara',
    bpm: 110,
    swing: 0.02,
    scale: [60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84], // Slendro ceria (C D E G A)
    leadVoice: 'gamelan',
    counterVoice: 'bonang',
    bassVoice: 'gong',
    padType: 'sine',
    percMode: 'nusantara',
    ambFreq: 560,
    ambQ: 1.5,
    ambGain: 0.13,
    ambLfoHz: 0.13,
    ambLfoDepth: 220,
    droneMidi: [48, 55],
    droneGain: 0.03,
    delayL: 0.26,
    delayR: 0.39,
    delaySend: 0.32,
    eventMin: 2.3,
    eventMax: 4.8,
    leadVol: 0.115,
    counterVol: 0.064,
    bassVol: 0.14,
    padVol: 0.026,
    sections: {
      A: {
        // Balungan Slendro ceria menyambut penjelajah Nusantara
        chords: [[60, 64, 67], [62, 67, 69], [60, 64, 69], [62, 67, 72]],
        bass: [48, 50, 45, 48],
        lead: [
          72, 0, 74, 0, 76, 0, 79, 0, 81, 0, 79, 0, 76, 0, 74, 0,
          76, 0, 79, 0, 81, 0, 84, 0, 81, 0, 79, 0, 74, 0, 0, 0,
          79, 0, 81, 0, 84, 0, 81, 79, 76, 0, 74, 0, 72, 0, 74, 0,
          76, 0, 79, 0, 76, 0, 74, 0, 72, 0, 74, 0, 72, 0, 0, 0,
        ],
        counter: [
          0, 79, 0, 84, 0, 79, 0, 84, 0, 81, 0, 84, 0, 79, 0, 76,
          0, 79, 0, 81, 0, 84, 0, 81, 0, 79, 0, 76, 0, 79, 0, 74,
          0, 81, 0, 84, 0, 81, 0, 79, 0, 76, 0, 79, 0, 74, 0, 76,
          0, 79, 0, 84, 0, 79, 0, 76, 0, 74, 0, 76, 0, 79, 0, 72,
        ],
        energy: 0.8,
      },
      B: {
        // Kotekan riang keliling pulau Nusantara
        chords: [[64, 67, 72], [62, 67, 69], [60, 67, 69], [62, 67, 72]],
        bass: [52, 50, 45, 48],
        lead: [
          84, 0, 81, 0, 79, 0, 81, 84, 81, 0, 79, 0, 76, 0, 79, 0,
          81, 0, 79, 0, 76, 0, 74, 76, 79, 0, 81, 0, 79, 0, 0, 0,
          76, 0, 79, 0, 84, 0, 81, 0, 79, 0, 76, 74, 72, 0, 76, 0,
          79, 0, 81, 0, 84, 0, 81, 79, 76, 0, 74, 0, 72, 0, 0, 0,
        ],
        counter: [
          0, 84, 0, 86, 0, 84, 0, 81, 0, 84, 0, 81, 0, 79, 0, 81,
          0, 81, 0, 84, 0, 81, 0, 79, 0, 81, 0, 79, 0, 76, 0, 79,
          0, 79, 0, 84, 0, 81, 0, 84, 0, 79, 0, 76, 0, 74, 0, 79,
          0, 81, 0, 84, 0, 86, 0, 84, 0, 81, 0, 79, 0, 76, 0, 74,
        ],
        energy: 1.0,
      },
      C: {
        // Jeda Suling Bambu syahdu di desa adat (kendang melambat, gong berdenyut lembut)
        chords: [[60, 67, 69], [62, 67, 72], [60, 64, 69], [62, 67, 74]],
        bass: [45, 50, 48, 50],
        lead: [
          81, 0, 0, 0, 79, 0, 76, 0, 74, 0, 0, 72, 74, 0, 0, 0,
          76, 0, 0, 0, 79, 0, 81, 0, 84, 0, 0, 0, 0, 0, 0, 0,
          81, 0, 0, 79, 76, 0, 0, 74, 72, 0, 0, 74, 76, 0, 0, 0,
          79, 0, 0, 0, 81, 0, 0, 79, 74, 0, 0, 76, 72, 0, 0, 0,
        ],
        counter: [
          0, 0, 0, 84, 0, 0, 0, 81, 0, 0, 0, 79, 0, 0, 0, 0,
          0, 0, 0, 86, 0, 0, 0, 84, 0, 0, 0, 79, 0, 0, 0, 0,
          0, 0, 0, 84, 0, 0, 0, 79, 0, 0, 0, 76, 0, 0, 0, 0,
          0, 0, 0, 81, 0, 0, 0, 79, 0, 0, 0, 84, 0, 0, 0, 0,
        ],
        energy: 0.28,
        useFluteLead: true,
      },
      D: {
        // Pesta Panen Nusantara (semua gamelan + kendang kembali riang)
        chords: [[60, 64, 67], [62, 67, 72], [60, 64, 69], [62, 67, 72]],
        bass: [48, 50, 45, 48],
        lead: [
          79, 0, 84, 0, 81, 0, 79, 76, 79, 0, 81, 0, 84, 0, 81, 0,
          86, 0, 84, 0, 81, 0, 79, 81, 79, 0, 76, 0, 74, 0, 0, 0,
          76, 0, 79, 0, 81, 0, 84, 0, 81, 0, 79, 76, 74, 0, 76, 0,
          79, 0, 76, 0, 74, 0, 72, 74, 76, 0, 79, 0, 72, 0, 0, 0,
        ],
        counter: [
          0, 84, 0, 79, 0, 84, 0, 81, 0, 84, 0, 86, 0, 84, 0, 81,
          0, 81, 0, 86, 0, 84, 0, 81, 0, 79, 0, 81, 0, 79, 0, 76,
          0, 79, 0, 81, 0, 84, 0, 81, 0, 79, 0, 76, 0, 79, 0, 74,
          0, 76, 0, 79, 0, 84, 0, 79, 0, 76, 0, 74, 0, 72, 0, 0,
        ],
        energy: 0.96,
      },
    },
  },

  surya: {
    name: 'Istana Senja · Pangeran Surya',
    shortName: 'Istana Senja',
    bpm: 118,
    swing: 0.02,
    scale: [57, 59, 61, 64, 66, 69, 71, 73, 76, 78, 81], // A Major Pentatonic / Royal
    leadVoice: 'royalHorn',
    counterVoice: 'sunHarp',
    bassVoice: 'warmBass',
    padType: 'triangle',
    percMode: 'surya',
    ambFreq: 420,
    ambQ: 1.4,
    ambGain: 0.15,
    ambLfoHz: 0.12,
    ambLfoDepth: 190,
    droneMidi: [45, 52],
    droneGain: 0.036,
    delayL: 0.25,
    delayR: 0.38,
    delaySend: 0.35,
    eventMin: 2.4,
    eventMax: 4.9,
    leadVol: 0.108,
    counterVol: 0.064,
    bassVol: 0.12,
    padVol: 0.038,
    sections: {
      A: {
        chords: [[57, 61, 64, 69], [56, 59, 64, 68], [54, 57, 61, 66], [57, 62, 66, 69]],
        bass: [45, 40, 42, 50],
        lead: [
          69, 0, 73, 0, 76, 0, 81, 0, 80, 0, 76, 73, 76, 0, 0, 0,
          76, 0, 80, 0, 83, 0, 80, 76, 78, 0, 76, 0, 73, 0, 0, 0,
          73, 0, 76, 0, 78, 0, 81, 0, 80, 0, 78, 76, 73, 0, 0, 0,
          74, 0, 76, 0, 78, 0, 80, 78, 81, 0, 80, 0, 81, 0, 0, 0,
        ],
        counter: [
          0, 76, 0, 81, 0, 85, 0, 81, 0, 76, 0, 81, 0, 85, 0, 81,
          0, 76, 0, 80, 0, 83, 0, 80, 0, 76, 0, 80, 0, 83, 0, 80,
          0, 73, 0, 78, 0, 81, 0, 78, 0, 73, 0, 78, 0, 81, 0, 78,
          0, 74, 0, 78, 0, 81, 0, 78, 0, 76, 0, 80, 0, 83, 0, 80,
        ],
        energy: 0.82,
      },
      B: {
        chords: [[57, 62, 66, 69], [56, 59, 64, 68], [54, 57, 61, 64], [57, 61, 64, 69]],
        bass: [50, 40, 42, 45],
        lead: [
          81, 0, 78, 0, 74, 0, 78, 81, 86, 0, 85, 0, 81, 0, 0, 0,
          83, 0, 80, 0, 76, 0, 80, 83, 88, 0, 83, 0, 80, 0, 0, 0,
          85, 0, 81, 0, 78, 0, 76, 78, 81, 0, 85, 0, 81, 0, 0, 0,
          83, 0, 81, 0, 80, 0, 76, 80, 81, 0, 0, 0, 85, 0, 81, 0,
        ],
        counter: [
          0, 74, 0, 78, 0, 81, 0, 86, 0, 81, 0, 78, 0, 81, 0, 86,
          0, 76, 0, 80, 0, 83, 0, 88, 0, 83, 0, 80, 0, 83, 0, 88,
          0, 73, 0, 78, 0, 81, 0, 85, 0, 81, 0, 78, 0, 81, 0, 85,
          0, 76, 0, 81, 0, 85, 0, 81, 0, 76, 0, 81, 0, 85, 0, 81,
        ],
        energy: 1.0,
      },
      C: {
        // Jeda senja keemasan di balkon istana (harpa & burung api berbisik)
        chords: [[54, 57, 61, 68], [57, 62, 66, 73], [57, 61, 64, 71], [56, 59, 64, 71]],
        bass: [42, 50, 45, 40],
        lead: [
          85, 0, 0, 0, 81, 0, 0, 0, 78, 0, 0, 76, 73, 0, 0, 0,
          78, 0, 0, 0, 81, 0, 0, 0, 86, 0, 0, 0, 0, 0, 0, 0,
          85, 0, 0, 0, 81, 0, 76, 0, 73, 0, 0, 76, 81, 0, 0, 0,
          80, 0, 0, 0, 83, 0, 0, 0, 88, 0, 0, 85, 83, 0, 0, 0,
        ],
        counter: [
          0, 0, 0, 88, 0, 0, 0, 85, 0, 0, 0, 81, 0, 0, 0, 0,
          0, 0, 0, 90, 0, 0, 0, 86, 0, 0, 0, 81, 0, 0, 0, 0,
          0, 0, 0, 88, 0, 0, 0, 85, 0, 0, 0, 81, 0, 0, 0, 0,
          0, 0, 0, 92, 0, 0, 0, 88, 0, 0, 0, 83, 0, 0, 0, 0,
        ],
        energy: 0.24,
      },
      D: {
        chords: [[57, 61, 64, 69], [57, 62, 66, 69], [56, 59, 64, 68], [57, 61, 64, 69]],
        bass: [45, 50, 40, 45],
        lead: [
          81, 0, 85, 0, 88, 0, 85, 81, 83, 0, 81, 0, 78, 0, 76, 0,
          78, 0, 81, 0, 86, 0, 85, 81, 83, 0, 81, 0, 78, 0, 0, 0,
          80, 0, 83, 0, 88, 0, 85, 83, 80, 0, 78, 0, 76, 0, 80, 0,
          81, 0, 83, 0, 85, 0, 83, 80, 81, 0, 85, 0, 81, 0, 0, 0,
        ],
        counter: [
          0, 81, 0, 85, 0, 88, 0, 85, 0, 81, 0, 76, 0, 81, 0, 85,
          0, 78, 0, 81, 0, 86, 0, 81, 0, 78, 0, 81, 0, 86, 0, 81,
          0, 76, 0, 80, 0, 83, 0, 88, 0, 83, 0, 80, 0, 83, 0, 80,
          0, 76, 0, 81, 0, 85, 0, 88, 0, 85, 0, 81, 0, 81, 0, 0,
        ],
        energy: 0.98,
      },
    },
  },
};

const BGM_ORDER = ['A', 'B', 'C', 'D'];

const bgm = {
  ctx: null,
  master: null,
  musBus: null,
  ambBus: null,
  spaceSend: null,
  contextFilter: null,
  noiseBuf: null,
  pinkBuf: null,
  ambNodes: null,
  timer: 0,
  eventTimer: 0,
  swapTimer: 0,
  duckTimer: 0,
  step: 0,
  cycle: 0,
  nextTime: 0,
  look: 'orbit',
  context: 'explore', // 'explore' | 'focusPlay' | 'closet'
  playing: false,
  unlocked: false,
  ducked: false,
  pausedByHost: false,
};

function bgmEnabled() {
  const s = settings();
  if (s.focus) return false;
  return s.music !== false;
}

function bgmBusTargets() {
  if (bgm.context === 'focusPlay') return { master: 0.5, mus: 0.56, amb: 0.95 };
  if (bgm.context === 'closet') return { master: 0.72, mus: 0.92, amb: 1.15 };
  return { master: 0.68, mus: 0.86, amb: 1.05 };
}

function bgmTargetVol() {
  return (bgm.ducked ? 0.25 : 1)*bgmBusTargets().master*level19('music')/58;
}

function bgmContextCutoff() {
  return bgm.context === 'focusPlay' ? 3200 : bgm.context === 'closet' ? 7400 : 6600;
}

function applyBusBalance(tc = 0.28) {
  if (!bgm.ctx || !bgm.musBus || !bgm.ambBus) return;
  const t = bgm.ctx.currentTime;
  const mix = bgmBusTargets();
  bgm.musBus.gain.setTargetAtTime(mix.mus, t, tc);
  bgm.ambBus.gain.setTargetAtTime(mix.amb, t, tc);
}

function ensureBgmAudio() {
  if (bgm.ctx) return bgm.ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  const c = new AC();

  const master = c.createGain();
  master.gain.value = 0.0001;

  const contextFilter = c.createBiquadFilter();
  contextFilter.type = 'lowpass';
  contextFilter.frequency.value = bgmContextCutoff();
  contextFilter.Q.value = 0.55;

  const comp = c.createDynamicsCompressor();
  comp.threshold.value = -16;
  comp.knee.value = 20;
  comp.ratio.value = 3.5;
  comp.attack.value = 0.006;
  comp.release.value = 0.15;

  const initMix = bgmBusTargets();
  const musBus = c.createGain();
  musBus.gain.value = initMix.mus;

  const ambBus = c.createGain();
  ambBus.gain.value = initMix.amb;

  // Warm Stereo Space Delay / Reverb Send (membuat suara terasa luas seperti game konsol)
  const spaceSend = c.createGain();
  spaceSend.gain.value = 0.34;
  const delayL = c.createDelay(1.0);
  const delayR = c.createDelay(1.0);
  delayL.delayTime.value = 0.28;
  delayR.delayTime.value = 0.41;
  const fbL = c.createGain();
  const fbR = c.createGain();
  fbL.gain.value = 0.27;
  fbR.gain.value = 0.27;
  const spaceLP = c.createBiquadFilter();
  spaceLP.type = 'lowpass';
  spaceLP.frequency.value = 2400;
  const panL = c.createStereoPanner ? c.createStereoPanner() : null;
  const panR = c.createStereoPanner ? c.createStereoPanner() : null;
  if (panL && panR) {
    panL.pan.value = -0.58;
    panR.pan.value = 0.58;
    spaceSend.connect(delayL);
    spaceSend.connect(delayR);
    delayL.connect(spaceLP);
    delayR.connect(spaceLP);
    delayL.connect(fbR);
    fbR.connect(delayR);
    delayR.connect(fbL);
    fbL.connect(delayL);
    delayL.connect(panL);
    delayR.connect(panR);
    panL.connect(contextFilter);
    panR.connect(contextFilter);
  } else {
    spaceSend.connect(delayL);
    delayL.connect(fbL);
    fbL.connect(spaceLP);
    spaceLP.connect(delayL);
    delayL.connect(contextFilter);
  }

  musBus.connect(contextFilter);
  musBus.connect(spaceSend);
  ambBus.connect(master);
  contextFilter.connect(master);
  master.connect(comp);
  comp.connect(c.destination);

  // Buffer derau singkat (shaker / perc)
  const sLen = Math.floor(c.sampleRate * 0.14);
  const sBuf = c.createBuffer(1, sLen, c.sampleRate);
  const sData = sBuf.getChannelData(0);
  for (let i = 0; i < sLen; i++) sData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sLen * 0.32));

  // Buffer pink noise 3 detik mulus untuk atmosfer laut/angin/hutan/aurora
  const pLen = Math.floor(c.sampleRate * 3.0);
  const pBuf = c.createBuffer(1, pLen, c.sampleRate);
  const pData = pBuf.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < pLen; i++) {
    const w = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + w * 0.0555179;
    b1 = 0.99332 * b1 + w * 0.0750759;
    b2 = 0.969 * b2 + w * 0.153852;
    b3 = 0.8665 * b3 + w * 0.3104856;
    b4 = 0.55 * b4 + w * 0.5329522;
    b5 = -0.7616 * b5 - w * 0.016898;
    const s = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.28;
    pData[i] = Math.max(-0.95, Math.min(0.95, s));
    b6 = w * 0.115926;
  }

  bgm.ctx = c;
  bgm.master = master;
  bgm.musBus = musBus;
  bgm.ambBus = ambBus;
  bgm.spaceSend = spaceSend;
  bgm.contextFilter = contextFilter;
  bgm.noiseBuf = sBuf;
  bgm.pinkBuf = pBuf;
  bgm.delayNodes = { delayL, delayR };
  return c;
}

function connectPanned(node, panVal, dest) {
  if (bgm.ctx?.createStereoPanner) {
    const p = bgm.ctx.createStereoPanner();
    p.pan.value = Math.max(-0.85, Math.min(0.85, panVal || 0));
    node.connect(p);
    p.connect(dest);
    return p;
  }
  node.connect(dest);
  return null;
}

// ============================================================================
// LAPISAN 1 (BGS): Atmosfer Dunia Hidup & Kejadian Alam Organik per Kostum
// ============================================================================
function stopWorldAmbience() {
  if (!bgm.ambNodes) return;
  const { nodes, gain } = bgm.ambNodes;
  const c = bgm.ctx;
  if (c && gain) {
    try {
      const t = c.currentTime;
      gain.gain.cancelScheduledValues(t);
      gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), t);
      gain.gain.linearRampToValueAtTime(0.0001, t + 0.18);
    } catch {}
  }
  window.setTimeout(() => {
    for (const n of nodes) {
      try {
        n.stop?.();
        n.disconnect?.();
      } catch {}
    }
  }, 220);
  bgm.ambNodes = null;
}

function startWorldAmbience(lookId) {
  stopWorldAmbience();
  const c = bgm.ctx;
  if (!c || !bgm.ambBus || c.state !== 'running') return;
  const w = BGM_WORLDS[lookId] || BGM_WORLDS.orbit;
  const t = c.currentTime;
  const nodes = [];

  const envGain = c.createGain();
  envGain.gain.setValueAtTime(0.0001, t);
  envGain.gain.linearRampToValueAtTime(1, t + 0.7);
  envGain.connect(bgm.ambBus);
  nodes.push(envGain);

  // 1. Lapisan angin/ombak/nebula berkelanjutan dengan modulasi LFO lambat
  const noise = c.createBufferSource();
  noise.buffer = bgm.pinkBuf;
  noise.loop = true;
  const bp = c.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(w.ambFreq, t);
  bp.Q.value = w.ambQ;
  const lfo = c.createOscillator();
  const lfoGain = c.createGain();
  lfo.type = 'sine';
  lfo.frequency.value = w.ambLfoHz;
  lfoGain.gain.value = w.ambLfoDepth;
  lfo.connect(lfoGain);
  lfoGain.connect(bp.frequency);
  const nGain = c.createGain();
  nGain.gain.value = w.ambGain;
  noise.connect(bp);
  bp.connect(nGain);
  nGain.connect(envGain);
  noise.start(t);
  lfo.start(t);
  nodes.push(noise, bp, lfo, lfoGain, nGain);

  // 2. Drone harmonik lembut (bernapas pelan agar ruang terasa hangat & dalam)
  const dGain = c.createGain();
  dGain.gain.value = w.droneGain;
  const dLfo = c.createOscillator();
  const dLfoG = c.createGain();
  dLfo.frequency.value = 0.08;
  dLfoG.gain.value = w.droneGain * 0.35;
  dLfo.connect(dLfoG);
  dLfoG.connect(dGain.gain);
  dGain.connect(envGain);
  dLfo.start(t);
  nodes.push(dGain, dLfo, dLfoG);

  w.droneMidi.forEach((m, idx) => {
    const o = c.createOscillator();
    o.type = 'sine';
    o.frequency.value = bgmHz(m) + (idx === 1 ? 0.6 : -0.4);
    connectPanned(o, idx === 0 ? -0.35 : 0.35, dGain);
    o.start(t);
    nodes.push(o);
  });

  // Update stereo delay times sesuai tema dunia
  if (bgm.delayNodes) {
    bgm.delayNodes.delayL.delayTime.setTargetAtTime(w.delayL, t, 0.2);
    bgm.delayNodes.delayR.delayTime.setTargetAtTime(w.delayR, t, 0.2);
    bgm.spaceSend.gain.setTargetAtTime(w.delaySend, t, 0.2);
  }

  bgm.ambNodes = { nodes, gain: envGain, look: lookId };
}

function triggerWorldEvent(lookId) {
  const c = bgm.ctx;
  if (!c || !bgm.ambBus || c.state !== 'running' || !bgm.playing) return;
  const t = c.currentTime + 0.02;
  const pan = bgmRand(-0.72, 0.72);
  const w = BGM_WORLDS[lookId] || BGM_WORLDS.orbit;

  if (lookId === 'orbit') {
    const kind = Math.floor(Math.random() * 3);
    if (kind === 0) {
      // Bintang jatuh melintas stereo + kilau stardust
      const src = c.createBufferSource();
      src.buffer = bgm.pinkBuf;
      const bp = c.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 4.5;
      bp.frequency.setValueAtTime(2400, t);
      bp.frequency.exponentialRampToValueAtTime(420, t + 0.75);
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.22, t + 0.12);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
      src.connect(bp);
      bp.connect(g);
      connectPanned(g, pan, bgm.ambBus);
      src.start(t);
      src.stop(t + 0.82);
      [96, 91, 88, 84].forEach((m, i) => playVoice('stardust', m, t + 0.06 + i * 0.065, 0.22, 0.068, pan));
    } else if (kind === 1) {
      // Radar lembut pesawat ruang angkasa Koko
      [84, 91].forEach((m, i) => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'sine';
        o.frequency.value = bgmHz(m);
        g.gain.setValueAtTime(0.0001, t + i * 0.18);
        g.gain.linearRampToValueAtTime(0.064, t + i * 0.18 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.18 + 0.36);
        o.connect(g);
        connectPanned(g, pan, bgm.musBus);
        o.start(t + i * 0.18);
        o.stop(t + i * 0.18 + 0.4);
      });
    } else {
      // Kilau rasi bintang
      [79, 84, 88, 91].forEach((m, i) => playVoice('stardust', m, t + i * 0.08, 0.25, 0.062, pan));
    }
    return;
  }

  if (lookId === 'laut') {
    const kind = Math.floor(Math.random() * 3);
    if (kind === 0 || kind === 1) {
      // Gelembung bawah laut naik beruntun!
      const count = 4 + Math.floor(Math.random() * 3);
      for (let i = 0; i < count; i++) {
        const bt = t + i * bgmRand(0.065, 0.11);
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'sine';
        const base = bgmRand(340, 680) + i * 55;
        o.frequency.setValueAtTime(base, bt);
        o.frequency.exponentialRampToValueAtTime(base * 1.85, bt + 0.075);
        g.gain.setValueAtTime(0.0001, bt);
        g.gain.linearRampToValueAtTime(0.088, bt + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, bt + 0.085);
        o.connect(g);
        connectPanned(g, pan + (i % 2 ? 0.15 : -0.15), bgm.ambBus);
        o.start(bt);
        o.stop(bt + 0.095);
      }
    } else {
      // Nyanyian paus ramah di kejauhan
      const o = c.createOscillator(), g = c.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(196, t);
      o.frequency.exponentialRampToValueAtTime(262, t + 0.7);
      o.frequency.exponentialRampToValueAtTime(174, t + 1.65);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.095, t + 0.35);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.75);
      o.connect(g);
      connectPanned(g, pan, bgm.ambBus);
      o.start(t);
      o.stop(t + 1.8);
    }
    return;
  }

  if (lookId === 'rimba') {
    const kind = Math.floor(Math.random() * 3);
    if (kind === 0 || kind === 1) {
      // Kicau burung hutan tropis ceria (multi-nada cepat)
      const chirps = kind === 0 ? [[1950, 2750, 2100], [2150, 3050, 2400]] : [[2300, 1750, 2600], [2400, 3100, 2500], [2100, 2700, 2200]];
      chirps.forEach(([f1, f2, f3], idx) => {
        const ct = t + idx * 0.16;
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(f1, ct);
        o.frequency.exponentialRampToValueAtTime(f2, ct + 0.055);
        o.frequency.exponentialRampToValueAtTime(f3, ct + 0.12);
        g.gain.setValueAtTime(0.0001, ct);
        g.gain.linearRampToValueAtTime(0.078, ct + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, ct + 0.13);
        o.connect(g);
        connectPanned(g, pan, bgm.ambBus);
        o.start(ct);
        o.stop(ct + 0.14);
      });
    } else {
      // Kelap-kelip kunang-kunang (kalimba tinggi lembut)
      [79, 83, 86, 91].forEach((m, i) => playVoice('kalimba', m, t + i * 0.075, 0.2, 0.072, pan));
    }
    return;
  }

  if (lookId === 'es') {
    const kind = Math.floor(Math.random() * 3);
    if (kind === 0 || kind === 1) {
      // Gemerincing kristal salju & es
      const notes = bgmPick([[86, 90, 93, 98], [93, 90, 86, 81], [86, 93, 97, 98]]);
      notes.forEach((m, i) => playVoice('celesta', m, t + i * 0.07, 0.34, 0.068, pan * (i % 2 ? 1 : -0.6)));
    } else {
      // Kilau pita aurora di langit
      [74, 78, 81, 86].forEach((m, i) => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'sine';
        o.frequency.value = bgmHz(m);
        g.gain.setValueAtTime(0.0001, t + i * 0.08);
        g.gain.linearRampToValueAtTime(0.042, t + 0.45 + i * 0.08);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
        o.connect(g);
        connectPanned(g, (i - 1.5) * 0.35, bgm.ambBus);
        o.start(t + i * 0.08);
        o.stop(t + 1.55);
      });
    }
    return;
  }

  if (lookId === 'nusantara') {
    const kind = Math.floor(Math.random() * 3);
    if (kind === 0) {
      // Cengkok Suling Bambu Sunda/Jawa organik!
      const phrase = bgmPick([[79, 81, 84, 81, 79], [76, 79, 81, 79, 74], [84, 81, 79, 76, 74]]);
      let pt = t;
      phrase.forEach((m, i) => {
        const len = i === phrase.length - 1 ? 0.55 : 0.16;
        playVoice('suling', m, pt, len, 0.095, pan);
        pt += len * 0.88;
      });
    } else if (kind === 1) {
      // Kocokan Angklung Bambu ceria (tremolo cepat 6 ketukan)
      const root = bgmPick([72, 74, 76, 79]);
      for (let i = 0; i < 6; i++) {
        playVoice('kalimba', root, t + i * 0.048, 0.09, 0.078, pan);
        playVoice('kalimba', root + 12, t + i * 0.048 + 0.012, 0.08, 0.042, pan);
      }
    } else {
      // Gaung Gong Ageng & kicau suling
      playVoice('gong', 36, t, 1.4, 0.14, 0);
      playVoice('suling', 84, t + 0.25, 0.45, 0.078, pan);
    }
    return;
  }

  if (lookId === 'surya') {
    const kind = Math.floor(Math.random() * 3);
    if (kind === 0) {
      // Glissando Harpa Istana Emas menyapu stereo
      [69, 73, 76, 81, 85, 88, 93].forEach((m, i) =>
        playVoice('sunHarp', m, t + i * 0.052, 0.42, 0.075, -0.6 + i * 0.2),
      );
    } else if (kind === 1) {
      // Kepakan & seruan merdu Burung Api (Phoenix)
      const o = c.createOscillator(), g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(880, t);
      o.frequency.exponentialRampToValueAtTime(1480, t + 0.18);
      o.frequency.exponentialRampToValueAtTime(1320, t + 0.45);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.074, t + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
      o.connect(g);
      connectPanned(g, pan, bgm.ambBus);
      o.start(t);
      o.stop(t + 0.58);
      [81, 85, 88].forEach((m, i) => playVoice('stardust', m, t + 0.1 + i * 0.06, 0.28, 0.055, pan));
    } else {
      // Lonceng angin istana senja
      [81, 88, 93].forEach((m, i) => playVoice('celesta', m, t + i * 0.12, 0.45, 0.065, pan));
    }
  }
}

function scheduleNextWorldEvent() {
  clearTimeout(bgm.eventTimer);
  if (!bgm.playing) return;
  const w = BGM_WORLDS[bgm.look] || BGM_WORLDS.orbit;
  const waitMs = bgmRand(w.eventMin, w.eventMax) * 1000;
  bgm.eventTimer = window.setTimeout(() => {
    if (!bgm.playing) return;
    triggerWorldEvent(bgm.look);
    scheduleNextWorldEvent();
  }, waitMs);
}

// ============================================================================
// LAPISAN 2 (BGM): Sintesis Instrumen Hangat & Penjadwal 16-Bar Berevolusi
// ============================================================================
function playVoice(voice, midi, t, dur, vol, pan = 0) {
  if (!midi || !bgm.ctx || !bgm.musBus) return;
  const c = bgm.ctx,
    freq = bgmHz(midi),
    dest = bgm.musBus;

  if (voice === 'gamelan' || voice === 'bonang') {
    const detune = voice === 'bonang' ? 4.0 : 2.7;
    const o1 = c.createOscillator(), o2 = c.createOscillator(), o3 = c.createOscillator();
    const g = c.createGain(), g3 = c.createGain();
    o1.type = 'sine';
    o2.type = 'triangle';
    o3.type = 'sine';
    o1.frequency.setValueAtTime(freq, t);
    o2.frequency.setValueAtTime(freq + detune, t);
    o3.frequency.setValueAtTime(freq * 2.756, t);
    const tail = Math.max(0.28, dur * 2.1);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + tail);
    g3.gain.setValueAtTime(0.0001, t);
    g3.gain.linearRampToValueAtTime(vol * 0.22, t + 0.003);
    g3.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    o1.connect(g);
    o2.connect(g);
    o3.connect(g3);
    connectPanned(g, pan, dest);
    connectPanned(g3, pan, dest);
    o1.start(t); o2.start(t); o3.start(t);
    o1.stop(t + tail + 0.04); o2.stop(t + tail + 0.04); o3.stop(t + 0.15);
    return;
  }

  if (voice === 'gong') {
    const o1 = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain();
    o1.type = 'sine'; o2.type = 'triangle';
    o1.frequency.setValueAtTime(freq, t);
    o2.frequency.setValueAtTime(freq * 1.498, t);
    const tail = Math.max(0.95, dur * 2.4);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.018);
    g.gain.exponentialRampToValueAtTime(0.0001, t + tail);
    o1.connect(g); o2.connect(g);
    connectPanned(g, pan, dest);
    o1.start(t); o2.start(t);
    o1.stop(t + tail + 0.05); o2.stop(t + tail + 0.05);
    return;
  }

  if (voice === 'suling' || voice === 'woodFlute') {
    const o = c.createOscillator(), vib = c.createOscillator(), vibG = c.createGain(), g = c.createGain();
    o.type = voice === 'suling' ? 'sine' : 'triangle';
    o.frequency.setValueAtTime(freq * (voice === 'suling' ? 0.97 : 0.99), t);
    o.frequency.exponentialRampToValueAtTime(freq, t + 0.045);
    vib.frequency.value = voice === 'suling' ? 5.6 : 4.8;
    vibG.gain.value = freq * (voice === 'suling' ? 0.012 : 0.006);
    vib.connect(vibG);
    vibG.connect(o.frequency);
    const tail = Math.max(0.32, dur * 1.65);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.045);
    g.gain.exponentialRampToValueAtTime(0.0001, t + tail);
    o.connect(g);
    connectPanned(g, pan, dest);
    o.start(t); vib.start(t);
    o.stop(t + tail + 0.04); vib.stop(t + tail + 0.04);
    return;
  }

  if (voice === 'marimba' || voice === 'kalimba') {
    const o1 = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(), g2 = c.createGain();
    o1.type = 'sine'; o2.type = 'triangle';
    o1.frequency.setValueAtTime(freq, t);
    o2.frequency.setValueAtTime(freq * (voice === 'marimba' ? 4 : 3), t);
    const tail = Math.max(0.24, dur * 1.6);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + tail);
    g2.gain.setValueAtTime(0.0001, t);
    g2.gain.linearRampToValueAtTime(vol * 0.24, t + 0.003);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
    o1.connect(g); o2.connect(g2);
    connectPanned(g, pan, dest);
    connectPanned(g2, pan, dest);
    o1.start(t); o2.start(t);
    o1.stop(t + tail + 0.04); o2.stop(t + 0.07);
    return;
  }

  if (voice === 'celesta' || voice === 'stardust' || voice === 'aquaHarp' || voice === 'sunHarp') {
    const o1 = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(), g2 = c.createGain();
    o1.type = voice === 'sunHarp' ? 'triangle' : 'sine';
    o2.type = 'sine';
    o1.frequency.setValueAtTime(freq, t);
    o2.frequency.setValueAtTime(freq * 2, t);
    g2.gain.value = voice === 'celesta' ? 0.28 : 0.2;
    const tail = Math.max(0.32, dur * 2.2);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.007);
    g.gain.exponentialRampToValueAtTime(0.0001, t + tail);
    o1.connect(g); o2.connect(g2); g2.connect(g);
    connectPanned(g, pan, dest);
    o1.start(t); o2.start(t);
    o1.stop(t + tail + 0.04); o2.stop(t + tail + 0.04);
    return;
  }

  if (voice === 'spaceRhodes' || voice === 'royalHorn') {
    const o1 = c.createOscillator(), o2 = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), g2 = c.createGain();
    o1.type = 'triangle';
    o2.type = voice === 'royalHorn' ? 'sawtooth' : 'sine';
    o1.frequency.setValueAtTime(freq, t);
    o2.frequency.setValueAtTime(freq * (voice === 'royalHorn' ? 1.004 : 2), t);
    g2.gain.value = voice === 'royalHorn' ? 0.25 : 0.22;
    f.type = 'lowpass';
    f.frequency.setValueAtTime(voice === 'royalHorn' ? 2100 : 3000, t);
    f.frequency.exponentialRampToValueAtTime(950, t + Math.max(0.24, dur * 1.4));
    const tail = Math.max(0.28, dur * 1.65);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + (voice === 'royalHorn' ? 0.025 : 0.01));
    g.gain.exponentialRampToValueAtTime(0.0001, t + tail);
    o1.connect(f); o2.connect(g2); g2.connect(f); f.connect(g);
    connectPanned(g, pan, dest);
    o1.start(t); o2.start(t);
    o1.stop(t + tail + 0.04); o2.stop(t + tail + 0.04);
    return;
  }

  // warmBass / deepWave
  const o = c.createOscillator(), g = c.createGain();
  o.type = voice === 'deepWave' ? 'sine' : 'triangle';
  o.frequency.setValueAtTime(freq, t);
  const tail = Math.max(0.22, dur * 1.5);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.014);
  g.gain.exponentialRampToValueAtTime(0.0001, t + tail);
  o.connect(g);
  connectPanned(g, pan, dest);
  o.start(t);
  o.stop(t + tail + 0.04);
}

function playPad(chord, type, t, barDur, vol) {
  if (!chord || !bgm.ctx || !bgm.musBus) return;
  const c = bgm.ctx;
  chord.forEach((m, i) => {
    const o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(bgmHz(m), t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.22);
    g.gain.setValueAtTime(vol * 0.82, t + Math.max(0.3, barDur - 0.26));
    g.gain.exponentialRampToValueAtTime(0.0001, t + barDur + 0.04);
    o.connect(g);
    connectPanned(g, (i - (chord.length - 1) / 2) * 0.28, bgm.musBus);
    o.start(t);
    o.stop(t + barDur + 0.08);
  });
}

function playPerc(mode, stepInBar, t, energy) {
  if (!bgm.ctx || !bgm.musBus || energy < 0.35) return;
  const c = bgm.ctx;
  const scale = energy * (bgm.context === 'focusPlay' ? 0.55 : 1);
  const hit = (f1, f2, amp, len, pan = 0) => {
    const o = c.createOscillator(), g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(f1, t);
    o.frequency.exponentialRampToValueAtTime(f2, t + len);
    g.gain.setValueAtTime(amp * scale, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len + 0.02);
    o.connect(g);
    connectPanned(g, pan, bgm.musBus);
    o.start(t);
    o.stop(t + len + 0.03);
  };
  const shaker = (hp, amp, len, pan = 0) => {
    if (!bgm.noiseBuf) return;
    const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    src.buffer = bgm.noiseBuf;
    f.type = 'highpass';
    f.frequency.value = hp;
    g.gain.setValueAtTime(amp * scale, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    src.connect(f); f.connect(g);
    connectPanned(g, pan, bgm.musBus);
    src.start(t);
    src.stop(t + len + 0.01);
  };

  if (mode === 'orbit' || mode === 'surya') {
    if (stepInBar === 0 || stepInBar === 8 || (mode === 'surya' && stepInBar === 10))
      hit(126, 46, 0.12, 0.09);
    if (stepInBar === 4 || stepInBar === 12) shaker(2800, 0.048, 0.065, 0.15);
    if (stepInBar % 4 === 2) shaker(6600, 0.025, 0.032, -0.2);
  } else if (mode === 'laut') {
    if (stepInBar === 0 || stepInBar === 6 || stepInBar === 10) hit(148, 66, 0.09, 0.08);
    if (stepInBar === 4 || stepInBar === 12) hit(290, 200, 0.045, 0.045, 0.25);
    if (stepInBar % 4 === 2) shaker(5600, 0.02, 0.04, -0.25);
  } else if (mode === 'rimba') {
    if (stepInBar === 0 || stepInBar === 8) hit(120, 56, 0.09, 0.075);
    if (stepInBar === 4 || stepInBar === 12 || stepInBar === 14) hit(640, 500, 0.048, 0.032, 0.3);
    if (stepInBar % 4 === 2) shaker(5800, 0.02, 0.035, -0.3);
  } else if (mode === 'es') {
    if (stepInBar === 0 || stepInBar === 8) hit(112, 52, 0.07, 0.08);
    if (stepInBar % 4 === 2) shaker(7400, 0.025, 0.055, (stepInBar % 8 === 2 ? -0.3 : 0.3));
  } else if (mode === 'nusantara') {
    // Pola Kendang: dung (rendah) + tak (tajam)
    if (stepInBar === 0 || stepInBar === 6 || stepInBar === 8) hit(162, 74, 0.115, 0.095, -0.1);
    if (stepInBar === 3 || stepInBar === 4 || stepInBar === 11 || stepInBar === 12 || stepInBar === 14)
      hit(510, 320, 0.055, 0.036, 0.25);
  }
}

function scheduleBgmStep() {
  if (!bgm.playing || !bgm.ctx || bgm.ctx.state !== 'running') return;
  const w = BGM_WORLDS[bgm.look] || BGM_WORLDS.orbit;
  const stepDur = 60 / w.bpm / 4;
  const barDur = stepDur * 16;

  while (bgm.nextTime < bgm.ctx.currentTime + 0.16) {
    const totalStep = bgm.step % 256;
    const secIdx = Math.floor(totalStep / 64);
    const secKey = BGM_ORDER[secIdx];
    const sec = w.sections[secKey];
    const inSec = totalStep % 64;
    const bar = Math.floor(inSec / 16);
    const stepInBar = inSec % 16;
    const swingOff = stepInBar % 2 === 1 ? stepDur * (w.swing || 0) : 0;
    const t = bgm.nextTime + swingOff;
    const human = bgmRand(0.9, 1.07);
    const focusSoft = bgm.context === 'focusPlay' ? 0.72 : 1;

    // 1. Pad akor hangat tiap awal bar
    if (stepInBar === 0) {
      playPad(sec.chords[bar], w.padType, t, barDur, w.padVol * human);
    }

    // 2. Melodi utama (+ variasi oktav halus atau ornamen pada putaran berikutnya agar tidak terasa monoton)
    const leadNote = sec.lead[inSec];
    if (leadNote) {
      const leadVoice = sec.useFluteLead ? 'suling' : w.leadVoice;
      const shift = bgm.cycle % 2 === 1 && secKey === 'D' && stepInBar % 8 === 0 && leadNote < 82 ? 12 : 0;
      playVoice(leadVoice, leadNote + shift, t, stepDur * (secKey === 'C' ? 2.6 : 1.9), w.leadVol * human * focusSoft, -0.14);
    }

    // 3. Melodi balasan / arpeggio di sisi stereo berlawanan
    const counterNote = sec.counter[inSec];
    if (counterNote && (secKey !== 'C' || stepInBar % 4 === 3)) {
      playVoice(w.counterVoice, counterNote, t, stepDur * 1.4, w.counterVol * human, 0.26);
    }

    // 4. Bass / Gong dinamis mengikuti energi bagian (A/B/C/D)
    const root = sec.bass[bar];
    if (w.bassVoice === 'gong') {
      if (stepInBar === 0 || (sec.energy > 0.5 && stepInBar === 8))
        playVoice('gong', stepInBar === 0 ? root : root + 7, t, stepDur * 4, w.bassVol * (stepInBar === 0 ? 1 : 0.72), 0);
    } else if (sec.energy < 0.35) {
      if (stepInBar === 0) playVoice(w.bassVoice, root, t, stepDur * 6, w.bassVol * 0.75, 0);
    } else if (stepInBar === 0 || stepInBar === 6 || stepInBar === 8 || (sec.energy > 0.9 && stepInBar === 14)) {
      const bNote = stepInBar === 6 || stepInBar === 14 ? root + 7 : root;
      playVoice(w.bassVoice, bNote, t, stepDur * 1.8, w.bassVol * human * focusSoft, 0);
    }

    // 5. Perkusi organik
    playPerc(w.percMode, stepInBar, t, sec.energy);

    bgm.nextTime += stepDur;
    bgm.step = (bgm.step + 1) % 256;
    if (bgm.step === 0) bgm.cycle++;
  }
}

// ============================================================================
// LAPISAN 3: Stinger Interaktif sesuai Tangga Nada & Instrumen Kostum Aktif
// ============================================================================
const isExamSilentRoute202 = () => /^#\/ujian\b/.test(location.hash || '');

export function bgmStinger(kind = 'koko', lookOverride) {
  if (isExamSilentRoute202()) return;
  const s = settings();
  const line={koko:'salam',win:'tepat',nudge:'coba',fanfare:'bintang',equip:'kostum'}[kind];
  if(line)window.kokoSpeakClip?.(line);
  if (!s.sound || s.focus || !level19('effect',s)) return;
  const c = ensureBgmAudio();
  if (!c) return;
  if (c.state === 'suspended') {
    c.resume().catch(() => {});
  }
  if (c.state !== 'running') return;
  const id = BGM_WORLDS[lookOverride] ? lookOverride : bgm.look;
  const w = BGM_WORLDS[id] || BGM_WORLDS.orbit;
  const t = c.currentTime + 0.015;
  const sc = w.scale;

  // Putar stinger bintang Nusantara sebagai lapisan audio terpisah (ducking) agar BGM utama terus mengalir kontinu
  if (kind === 'fanfare' && id === 'nusantara' && mp3State.usingMp3) {
    playNusantaraOverlay('bintang', 4200);
    return;
  }

  // Pastikan master sedikit terbuka bila efek suara aktif walau BGM mati
  if (!bgm.playing && bgm.master && s.sound) {
    fadeMaster(0.58, 0.03);
    window.setTimeout(() => {
      if (!bgm.playing) fadeMaster(0.0001, 0.45);
    }, 850);
  }

  const playFx=(voice,midi,t,dur,vol,pan)=>playVoice(voice,midi,t,dur,vol*level19('effect',s)/80,pan);
  if (kind === 'koko') {
    const notes = [sc[5], sc[7], sc[9]];
    notes.forEach((m, i) => playFx(w.leadVoice, m, t + i * 0.065, 0.22, 0.14, (i - 1) * 0.25));
  } else if (kind === 'win') {
    [sc[5], sc[7], sc[8], sc[10]].forEach((m, i) =>
      playFx(w.leadVoice, m, t + i * 0.055, 0.26, 0.14, (i - 1.5) * 0.2),
    );
  } else if (kind === 'nudge') {
    playFx('marimba', sc[4], t, 0.14, 0.11, -0.1);
    playFx('marimba', sc[3], t + 0.09, 0.18, 0.1, 0.1);
  } else if (kind === 'fanfare') {
    [sc[5], sc[7], sc[8], sc[10]].forEach((m, i) =>
      playFx(w.leadVoice, m, t + i * 0.085, i === 3 ? 0.65 : 0.2, 0.16, (i - 1.5) * 0.22),
    );
    playFx(w.counterVoice, sc[10] + 12, t + 0.28, 0.55, 0.08, 0);
  } else if (kind === 'switch' || kind === 'equip') {
    // Signature World Entrance Flourish unik untuk masing-masing kostum!
    const boost = kind === 'equip' ? 1.15 : 0.9;
    [sc[5], sc[6], sc[7], sc[9], sc[10]].forEach((m, i) =>
      playFx(w.leadVoice, m, t + i * 0.055, 0.28, 0.12 * boost, -0.5 + i * 0.25),
    );
    if (id === 'nusantara') playFx('gong', 48, t, 1.1, 0.15 * boost, 0);
    else if (id === 'laut') triggerWorldEvent('laut');
    else if (id === 'rimba') triggerWorldEvent('rimba');
    else if (id === 'es') triggerWorldEvent('es');
    else if (id === 'surya') playFx('sunHarp', sc[10] + 12, t + 0.22, 0.5, 0.08 * boost, 0.3);
    else if (id === 'orbit') playFx('stardust', sc[10] + 12, t + 0.2, 0.45, 0.075 * boost, -0.3);
  }
}

function fadeMaster(target, sec = 0.22) {
  if (!bgm.ctx || !bgm.master) return;
  const t = bgm.ctx.currentTime;
  bgm.master.gain.cancelScheduledValues(t);
  bgm.master.gain.setValueAtTime(Math.max(0.0001, bgm.master.gain.value), t);
  bgm.master.gain.linearRampToValueAtTime(Math.max(0.0001, target), t + sec);
}

// ============================================================================
// Mesin Audio Hybrid v1.7 (12 MP3 Orisinal + 6 Segmen Nusantara + 8 Suara Koko
// + Fallback Sintesis Web Audio ? Satu Pengelola Audio, Tanpa Tumpang Tindih)
// ============================================================================
const NEW_WORLD_TRACKS = {
  ...Object.fromEntries(upgradeWorlds.map(w=>[w.id,w.title])),
  prasejarah: 'Lembah Telur Purba · Langkah Raksasa',
  pertanian: 'Festival Panen Pipi · Kebun Bernyanyi',
  bajak: 'Rahasia Teluk Kompas · Ombak dan Layar',
  robotika: 'Kota Daya Bip · Sirkuit Ceria',
  kerajaan: 'Negeri Bulan Perak · Pesta Lentera',
  transportasi: 'Lintas Negeri Tutu · Kereta Senja',
  laboratorium: 'Akademi Penemu Titik · Rahasia Tabung',
};
const ALL_WORLD_IDS = [...Object.keys(BGM_WORLDS), ...Object.keys(NEW_WORLD_TRACKS)];

const mp3State = {
  active: null,
  activeSrc: '',
  resumeSrc: '',
  resumeTime: 0,
  fading: new Set(),
  token: 0,
  usingMp3: false,
  starting: false,
  nusIntroDone: false,
  nusSeg: 'peta',
  voiceEl: null,
  stingerEl: null,
  lastVoiceAt: 0,
  rafId: 0,
};

function canUseMp3For(lookId) {
  if (typeof embedded === 'object') return false;
  return ALL_WORLD_IDS.includes(lookId);
}

function mp3TargetVol() {
  const base = (bgm.context === 'focusPlay' ? 0.65 : 1)*level19('music')/100;
  return bgm.ducked ? base * 0.25 : base; // ~12 dB ducking saat Koko / TTS berbicara
}

function mp3UrlFor(lookId, segOverride = '') {
  if (lookId === 'nusantara') {
    const seg = segOverride || (mp3State.nusIntroDone ? 'peta' : 'intro');
    mp3State.nusSeg = seg;
    return assetPath(`koko-nusantara-${seg}.mp3`);
  }
  if(upgradeWorlds.some(w=>w.id===lookId))return assetPath(`bgm-${lookId}.mp3`);
  return assetPath(`koko-${lookId}.mp3`);
}

function playNusantaraOverlay(seg, duckMs = 4200) {
  const s = settings();
  if (s.focus || !s.sound || !level19('effect', s) || document.hidden || typeof embedded === 'object') return false;
  try {
    if (mp3State.stingerEl) {
      mp3State.stingerEl.pause();
      mp3State.stingerEl.onended = null;
    }
    const a = new Audio(assetPath(`koko-nusantara-${seg}.mp3`));
    a.volume = Math.max(0, Math.min(1, level19('effect', s) / 100));
    mp3State.stingerEl = a;
    bgmDuck(true, duckMs);
    const done = () => {
      if (mp3State.stingerEl === a) {
        mp3State.stingerEl = null;
        bgmDuck(false);
      }
    };
    a.onended = done;
    a.onerror = done;
    a.play().catch(done);
    return true;
  } catch {
    bgmDuck(false);
    return false;
  }
}

function stopMp3All(immediate = false, preservePosition = false) {
  mp3State.token++;
  mp3State.starting = false;
  if (mp3State.rafId) {
    cancelAnimationFrame(mp3State.rafId);
    mp3State.rafId = 0;
  }
  const cur = mp3State.active;
  if (preservePosition && cur && mp3State.activeSrc && Number.isFinite(cur.currentTime) && cur.currentTime > 0.25) {
    const dur = Number.isFinite(cur.duration) ? cur.duration : 0;
    if (!dur || cur.currentTime < dur - 1.5) {
      mp3State.resumeSrc = mp3State.activeSrc;
      mp3State.resumeTime = cur.currentTime;
    } else {
      mp3State.resumeSrc = '';
      mp3State.resumeTime = 0;
    }
  } else if (!preservePosition) {
    mp3State.resumeSrc = '';
    mp3State.resumeTime = 0;
  }
  const all = new Set(mp3State.fading);
  if (cur) all.add(cur);
  mp3State.active = null;
  mp3State.activeSrc = '';
  mp3State.fading.clear();
  mp3State.usingMp3 = false;
  if (immediate && mp3State.stingerEl) {
    try {
      mp3State.stingerEl.pause();
      mp3State.stingerEl.onended = null;
    } catch {}
    mp3State.stingerEl = null;
  }
  for (const a of all) {
    try {
      a.onended = null;
      a.ontimeupdate = null;
      a.pause();
      if (immediate) {
        a.removeAttribute('src');
        a.load();
      }
    } catch {}
  }
}

function syncMp3Volume() {
  if (mp3State.active && mp3State.usingMp3) {
    mp3State.active.volume = Math.max(0, Math.min(1, mp3TargetVol()));
  }
}

function stopSynthOnly(immediate = false) {
  clearTimeout(bgm.swapTimer);
  clearTimeout(bgm.eventTimer);
  if (bgm.timer) {
    clearInterval(bgm.timer);
    bgm.timer = 0;
  }
  stopWorldAmbience();
  if (bgm.ctx && bgm.master) {
    fadeMaster(0.0001, immediate ? 0.04 : 0.18);
    if (immediate && bgm.ctx.state === 'running') {
      bgm.ctx.suspend().catch(() => {});
    }
  }
}

function startMp3Track(lookId, segOverride = '', fresh = false) {
  if (!bgmEnabled() || bgm.pausedByHost || document.hidden) return false;
  if (!canUseMp3For(lookId)) return false;

  // Pastikan mesin sintesis berhenti penuh agar tidak pernah berbunyi bersamaan
  stopSynthOnly(false);

  const src = mp3UrlFor(lookId, segOverride);
  if (!src) return false;
  let seekTo = !fresh && mp3State.resumeSrc === src && mp3State.resumeTime > 0.25 ? mp3State.resumeTime : 0;
  mp3State.resumeSrc = '';
  mp3State.resumeTime = 0;

  const token = ++mp3State.token;
  const isNus = lookId === 'nusantara';
  const seg = mp3State.nusSeg;
  const isOneShot = isNus && ['intro', 'jeda', 'perayaan', 'bintang'].includes(seg);
  const dualCrossfade = isNus && ['peta', 'misi'].includes(seg);

  const prev = mp3State.active;
  if (prev) mp3State.fading.add(prev);

  const nextAudio = new Audio(src);
  nextAudio.preload = 'auto';
  nextAudio.volume = 0;
  nextAudio.loop = !isOneShot && !dualCrossfade;
  mp3State.active = nextAudio;
  mp3State.activeSrc = src;
  mp3State.usingMp3 = true;
  mp3State.starting = true;
  bgm.playing = true;
  updateMusicBtn();

  const applySeek = () => {
    if (!seekTo || token !== mp3State.token) return;
    const dur = Number.isFinite(nextAudio.duration) ? nextAudio.duration : 0;
    const targetPos = dur > 2 ? Math.min(seekTo, Math.max(0, dur - 1.5)) : seekTo;
    try {
      nextAudio.currentTime = targetPos;
      seekTo = 0;
    } catch {}
  };
  if (seekTo > 0) {
    nextAudio.addEventListener('loadedmetadata', applySeek, { once: true });
  }

  let crossfadeStarted = false;
  if (dualCrossfade) {
    nextAudio.ontimeupdate = () => {
      if (token !== mp3State.token || crossfadeStarted) return;
      if (nextAudio.duration && nextAudio.duration - nextAudio.currentTime <= 0.72) {
        crossfadeStarted = true;
        startMp3Track('nusantara', seg, true);
      }
    };
  }
  if (isOneShot) {
    nextAudio.onended = () => {
      if (token !== mp3State.token) return;
      if (seg === 'intro') {
        mp3State.nusIntroDone = true;
        startMp3Track('nusantara', 'peta', true);
      } else if (seg === 'jeda' || seg === 'bintang' || seg === 'perayaan') {
        startMp3Track('nusantara', 'peta', true);
      }
    };
  }

  const startTs = performance.now();
  const fadeMs = dualCrossfade && prev ? 680 : 420;
  const fadingList = [...mp3State.fading].map((a) => [a, a.volume]);

  const blend = (nowTs) => {
    if (token !== mp3State.token) return;
    const k = Math.min(1, (nowTs - startTs) / fadeMs);
    const target = mp3TargetVol();
    nextAudio.volume = Math.max(0, Math.min(1, target * k));
    for (const [oldA, oldV] of fadingList) {
      oldA.volume = Math.max(0, oldV * (1 - k));
    }
    if (k < 1) {
      mp3State.rafId = requestAnimationFrame(blend);
    } else {
      mp3State.rafId = 0;
      for (const [oldA] of fadingList) {
        try {
          oldA.pause();
          oldA.removeAttribute('src');
          oldA.load();
        } catch {}
        mp3State.fading.delete(oldA);
      }
    }
  };

  nextAudio
    .play()
    .then(() => {
      if (token !== mp3State.token) {
        nextAudio.pause();
        return;
      }
      applySeek();
      mp3State.starting = false;
      if (isNus && seg === 'intro') mp3State.nusIntroDone = true;
      mp3State.rafId = requestAnimationFrame(blend);
    })
    .catch(() => {
      if (token !== mp3State.token) return;
      mp3State.starting = false;
      stopMp3All(true);
      bgm.playing = false;
      startSynthLoop();
    });
  return true;
}

window.kokoSpeakClip = (clipId, force = false) => {
  const s = settings();
  if (s.focus || s.voice === false || !level19('voice',s) || document.hidden) return false;
  if (typeof embedded === 'object') return false;
  const nowTs = Date.now();
  if (!force && nowTs - mp3State.lastVoiceAt < 1800) return false;
  const pool=clipId==='salam'?voices200.kokoLoadingLines:voices200.kokoReactions.filter(c=>c.id.startsWith('reaksi-'+clipId));
  if(pool.length){
    const line=pool[Math.floor(Math.random()*pool.length)];
    mp3State.lastVoiceAt=nowTs;
    return narrate200(line.teks,line.file);
  }
  const clip = typeof KOKO_VOICES !== 'undefined' && KOKO_VOICES.find((v) => v.id === clipId);
  if (!clip) return false;
  mp3State.lastVoiceAt = nowTs;
  try {
    if (mp3State.voiceEl) {
      mp3State.voiceEl.pause();
      mp3State.voiceEl.onended = null;
    }
    const v = new Audio(assetPath(clip.src));
    v.volume = level19('voice',s)/100;
    mp3State.voiceEl = v;
    bgmDuck(true, Math.ceil((clip.durasi || 4) * 1000) + 400);
    v.onended = () => {
      if (mp3State.voiceEl === v) bgmDuck(false);
    };
    v.onerror = () => {
      if (mp3State.voiceEl === v) bgmDuck(false);
    };
    v.play().catch(() => bgmDuck(false));
    return true;
  } catch {
    bgmDuck(false);
    return false;
  }
};

window.kokoTapBeat = (n = 0) => {
  const s = settings();
  if (s.focus || document.hidden || !level19('effect',s)) return;
  const idx = (Math.abs(Number(n)) % 3) + 1;
  if (typeof embedded !== 'object') {
    try {
      const a = new Audio(assetPath(`efek-${idx}.mp3`));
      a.volume = level19('effect',s)/100;
      a.play().catch(() => {});
      return;
    } catch {}
  }
  const c = ensureBgmAudio();
  if (c && c.state === 'running') {
    playVoice('marimba', [60, 64, 67][idx - 1], c.currentTime + 0.01, 0.16, 0.14*level19("effect")/100, 0);
  }
};

function startSynthLoop() {
  if (!bgmEnabled() || bgm.pausedByHost || document.hidden) return;
  const c = ensureBgmAudio();
  if (!c) return;
  if (c.state === 'suspended') {
    c.resume()
      .then(() => {
        if (bgmEnabled() && !bgm.pausedByHost && !document.hidden && !mp3State.usingMp3) beginScheduler();
      })
      .catch(() => {});
    return;
  }
  beginScheduler();
}

function startBgmLoop() {
  if (!bgmEnabled() || bgm.pausedByHost || document.hidden) return;
  if (canUseMp3For(bgm.look)) {
    if (mp3State.usingMp3 && mp3State.active && (!mp3State.active.paused || mp3State.starting) && !mp3State.active.ended) {
      syncMp3Volume();
      return;
    }
    if (startMp3Track(bgm.look)) return;
  }
  startSynthLoop();
}

function beginScheduler() {
  if (!bgm.ctx || bgm.ctx.state !== 'running' || mp3State.usingMp3) return;
  if (!bgm.playing) {
    bgm.playing = true;
    bgm.nextTime = bgm.ctx.currentTime + 0.05;
    bgm.timer = window.setInterval(scheduleBgmStep, 35);
    startWorldAmbience(bgm.look);
    scheduleBgmStep();
    scheduleNextWorldEvent();
  }
  applyBusBalance(0.08);
  fadeMaster(bgmTargetVol(), 0.32);
  updateMusicBtn();
}

function stopBgmLoop(immediate = false, preservePosition = false) {
  stopMp3All(immediate, preservePosition);
  if (immediate && mp3State.voiceEl) {
    try {
      mp3State.voiceEl.pause();
    } catch {}
  }
  stopSynthOnly(immediate);
  bgm.playing = false;
  updateMusicBtn();
}

function updateMusicBtn() {
  const btn = document.getElementById('music');
  if (!btn) return;
  const on = bgmEnabled();
  btn.classList.toggle('musicOn', on && bgm.playing);
  btn.setAttribute('aria-pressed', String(on));
  const title = on ? 'Matikan musik & suara dunia (' + bgmTrackName(bgm.look) + ')' : 'Nyalakan musik & suara dunia';
  btn.title = title;
  btn.setAttribute('aria-label', title);
}

export function bgmTrackName(id = bgm.look) {
  return NEW_WORLD_TRACKS[id] || (BGM_WORLDS[id] || BGM_WORLDS.orbit).name;
}

export function bgmSetContext(ctxMode = 'explore') {
  const next = ['explore', 'focusPlay', 'closet'].includes(ctxMode) ? ctxMode : 'explore';
  if (bgm.context === next) return;
  bgm.context = next;
  if (mp3State.usingMp3 && bgm.playing) {
    // Biarkan BGM seluruh dunia (termasuk Nusantara) terus mengalir kontinu tanpa ganti trek; cukup atur volume lembut.
    syncMp3Volume();
  }
  if (bgm.ctx && bgm.contextFilter) {
    bgm.contextFilter.frequency.setTargetAtTime(bgmContextCutoff(), bgm.ctx.currentTime, 0.25);
  }
  applyBusBalance(0.28);
  if (bgm.playing && !mp3State.usingMp3) fadeMaster(bgmTargetVol(), 0.3);
}

export function bgmSetLook(lookId, withFlourish = false) {
  const next = ALL_WORLD_IDS.includes(lookId) ? lookId : 'orbit';
  if (bgm.look === next) return;
  clearTimeout(bgm.swapTimer);
  bgm.look = next;
  bgm.step = 0;
  bgm.cycle = 0;
  updateMusicBtn();
  if (!bgm.playing) return;
  if (canUseMp3For(next)) {
    startMp3Track(next);
    if (withFlourish) bgmStinger('switch', next);
    return;
  }
  stopMp3All(false);
  if (!bgm.ctx) {
    startSynthLoop();
    return;
  }
  fadeMaster(0.0001, 0.18);
  bgm.swapTimer = window.setTimeout(() => {
    startWorldAmbience(next);
    scheduleNextWorldEvent();
    if (bgm.ctx && bgm.playing && !mp3State.usingMp3) {
      bgm.nextTime = bgm.ctx.currentTime + 0.04;
      fadeMaster(bgmTargetVol(), 0.32);
      if (withFlourish) bgmStinger('switch', next);
    }
  }, 190);
}

export function bgmSync() {
  const activeId = wallet().active.id;
  const h = location.hash || '';
  if (isExamSilentRoute202()) {
    stopBgmLoop(true, true);
    if (typeof stopVoice === 'function') stopVoice();
    updateMusicBtn();
    return;
  }
  const inCloset = h.startsWith('#/kostum') || h.startsWith('#/pratinjau');
  const inFocusPlay = /^#\/(final|studio|tujuan|bab|main|misi|jelajah|ekspedisi|kuis|coba-soal|latih|latihan|urutan|lab|irama|audio-latih)\b/.test(h);
  bgmSetContext(inCloset ? 'closet' : inFocusPlay ? 'focusPlay' : 'explore');
  if (!inCloset) bgmSetLook(activeId, false);
  if (!bgmEnabled() || bgm.pausedByHost || document.hidden) {
    stopBgmLoop(false, bgm.pausedByHost || document.hidden);
  } else if (bgm.unlocked) {
    startBgmLoop();
  } else {
    updateMusicBtn();
  }
}

export function bgmDuck(active, autoReleaseMs = 0) {
  clearTimeout(bgm.duckTimer);
  bgm.ducked = !!active;
  if (mp3State.usingMp3) syncMp3Volume();
  if (bgm.playing && !mp3State.usingMp3 && bgm.ctx) fadeMaster(bgmTargetVol(), active ? 0.12 : 0.35);
  if (active && autoReleaseMs > 0) {
    bgm.duckTimer = window.setTimeout(() => bgmDuck(false), autoReleaseMs);
  }
}

export function bgmToggle() {
  const s = settings();
  const next = s.music === false;
  s.music = next;
  write('bk_options_v2', s);
  bgm.unlocked = true;
  if (next) {
    bgm.pausedByHost = false;
    if (isExamSilentRoute202()) {
      stopBgmLoop(true, true);
      updateMusicBtn();
      toast('Musik latar otomatis dibisukan selama Latihan Ujian.');
      return next;
    }
    const inPreview = location.hash.startsWith('#/kostum') || location.hash.startsWith('#/pratinjau');
    if (!inPreview) bgmSetLook(wallet().active.id, false);
    startBgmLoop();
  } else {
    stopBgmLoop(false, true);
  }
  return next;
}

export function bgmInit() {
  bgm.look = wallet().active.id;
  const unlock = () => {
    bgm.unlocked = true;
    if (bgmEnabled() && !bgm.pausedByHost && !document.hidden && !isExamSilentRoute202()) startBgmLoop();
  };
  for (const ev of ['pointerdown', 'keydown', 'click']) {
    window.addEventListener(ev, unlock, { passive: true });
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden || isExamSilentRoute202()) stopBgmLoop(true, true);
    else if (bgm.unlocked && bgmEnabled() && !bgm.pausedByHost) startBgmLoop();
  });
  window.addEventListener('pagehide', () => stopBgmLoop(true, true));
  window.KokoBgm = {
    pause: () => {
      bgm.pausedByHost = true;
      stopBgmLoop(true, true);
    },
    resume: () => {
      bgm.pausedByHost = false;
      if (bgm.unlocked && bgmEnabled() && !document.hidden && !isExamSilentRoute202()) startBgmLoop();
    },
    setLook: bgmSetLook,
    setContext: bgmSetContext,
    stinger: bgmStinger,
    playNusantaraSegment: (seg) => {
      if (bgmEnabled()) startMp3Track('nusantara', seg, true);
    },
    speakClip: (id, force) => window.kokoSpeakClip?.(id, force),
    triggerEvent: () => triggerWorldEvent(bgm.look),
    duck: bgmDuck,
    state: () => ({
      enabled: bgmEnabled(),
      playing: bgm.playing,
      engine: mp3State.usingMp3 ? 'mp3' : 'synth',
      variant: 'full',
      nusantaraSeg: mp3State.nusSeg,
      activeSrc: mp3State.activeSrc || '',
      activeTime: Number(mp3State.active?.currentTime || 0),
      resumeTime: Number(mp3State.resumeTime || 0),
      unlocked: bgm.unlocked,
      look: bgm.look,
      context: bgm.context,
      section: BGM_ORDER[Math.floor((bgm.step % 256) / 64)],
      cycle: bgm.cycle,
      ambienceActive: !!bgm.ambNodes,
      mix: bgmBusTargets(),
      trackName: bgmTrackName(bgm.look),
      bpm: (BGM_WORLDS[bgm.look] || BGM_WORLDS.orbit).bpm,
      ducked: bgm.ducked,
      ctxState: bgm.ctx?.state || 'uninitialized',
    }),
  };
}

// A single playback token owns the music duck. Old audio callbacks must never release a later one.
function pickAlternateIdVoice201() {
  if (!window.speechSynthesis?.getVoices) return null;
  const voices = speechSynthesis.getVoices().filter((v) => /^id\b/i.test(v.lang));
  if (voices.length < 2) return null;
  return voices.find((v) => !v.default) || voices[1] || null;
}
function narrate200(text, file, rate = 0.95, opts = {}) {
  if (isExamSilentRoute202()) return false;
  const s = settings(),
    volume = level19('voice', s) / 100;
  if (!text || s.focus || s.voice === false || !volume || document.hidden) return false;
  if (!opts.keepRun) stopVoice();
  const run = voiceRun200;
  const role = opts.role || 'question';
  const pitch = Number.isFinite(opts.pitch) ? opts.pitch : role === 'koko-hint' ? 1.12 : 1.0;
  const effRate = Number.isFinite(rate) ? rate : role === 'koko-hint' ? 1.02 : 0.95;
  window.__bkLastVoice201 = { role, file: file || null, rate: effRate, pitch, text: String(text).slice(0, 120), ts: Date.now() };
  const end = () => {
    if (run === voiceRun200) {
      bgmDuck(false);
      mp3State.voiceEl = null;
      if (typeof opts.onDone === 'function') opts.onDone();
    }
  };
  const fallback = () => {
    if (run !== voiceRun200) return;
    const normal = text
      .replace(/<[^>]+>/g, ' ')
      .replaceAll(' + ', ' ditambah ')
      .replace(/(\d)\s*[-−]\s*(?=\d)/g, '$1 dikurangi ')
      .replace(/(\d)\s*[x×]\s*(?=\d)/gi, '$1 kali ')
      .replaceAll('÷', ' dibagi ')
      .replaceAll('____', ' titik titik ');
    if (window.KokoDevice) {
      const native = KokoDevice.platform === 'android' ? KokoDevice.speakNeural : KokoDevice.say;
      Promise.resolve(native(normal, { rate: effRate, pitch, volume, role }))
        .catch(() => {
          if (run === voiceRun200) toast('Suara luring belum dapat diputar.');
        })
        .finally(end);
    } else if (window.speechSynthesis) {
      const u = new SpeechSynthesisUtterance(normal);
      const alt = role === 'koko-hint' ? pickAlternateIdVoice201() : null;
      if (alt) u.voice = alt;
      Object.assign(u, { lang: 'id-ID', rate: effRate, pitch, volume, onend: end, onerror: end });
      speechSynthesis.speak(u);
    } else end();
  };
  bgmDuck(true, Math.max(16000, text.length * 160));
  if (file && voiceFiles200[file] && typeof embedded !== 'object') {
    const v = new Audio(assetPath('voice/' + voiceFiles200[file]));
    mp3State.voiceEl = v;
    v.volume = volume;
    v.onended = end;
    let failed = false;
    const fail = () => {
      if (failed || run !== voiceRun200) return;
      failed = true;
      mp3State.voiceEl = null;
      fallback();
    };
    v.onerror = fail;
    v.play().catch((e) => {
      if (e.name === 'NotAllowedError') end();
      else fail();
    });
  } else fallback();
  return true;
}
const KOKO_HINT_CLIPS_201 = ['suara-coba-1.m4a', 'suara-coba-2.m4a', 'suara-peta-6.m4a'];
let kokoHintIdx201 = 0;
function speakKokoHelp201(hintText) {
  if (isExamSilentRoute202()) return false;
  const s = settings(),
    volume = level19('voice', s) / 100;
  if (s.focus || s.voice === false || !volume || document.hidden) return false;
  stopVoice();
  const run = voiceRun200;
  const clip = KOKO_HINT_CLIPS_201[kokoHintIdx201++ % KOKO_HINT_CLIPS_201.length];
  const cleanHint = String(hintText || '').replace(/<[^>]+>/g, ' ').trim();
  const speakDynamic = () => {
    if (run !== voiceRun200 || !cleanHint) return;
    setTimeout(() => {
      if (run !== voiceRun200) return;
      narrate200(cleanHint, null, 1.02, { role: 'koko-hint', pitch: 1.12, keepRun: true });
    }, 180);
  };
  window.__bkLastVoice201 = { role: 'koko-hint', clip, rate: 1.02, pitch: 1.12, text: cleanHint.slice(0, 120), ts: Date.now() };
  if (voiceFiles200[clip] && typeof embedded !== 'object') {
    bgmDuck(true, Math.max(16000, cleanHint.length * 160 + 5500));
    const v = new Audio(assetPath('voice/' + voiceFiles200[clip]));
    mp3State.voiceEl = v;
    v.volume = volume;
    let done = false;
    const next = () => {
      if (done || run !== voiceRun200) return;
      done = true;
      mp3State.voiceEl = null;
      if (cleanHint) speakDynamic();
      else bgmDuck(false);
    };
    v.onended = next;
    v.onerror = next;
    v.play().catch((e) => {
      if (e.name === 'NotAllowedError') {
        if (run === voiceRun200) bgmDuck(false);
      } else next();
    });
    return true;
  }
  return narrate200(cleanHint || 'Pelan-pelan saja, Koko menemanimu!', null, 1.02, {
    role: 'koko-hint',
    pitch: 1.12,
    keepRun: true,
  });
}
const KOKO_MODUL_CLIPS_220 = ['suara-modul-1.m4a', 'suara-modul-2.m4a', 'suara-modul-3.m4a'];
let kokoModulIdx220 = 0;
function speakKokoEncourageModul220() {
  if (isExamSilentRoute202()) return false;
  const s = settings(),
    volume = level19('voice', s) / 100;
  if (s.focus || s.voice === false || !volume || document.hidden) return false;
  stopVoice();
  const run = voiceRun200;
  const availableModul = KOKO_MODUL_CLIPS_220.filter((c) => voiceFiles200[c]);
  const pool = availableModul.length ? availableModul : KOKO_HINT_CLIPS_201.filter((c) => voiceFiles200[c]);
  const clip = pool.length ? pool[kokoModulIdx220++ % pool.length] : null;
  const fallbackUsed = !availableModul.length;
  window.__bkLastVoice220 = { role: 'koko-modul', clip, fallbackUsed, ttsUsed: false, ts: Date.now() };
  if (clip && voiceFiles200[clip] && typeof embedded !== 'object') {
    bgmDuck(true, 6500);
    const v = new Audio(assetPath('voice/' + voiceFiles200[clip]));
    mp3State.voiceEl = v;
    v.volume = volume;
    let done = false;
    const finish = () => {
      if (done || run !== voiceRun200) return;
      done = true;
      mp3State.voiceEl = null;
      bgmDuck(false);
    };
    v.onended = finish;
    v.onerror = finish;
    v.play().catch(() => finish());
    return true;
  }
  return false;
}
