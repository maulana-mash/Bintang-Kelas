from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import subprocess,json
def validate(f):
    props=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries','stream=sample_rate,codec_name,profile,channels,duration,bit_rate','-of','json',str(f)]))['streams']
    assert len(props)==1,f
    p=props[0]
    assert p['codec_name']=='aac' and p['profile']=='LC' and p['channels']==1 and int(p['sample_rate'])==24000 and float(p['duration'])>.22,(f,p)
    subprocess.run(['ffmpeg','-loglevel','error','-xerror','-i',str(f),'-f','null','-'],check=True)
    return float(p['duration']),int(p['bit_rate'])
with ThreadPoolExecutor(4) as pool:
    rows=list(pool.map(validate,Path('web/assets/voice').glob('*.m4a')))
assert len(rows)>=511
print('PASS',len(rows),'AAC-LC, mono 24 kHz, decoded',round(sum(t for t,b in rows),1),'s, bitrate min/max',min(b for t,b in rows),max(b for t,b in rows))
