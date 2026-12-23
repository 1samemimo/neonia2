import sys
src=open('/home/claude/tests/regreso.py').read()
a="        if '1' in solo:"
nu='''        if 'c' in solo:
            p=await nuevo(b,'Cx');print([await p.evaluate("c=>N.NET.limpia(c)",c) for c in('taco 47','TAC047','t4co4 7','ZZ9Q','LUNA1O','ELOTE')])
            await p.evaluate("N.levelUp2=N.levelUp;0");await p.evaluate("N.debug.startCountAt({stage:0,hero:'nova',risk:1,players:1,pacts:[]},Date.now()+300)");await p.wait_for_timeout(5500)
            await p.close();c=await b.new_context(viewport={'width':390,'height':780},device_scale_factor=2,is_mobile=True,has_touch=True);p=await c.new_page();p.on('pageerror',lambda e:er.append('cartas '+str(e)[:200]));await p.goto('http://localhost:8767/'+U);await p.wait_for_timeout(700);await entra(p);await p.wait_for_timeout(2500)
            await p.evaluate("N.debug.startCountAt({stage:0,hero:'nova',risk:1,players:1,pacts:[]},Date.now()+300)");await p.wait_for_timeout(5000)
            await p.evaluate("N.R.P.pas={dmg:1};N.R.P.w[0].lv=5;N.R.choosing=true;N.levelUp([{k:'w',id:'llave',lv:1,nw:1},{k:'p',id:N.EVO.estrella.p,lv:1},{k:'w',id:'estrella',lv:6}]);0");await p.wait_for_timeout(1500);await p.screenshot(path='/tmp/cartas.png');await p.evaluate("document.querySelector('.card .inf').click()");await p.wait_for_timeout(400);await p.screenshot(path='/tmp/cartas2.png');await c.close()
        if 'r' in solo:
            A,B,k=await pareja();await juega(A,B);await A.evaluate("N.R.P.max=N.R.P.hp=200;0")
            await A.evaluate("for(var i=0;i<26;i++){var a=i/26*6.28;N.G.spawn('bit'in N.EST?'bit':Object.keys(N.EST)[0],N.R.P.x+Math.cos(a)*95,N.R.P.y+Math.sin(a)*70,{force:1})}0")
            await B.evaluate("N.R.P.x=N.R.P.x;N.R.P.hp=0;N.R.P.rev=0;N.NET.down()");await A.wait_for_timeout(700)
            for t in range(16):
                r=await A.evaluate("()=>{var f=Object.values(N.NET.fr)[0],P=N.R.P;if(!f)return null;var dx=f.x-P.x,dy=f.y-P.y,d=Math.hypot(dx,dy);['a','d','w','s'].forEach(k=>dispatchEvent(new KeyboardEvent('keyup',{key:k})));if(d>22){if(Math.abs(dx)>10)dispatchEvent(new KeyboardEvent('keydown',{key:dx>0?'d':'a'}));if(Math.abs(dy)>10)dispatchEvent(new KeyboardEvent('keydown',{key:dy>0?'s':'w'}))}return[Math.round(d),+(N.NET.rvT||0).toFixed(2),Math.round(P.hp),f.dn?'caído':'de pie',N.R.E.filter(e=>!e.dead&&Math.hypot(e.x-f.x,(e.y-f.y)*66/46)<60).length]}")
                m=await B.evaluate("[+(N.NET.rvMe||0).toFixed(2),N.R.P.down?1:0,Math.round(N.R.P.hp),+N.R.downT.toFixed(0)]")
                print('   ',r,m,flush=True)
                if t==5:await A.screenshot(path='/tmp/rev.png')
                if r and r[3]=='de pie':break
                await A.wait_for_timeout(250)
            await fin(A,B)
'''
exec(compile(src.replace(a,nu+a,1),'revive','exec'))
