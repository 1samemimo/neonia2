"""Hornea piezas y mide. uso: mus3.py URL "badbuncio:1,mia:2,barrio:z2,menu:m" segundos"""
import asyncio,base64,sys,numpy as np,wave
from playwright.async_api import async_playwright
U,Q,SG=sys.argv[1],sys.argv[2].split(','),float(sys.argv[3])
JS="""async([id,k,seg])=>{SFX._horno.log=null;var w=k[0]==='z'?SFX._w('zona',+k[1]||2,id):k[0]==='m'?SFX._w('menu',0,id,'menu'):(()=>{var M=SFX._M3;return{e:'jefe',nv:+k,P:M.S[id+Math.min(3,+k)]||M.S[id]||M.S[M.ALIAS[id]]||M.S.nucleo,v:id,inf:0,ya:0}})();
 var t0=performance.now(),b=await SFX.hornea(seg,()=>({w:w})),L=b.getChannelData(0),R=b.getChannelData(1),q=new Int16Array(L.length*2);for(var i=0;i<L.length;i++){q[i*2]=Math.max(-1,Math.min(1,L[i]))*32767;q[i*2+1]=Math.max(-1,Math.min(1,R[i]))*32767}
 var u=new Uint8Array(q.buffer),s='';for(i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return[btoa(s),b.reg.map(r=>r[1]).slice(0,40),b.no,SFX._neonErr||null,SFX._horno.err||null,Math.round(performance.now()-t0)]}"""
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);p=await b.new_page();p.on('pageerror',lambda e:print('ERR',str(e)[:200]))
    await p.goto(U);await p.wait_for_timeout(1500)
    for q in Q:
      id,k=q.split(':');d,reg,no,e1,e2,ms=await p.evaluate(JS,[id,k,SG]);x=np.frombuffer(base64.b64decode(d),dtype=np.int16).reshape(-1,2);f=f'/home/claude/work/mus3/{id}_{k}.wav'
      with wave.open(f,'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(32000);w.writeframes(x.tobytes())
      m=x.mean(1)/32768;m=m[int(32000*2):];S=np.abs(np.fft.rfft(m*np.hanning(len(m))))**2;fr=np.fft.rfftfreq(len(m),1/32000);tot=S.sum();bd=[S[(fr>=a)&(fr<c)].sum()/tot for a,c in((20,90),(90,250),(250,1000),(1000,3000),(3000,8000),(8000,16000))]
      r=20*np.log10(np.sqrt((m**2).mean())+1e-9);print(f'{q:14s} rms {r:.1f} dB pico {np.abs(m).max():.2f} bandas% '+' '.join(f'{v*100:.0f}' for v in bd),'notas',no,'err',e1,e2,ms,'ms',' '.join(z.split('/')[1] for z in reg[::4][:10]),flush=True)
    await b.close()
asyncio.run(main())
