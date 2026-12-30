"""Quantize the original Sherpa/Piper id_ID news_tts network with static per-channel weights."""
from pathlib import Path
import shutil, sys
import numpy as np
import onnx
from onnx import helper,numpy_helper as nh
source=Path(sys.argv[1]).resolve()
dest=Path('android/app/src/main/assets/tts-id')
dest.mkdir(exist_ok=True,parents=True)
m=onnx.load(next(source.glob('*.onnx')))
assert dict((i.key,i.value) for i in m.metadata_props)['voice']=='id'
helper.set_model_props(m,{i.key:i.value for i in m.metadata_props})
g=m.graph
nodes=[]
for param in list(g.initializer):
    w=nh.to_array(param)
    if w.dtype!=np.float32 or w.size<16000 or w.ndim<2:continue
    scale=np.maximum(np.abs(w).reshape(len(w),-1).max(axis=1)/127,np.float32(1e-9))
    q=np.rint(w/scale.reshape((-1,)+(1,)*(w.ndim-1))).clip(-127,127).astype(np.int8)
    parts=[nh.from_array(v,param.name+'_'+s) for s,v in [('int8',q),('factor',scale),('offset',np.zeros(len(w),np.int8))]]
    nodes.append(helper.make_node('DequantizeLinear',[i.name for i in parts],[param.name],axis=0))
    g.initializer.remove(param)
    g.initializer.extend(parts)
old=list(g.node)
del g.node[:]
g.node.extend(nodes+old)
onnx.checker.check_model(m)
onnx.save(m,dest/'id.onnx')
shutil.copyfile(source/'tokens.txt',dest/'tokens.txt')
for p in (source/'espeak-ng-data').rglob('*'):
    if p.is_file() and (p.name in ('phondata','phontab','phonindex','intonations','id_dict','en_dict','id','en','en-US') or p.name.startswith('phondata-')):
        target=dest/p.relative_to(source)
        target.parent.mkdir(exist_ok=True,parents=True)
        shutil.copyfile(p,target)
import sherpa_onnx as so
cfg=so.OfflineTtsConfig()
cfg.model.vits.model=str(dest/'id.onnx')
cfg.model.vits.tokens=str(dest/'tokens.txt')
cfg.model.vits.data_dir=str(dest/'espeak-ng-data')
cfg.model.num_threads=2
engine=so.OfflineTts(cfg)
audio=engine.generate("Ayo, Koko! Kita belajar tentang makanan di Indonesia.")
s=np.array(audio.samples)
assert audio.sample_rate==22050 and np.isfinite(s).all() and len(s)>22050 and s.std()>.001
print('Offline id_ID',len(nodes),'weights',sum(p.stat().st_size for p in dest.rglob('*') if p.is_file()),'bytes',len(s)/audio.sample_rate,'seconds')

