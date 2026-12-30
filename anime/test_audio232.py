"""Run from the repository root with python anime/test_audio232.py."""
from pathlib import Path
import sys, tempfile
import numpy as np
from scipy.io import wavfile
from lam_phim import audio232
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'ke_chuyen'))
import dung_phim as D

def test_mix():
    sr = D.SR
    voice = np.sin(2*np.pi*210*np.arange(sr)/sr)*0.10
    fx = dict(t=1.5, ten='buoc', to=.6)
    base = dict(T=4, noi=[dict(t=.2,i=0)], shots=[], am=[fx],
                canh=[dict(t0=0,t1=4,amb='phong')])
    with tempfile.TemporaryDirectory() as tmp:
        def render(tl, mode):
            mix, music = audio232(tl, mode)
            path, env = D.tron_tieng(mix,[voice],music,50,tmp)
            return wavfile.read(path)[1],env
        normal,env=render(base,'tat')
        rain=dict(base,canh=[dict(t0=0,t1=4,amb='mua')])
        only,e2=render(rain,'voice')
        wet,e3=render(rain,'tat')
        assert env==e2==e3 and len(normal)==len(only)==len(wet)==sr*4
        assert np.any(normal[int(1.5*sr):2*sr]) and not np.any(normal[2*sr:])
        assert not np.any(only[int(1.3*sr):]) and np.any(only[:sr])
        assert np.any(wet[2*sr:])
        assert audio232(base,'tuoi_sang')[0]['am'][0]['to']==.3 and fx['to']==.6
        assert audio232(base,'voice')[1]=='tat'
        print('Audio 2.3.2 OK')
if __name__=='__main__':
    test_mix()
