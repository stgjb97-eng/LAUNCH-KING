(()=>{
const css=document.createElement('style');css.textContent=`
#game{--k:1}#game>div:has(>#wn){display:none!important}
#game>.h.row{background:none;padding:0;right:8px;top:8px;display:grid;grid-template-columns:repeat(7,auto);gap:6px;justify-items:stretch}
#game>.h.row button,#bk{width:44px;height:44px;padding:0;background:#0b1118cc;border:1px solid #ffffff2e;border-radius:12px;font-size:19px}
#game>.h.row button.on{background:#f4c24a;color:#1b1200;outline:0}
#m2{grid-column:1/7;grid-row:1;justify-self:end;align-self:center;background:#0b1118cc;border-radius:12px;padding:10px 14px;color:#ffd35a;font-weight:700}
#game>.h.row #pa{grid-column:7;grid-row:1}#game>.h.row #fs{display:none}
#bk{position:absolute;left:8px;top:8px}#info{left:60px!important}#map{top:100px!important;border-radius:50%}
#wh{width:calc(min(38vh,38vw)*var(--k))!important}#game{--gh:min(calc(80vh*var(--k)),calc(100vh - 106px))}#gear{height:var(--gh)!important}
@media(min-width:800px){#game{--gh:min(calc(80vh*var(--k)),calc(100vh - 66px))}#game>.h.row{right:calc(var(--gh)*.575 + 10px)!important}}
#horn{left:auto!important;right:calc(var(--gh)*.575 + 10px);width:68px;height:68px;border-radius:50%;background:#c4183c;color:#fff;border:3px solid #ff6b85;padding:0;font-size:14px}
#fade{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:0}
.ov{position:absolute;inset:0;z-index:20;background:#050a10b8;display:flex;align-items:center;justify-content:center;padding:10px}.ov[hidden]{display:none}
.bx{background:#0d141df2;border:1px solid #ffffff22;border-radius:18px;padding:12px 14px;width:min(620px,100%);max-height:100%;overflow:auto;text-align:center}
.bx h3{font-size:15px;margin:10px 0 6px}.bx .row{justify-content:center;gap:6px}
.bx button{min-height:44px;min-width:76px;background:#ffffff14}.bx button.on{background:#f4c24a;color:#1b1200;outline:0;font-weight:700}
#x{position:sticky;top:0;float:right;min-width:44px}`;document.head.append(css);
const G$=$('game'),el=(t,id,h)=>{const e=document.createElement(t);e.id=id;e.innerHTML=h||'';return e};
const fade=el('canvas','fade');$('c').after(fade);
const bk=el('button','bk','←'),dn=el('button','dn'),st=el('button','st','⚙️'),sn=el('button','sn');
G$.append(bk);$('pa').before(dn);$('pa').parentNode.append(st,sn);
bk.ariaLabel='ফিরে যান';st.ariaLabel='সেটিংস';sn.ariaLabel='শব্দ';dn.ariaLabel='দিন/রাত';$('lt').textContent='💡';$('ap').textContent='🤖';$('ap').ariaLabel='অটো';
const panel=el('div','panel'),quit=el('div','quit');panel.className=quit.className='ov';panel.hidden=quit.hidden=true;G$.append(panel,quit);
let K=1,rnd=false,next=0;try{K=+localStorage.lkk||1}catch(e){}
const size=()=>G$.style.setProperty('--k',K);size();
// snapshot the old frame, change the scene, then fade the snapshot away
function smooth(change){fade.width=$('c').width;fade.height=$('c').height;ren.render(sc,cam);fade.getContext('2d').drawImage($('c'),0,0);
 fade.style.transition='none';fade.style.opacity=1;change();draw();hud();fade.offsetWidth;fade.style.transition='opacity 1.6s ease';fade.style.opacity=0;sync()}
const time=v=>smooth(()=>{G.vn=v;setSky()}),weather=v=>smooth(()=>{G.vw=v;setSky()});
const roll=()=>{const a=[0,3,2,1,5,4].filter(v=>v!=G.vw);weather(a[Math.random()*a.length|0]);next=G.t+40};
function sync(){if(!G)return;dn.textContent=G.vn==1?'☀️':'🌙';sn.textContent=S.sound?'🔊':'🔇';if(!panel.hidden)render()}
const rows=()=>[
 ['দিন না রাত',[['☀️ দিন',0],['🌙 রাত',1],['🌇 সূর্যাস্ত',2],['🌅 সূর্যোদয়',3]].map(([n,v])=>[n,G.vn==v,()=>time(v)])],
 ['আবহাওয়া',[['🎲 Random',-1],['☀️ Clear',0],['☁️ Cloudy',3],['🌫 Fog',2],['🌧 Rain',1],['🌧 Heavy rain',5],['⛈ Storm',4]].map(([n,v])=>[n,v<0?rnd:!rnd&&G.vw==v,()=>{rnd=v<0;rnd?roll():weather(v)}])],
 ['আলো ও শব্দ',[['💡 সার্চলাইট (রাতে)',!!G.lt,()=>{G.lt^=1;ui()}],['🔊 Sound',S.sound,()=>{S.sound=!S.sound;keep()}],['🎵 Music',S.music,()=>{S.music=!S.music;keep()}]]],
 ['Graphics',['Lite','Low','Medium','High'].map((n,v)=>[n,Q==v,()=>{Q=v;try{localStorage.lkq=v}catch(e){}const w=G.vw,t=G.vn;smooth(()=>{build();G.vw=w;G.vn=t;setSky()})}]).concat([30,60].map(f=>[f+' FPS',S.fps==f,()=>{S.fps=f;keep()}]))],
 ['Camera',['পেছন থেকে','উপর থেকে','সারেং ঘর'].map((n,v)=>[n,G.cam==v,()=>{G.cam=v;smooth(()=>{})}]).concat([['↺ Reset view',false,()=>{orb=0;zm=1;smooth(()=>{})}]])],
 ['Control size',[['ছোট',.85],['মাঝারি',1],['বড়',1.12]].map(([n,v])=>[n,K==v,()=>{K=v;try{localStorage.lkk=v}catch(e){}size()}])]];
function render(){const top=panel.firstChild?.scrollTop||0,box=el('div','bx','<button id="x">✕</button>');box.className='bx';
 for(const[h,list]of rows()){box.insertAdjacentHTML('beforeend',`<h3>${h}</h3>`);const r=el('div','');r.className='row';
  for(const[n,on,fn]of list){const b=el('button','',n);b.className=on?'on':'';b.onclick=()=>{fn();sync()};r.append(b)}box.append(r)}
 box.firstChild.onclick=close;panel.replaceChildren(box);box.scrollTop=top}
const open=()=>{if(!G)return;G.pause=1;panel.hidden=false;render()},close=()=>{panel.hidden=true;if(G&&quit.hidden)G.pause=0};
function back(){if(!G)return;if(!panel.hidden)return close();G.pause=1;quit.hidden=false}
quit.innerHTML='<div class="bx" role="dialog"><h3>যাত্রা ছেড়ে বের হবেন?</h3><p>Exit করলে এই ট্রিপ বাতিল হবে। টাকা ও কেনা লঞ্চ থাকবে।</p><br><div class="row"><button class="on" id="rs">Resume</button><button id="ex">Exit</button></div></div>';
$('rs').onclick=()=>{quit.hidden=true;G.pause=0};
$('ex').onclick=()=>{quit.hidden=true;G=null;save();show('home');update()};
bk.onclick=back;st.onclick=open;dn.onclick=()=>time(G.vn==1?0:1);sn.onclick=()=>{S.sound=!S.sound;keep();sync()};
panel.onclick=e=>{if(e.target==panel)close()};
// Android back button
const arm=()=>{if(history.state!='trip')history.pushState('trip','')};
$('go').addEventListener('click',()=>{if(!G)return;panel.hidden=quit.hidden=true;rnd=false;arm();sync()});
addEventListener('popstate',()=>{if(G){arm();back()}});
setInterval(()=>{if(G&&rnd&&!G.pause&&G.t>next)roll()},1000);
})();
