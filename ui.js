(()=>{
const css=document.createElement('style');css.textContent=`
#game{--k:1}#game>div:has(>#wn){display:none!important}
#game>.h.row{background:transparent;padding:0;right:8px;top:8px;display:flex;align-items:center;gap:5px;max-width:calc(100vw - 16px);overflow-x:auto;overscroll-behavior:contain;scrollbar-width:none;border:0;border-radius:0;backdrop-filter:none;box-shadow:none}#game>.h.row::-webkit-scrollbar{display:none}
#game>.h.row button,#bk{min-width:54px;height:40px;padding:0 9px;background:#0b1118cc;border:1px solid #ffffff2e;border-radius:9px;font-size:11px;font-weight:800;letter-spacing:.35px;white-space:nowrap}#game>.h.row button.on{background:#e9b83e;color:#101820;border-color:#ffe08a}
#game>.h.row button.on{background:#f4c24a;color:#1b1200;outline:0}
#m2{grid-column:1/7;grid-row:1;justify-self:end;align-self:center;background:#0b1118cc;border-radius:12px;padding:10px 14px;color:#ffd35a;font-weight:700}
#game>.h.row #pa{background:#b7192b;color:#fff}#lt{touch-action:none;cursor:ew-resize}#game>.h.row #fs{display:none}#topStats{font-size:10px;font-weight:800;letter-spacing:.25px;color:#f8d77a;padding:0 7px;white-space:nowrap}
#bk{position:absolute;left:8px;top:8px}#info{left:60px!important}#map{top:100px!important;border-radius:50%}
#wh{width:calc(min(38vh,38vw)*var(--k))!important}#game{--gh:min(calc(80vh*var(--k)),calc(100vh - 106px))}#gear{height:var(--gh)!important;right:max(7px,env(safe-area-inset-right));bottom:max(7px,env(safe-area-inset-bottom));width:auto;max-width:34vw;filter:drop-shadow(0 8px 14px #0009)}
@media(min-width:800px){#game{--gh:min(calc(80vh*var(--k)),calc(100vh - 66px))}#game>.h.row{right:calc(var(--gh)*.575 + 10px)!important}}
#horn{left:auto!important;right:calc(var(--gh)*.575 + 10px);width:58px;height:58px;border-radius:50%;background:#c4183c;color:#fff;border:3px solid #ff6b85;padding:0;font-size:14px}
#fade{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:0}
.ov{position:absolute;inset:0;z-index:20;background:#050a10b8;display:flex;align-items:center;justify-content:center;padding:10px}.ov[hidden]{display:none}
.bx{background:#0d141df2;border:1px solid #ffffff22;border-radius:18px;padding:12px 14px;width:min(620px,100%);max-height:100%;overflow:auto;text-align:center}
.bx h3{font-size:15px;margin:10px 0 6px}.bx .row{justify-content:center;gap:6px}
.bx button{min-height:44px;min-width:76px;background:#ffffff14}.bx button.on{background:#f4c24a;color:#1b1200;outline:0;font-weight:700}
#x{position:sticky;top:0;float:right;min-width:44px}`;document.head.append(css);
const G$=$('game'),el=(t,id,h)=>{const e=document.createElement(t);e.id=id;e.innerHTML=h||'';return e};
const fade=el('canvas','fade');$('c').after(fade);
const bk=el('button','bk','←'),dn=el('button','dn'),st=el('button','st','SET'),sn=el('button','sn','SOUND');
G$.append(bk);$('pa').before(dn);$('pa').parentNode.append(st,sn);
const topStats=el('span','topStats','FUEL 100% · HULL 100%');$('m2').before(topStats);
let lightDrag=null,lightMoved=false;
$('lt').onpointerdown=e=>{if(!G)return;e.preventDefault();e.stopPropagation();lightDrag={id:e.pointerId,x:e.clientX};lightMoved=false;$('lt').setPointerCapture(e.pointerId)};
$('lt').onpointermove=e=>{if(!lightDrag||lightDrag.id!==e.pointerId)return;const dx=e.clientX-lightDrag.x;if(Math.abs(dx)>1){lightMoved=true;G.lyaw=(G.lyaw||0)+dx*.012;lightDrag.x=e.clientX}};
$('lt').onpointerup=$('lt').onpointercancel=e=>{if(!lightDrag||lightDrag.id!==e.pointerId)return;lightDrag=null;};
$('lt').onclick=e=>{if(lightMoved){lightMoved=false;return}if(G){G.lt^=1;sync()}};

bk.ariaLabel='ফিরে যান';st.ariaLabel='সেটিংস';sn.ariaLabel='শব্দ';dn.ariaLabel='দিন/রাত';$('lt').textContent='LIGHT';$('ap').textContent='AUTO';$('ff').textContent='4×';$('cam').textContent='CAM';$('pa').textContent='PAUSE';dn.textContent='DAY';sn.textContent=S.sound?'SOUND':'MUTE';st.textContent='SET';$('lt').title='আলো জ্বালাতে চাপ দিন; আলো ঘোরাতে বাটনটি ডানে-বামে টানুন';$('ap').ariaLabel='অটো পাইলট';
const panel=el('div','panel'),quit=el('div','quit');panel.className=quit.className='ov';panel.hidden=quit.hidden=true;G$.append(panel,quit);
let K=1,rnd=false,next=0,pauseReturn=false;try{K=+localStorage.lkk||1}catch(e){}
const size=()=>G$.style.setProperty('--k',K);size();
// snapshot the old frame, change the scene, then fade the snapshot away
function smooth(change){fade.width=$('c').width;fade.height=$('c').height;ren.render(sc,cam);fade.getContext('2d').drawImage($('c'),0,0);
 fade.style.transition='none';fade.style.opacity=1;change();draw();hud();fade.offsetWidth;fade.style.transition='opacity 1.6s ease';fade.style.opacity=0;sync()}
const time=v=>smooth(()=>{G.vn=v;setSky()}),weather=v=>smooth(()=>{G.vw=v;setSky()});
const roll=()=>{const a=[0,3,2,1,5,4].filter(v=>v!=G.vw);weather(a[Math.random()*a.length|0]);next=G.t+40};
function sync(){if(!G)return;dn.textContent=G.vn==1?'NIGHT':'DAY';sn.textContent=S.sound?'SOUND':'MUTE';if(!panel.hidden)render()}
const rows=()=>[
 ['দিন না রাত',[['দিন',0],['রাত',1],['সূর্যাস্ত',2],['সূর্যোদয়',3]].map(([n,v])=>[n,G.vn==v,()=>time(v)])],
 ['আবহাওয়া',[['Random',-1],['Clear',0],['Cloudy',3],['Fog',2],['Rain',1],['Heavy rain',5],['Storm',4]].map(([n,v])=>[n,v<0?rnd:!rnd&&G.vw==v,()=>{rnd=v<0;rnd?roll():weather(v)}])],
 ['আলো ও শব্দ',[['সার্চলাইট',!!G.lt,()=>{G.lt^=1;ui()}],['Sound',S.sound,()=>{S.sound=!S.sound;keep()}],['Music',S.music,()=>{S.music=!S.music;keep()}]]],
 ['Graphics',['Low','Medium','High','Ultra'].map((n,v)=>[n,Q==v,()=>{Q=v;try{localStorage.lkq=v}catch(e){}const w=G.vw,t=G.vn;smooth(()=>{build();G.vw=w;G.vn=t;setSky()})}]).concat([30,60].map(f=>[f+' FPS',S.fps==f,()=>{S.fps=f;keep()}]))],
 ['Camera',['পেছন থেকে','সামনে','সাইড ভিউ','উপর থেকে','সারেং ঘর','লঞ্চের মাথা','পেছনের দৃশ্য','সিনেমাটিক'].map((n,v)=>[n,G.cam==v,()=>{G.cam=v;G.ch=G.h;smooth(()=>{})}]).concat([['↺ Reset view',false,()=>{orb=0;orbV=0;zm=1;smooth(()=>{})}]])],
 ['Volume',[['Sound 25%',(S.soundVolume??.8)==.25,()=>{S.soundVolume=.25;keep()}],['Sound 50%',S.soundVolume==.5,()=>{S.soundVolume=.5;keep()}],['Sound 75%',S.soundVolume==.75,()=>{S.soundVolume=.75;keep()}],['Sound 100%',S.soundVolume==1,()=>{S.soundVolume=1;keep()}],['Music 0%',S.musicVolume==0,()=>{S.musicVolume=0;keep()}],['Music 25%',S.musicVolume==.25,()=>{S.musicVolume=.25;keep()}],['Music 50%',S.musicVolume==.5,()=>{S.musicVolume=.5;keep()}],['Music 75%',S.musicVolume==.75,()=>{S.musicVolume=.75;keep()}],['Music 100%',S.musicVolume==1,()=>{S.musicVolume=1;keep()}]]],
 ['Sensitivity',[['Steering −',S.steerSensitivity==.7,()=>{S.steerSensitivity=.7;keep()}],['Steering normal',!S.steerSensitivity||S.steerSensitivity==1,()=>{S.steerSensitivity=1;keep()}],['Steering +',S.steerSensitivity==1.3,()=>{S.steerSensitivity=1.3;keep()}],['Camera −',S.cameraSensitivity==.7,()=>{S.cameraSensitivity=.7;keep()}],['Camera normal',!S.cameraSensitivity||S.cameraSensitivity==1,()=>{S.cameraSensitivity=1;keep()}],['Camera +',S.cameraSensitivity==1.3,()=>{S.cameraSensitivity=1.3;keep()}]]],
 ['Control size',[['ছোট',.85],['মাঝারি',1],['বড়',1.12]].map(([n,v])=>[n,K==v,()=>{K=v;try{localStorage.lkk=v}catch(e){}size()}])]];
function render(){const top=panel.firstChild?.scrollTop||0,box=el('div','bx','<button id="x">✕</button>');box.className='bx';
 for(const[h,list]of rows()){box.insertAdjacentHTML('beforeend',`<h3>${h}</h3>`);const r=el('div','');r.className='row';
  for(const[n,on,fn]of list){const b=el('button','',n);b.className=on?'on':'';b.onclick=()=>{fn();sync()};r.append(b)}box.append(r)}
 box.firstChild.onclick=close;panel.replaceChildren(box);box.scrollTop=top}
const open=()=>{if(!G)return;G.pause=1;panel.hidden=false;render()},close=()=>{panel.hidden=true;if(G&&quit.hidden){if(pauseReturn){pauseReturn=false;pauseScreen.hidden=false;G.pause=1}else G.pause=0}};
function back(){if(!G)return;if(!panel.hidden)return close();G.pause=1;quit.hidden=false}
quit.innerHTML='<div class="bx" role="dialog"><h3>যাত্রা ছেড়ে বের হবেন?</h3><p>Exit করলে এই ট্রিপ বাতিল হবে। টাকা ও কেনা লঞ্চ থাকবে।</p><br><div class="row"><button class="on" id="rs">Resume</button><button id="ex">Exit</button></div></div>';
$('rs').onclick=()=>{quit.hidden=true;G.pause=0};
$('ex').onclick=()=>{quit.hidden=true;G=null;save();show('home');update()};
bk.onclick=back;st.onclick=open;dn.onclick=()=>time(G.vn==1?0:1);sn.onclick=()=>{S.sound=!S.sound;keep();sync()};
panel.onclick=e=>{if(e.target==panel)close()};
// Reference-style in-game pause screen. The simulation loop already respects G.pause.
const pauseScreen=el('div','pauseScreen','<div class="bx pause-box"><div class="pause-head"><span>LAUNCH KING</span><b>বিরতি</b></div><button class="pause-primary" id="pauseResume">▶ Resume</button><div class="row pause-actions"><button id="pauseRestart">↻ Restart trip</button><button id="pauseSettings">⚙ Settings</button><button id="pauseHow">How to play</button><button id="pauseQuit">⌂ Quit to main menu</button></div><p class="pause-hint">যাত্রা বিরতিতে আছে · Resume চাপলে আবার চালু হবে</p></div>');
pauseScreen.hidden=true;G$.append(pauseScreen);
function showPause(){if(!G)return;G.pause=1;panel.hidden=true;quit.hidden=true;pauseScreen.hidden=false}
$('pa').onclick=showPause;
$('pauseResume').onclick=()=>{pauseScreen.hidden=true;if(G)G.pause=0};
$('pauseRestart').onclick=()=>{pauseScreen.hidden=true;startTrip()};
$('pauseSettings').onclick=()=>{pauseReturn=true;pauseScreen.hidden=true;open()};
function showPauseHow(){const box=pauseScreen.querySelector('.pause-box');box.innerHTML='<button id="pauseHowBack">← Back</button><h2>কীভাবে খেলবেন</h2><p>হাল ঘুরিয়ে লঞ্চের দিক নিয়ন্ত্রণ করুন।</p><p>ডান পাশের লিভার টেনে FULL, HALF, SLOW, STOP বা Reverse বেছে নিন।</p><p>📷 দিয়ে Rear, Front, Side, Top ও Captain view বদলান।</p><p>মিনি ম্যাপে ট্যাপ করে নদীপথ দেখুন।</p><button class="pause-primary" id="pauseHowBack2">ফিরে যান</button>';const back=()=>{box.innerHTML='<div class="pause-head"><span>LAUNCH KING</span><b>বিরতি</b></div><button class="pause-primary" id="pauseResume">▶ Resume</button><div class="row pause-actions"><button id="pauseRestart">↻ Restart trip</button><button id="pauseSettings">⚙ Settings</button><button id="pauseHow">How to play</button><button id="pauseQuit">⌂ Quit to main menu</button></div><p class="pause-hint">যাত্রা বিরতিতে আছে · Resume চাপলে আবার চালু হবে</p>';wirePause()};box.querySelector('#pauseHowBack').onclick=back;box.querySelector('#pauseHowBack2').onclick=back}
function wirePause(){const q=id=>pauseScreen.querySelector('#'+id);q('pauseResume').onclick=()=>{pauseScreen.hidden=true;if(G)G.pause=0};q('pauseRestart').onclick=()=>{pauseScreen.hidden=true;startTrip()};q('pauseSettings').onclick=()=>{pauseReturn=true;pauseScreen.hidden=true;open()};q('pauseHow').onclick=showPauseHow;q('pauseQuit').onclick=()=>{pauseScreen.hidden=true;G=null;save();show('home');update()}}
wirePause();
// Android back button
const arm=()=>{if(history.state!='trip')history.pushState('trip','')};
$('go').addEventListener('click',()=>{if(!G)return;panel.hidden=quit.hidden=true;pauseScreen.hidden=true;rnd=false;arm();sync()});
addEventListener('popstate',()=>{if(G){arm();back()}});
setInterval(()=>{if(G&&rnd&&!G.pause&&G.t>next)roll()},1000);
})();

;(()=>{ // studio: launch colours, searchlight controls, engine + water sound
let X={body:null,roof:null,win:null,on:0,col:0,br:1,spd:1};try{Object.assign(X,JSON.parse(localStorage.lkx2||'{}'))}catch(e){}
window.LKX=X;const keep=()=>{try{localStorage.lkx2=JSON.stringify(X)}catch(e){}};
const white=[0xf4f4f0,0xeef0ec];
function paint(g){g.traverse(o=>{if(!o.isMesh)return;if(!o.userData.om)o.userData.om=o.material;const p=o.geometry.parameters||{},roof=p.height==.25;
 const f=m=>{if(!m.color||m.transparent)return m;let c=null;if(m.map&&Array.isArray(o.userData.om))c=X.win;else if(!m.map&&white.includes(m.color.getHex()))c=roof?X.roof:X.body;
  if(c==null)return m;const n=m.clone();n.color.set(c);return n};
 o.material=Array.isArray(o.userData.om)?o.userData.om.map(f):f(o.userData.om)})}
let seen=null;
const box_=document.createElement('div');box_.hidden=true;box_.style.cssText='position:absolute;z-index:15;left:8px;bottom:8px;width:min(300px,60vw);max-height:75%;overflow:auto;background:#0d141df2;border:1px solid #e9b93e;border-radius:12px;padding:10px;font-size:12px';
const btn=document.createElement('button');btn.textContent='STUDIO';btn.className='h';btn.style.cssText='left:8px;top:170px;z-index:14;font-size:11px;font-weight:800';$('game').append(btn,box_);
const C=['#f4f4f0','#1457b8','#15803d','#c1121f','#f4b62c','#6b3fa0','#17233f','#e8743b'],L_=['#fff0c0','#9fd4ff','#ff5a5a','#6dff9a','#d58bff'];
function render(){box_.innerHTML='';const row=(t)=>{const d=document.createElement('div');d.style.cssText='margin:6px 0;display:flex;gap:5px;flex-wrap:wrap;align-items:center';d.append(t);box_.append(d);return d};
 const btnIn=(d,t,fn,bg)=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='min-width:30px;min-height:30px;padding:4px 8px;border:1px solid #fff6'+(bg?';border-radius:50%;background:'+bg:'');b.onclick=()=>{fn();keep();if(me)paint(me);render()};d.append(b)};
 for(const[k,t]of[['body','বডি'],['roof','ছাদ/ডেক'],['win','জানালা']]){const d=row(t);C.forEach(c=>btnIn(d,X[k]==c?'✓':' ',()=>X[k]=c,c))}
 const n=row('নাম');btnIn(n,'বদলান',()=>{const v=prompt('লঞ্চের নাম',P.nm[P.cur]||L[P.cur].n);if(v){P.nm[P.cur]=v.slice(0,24);alert('পরের যাত্রায় নতুন নাম দেখা যাবে')}});
 const l=row('সার্চলাইট');btnIn(l,X.on?'ON':'OFF',()=>X.on^=1);L_.forEach((c,i)=>btnIn(l,X.col==i?'✓':' ',()=>X.col=i,c));
 for(const[k,t]of[['br','উজ্জ্বলতা'],['spd','ঘোরার গতি']]){const d=row(t),r=document.createElement('input');r.type='range';r.min=0;r.max=2.5;r.step=.1;r.value=X[k];r.oninput=()=>{X[k]=+r.value;keep()};d.append(r)}
 const h=row('হর্ন');['ভারী','মাঝারি','চিকন','জাহাজ','বাঁশি'].forEach((t,i)=>btnIn(h,(P.horn==i?'✓ ':'')+t,()=>{P.horn=i;horn()}));
 const s=row('লঞ্চ বদল');P.own.forEach(i=>btnIn(s,(P.cur==i?'✓ ':'')+L[i].n,()=>{P.cur=i;sc.remove(me);me=launch(cols[P.col],i,P.nm[i]||L[i].n)}));
 const e=row('');btnIn(e,'Reset',()=>Object.assign(X,{body:null,roof:null,win:null,on:0,col:0,br:1,spd:1}));btnIn(e,'বন্ধ',()=>box_.hidden=true)}
btn.onclick=()=>{box_.hidden=!box_.hidden;if(!box_.hidden)render()};
X.lights=L_;
// sound: engine hum and water wash follow the speed
let A,eo,eg,wg;
function audio(){if(A)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;A=new AC();eo=A.createOscillator();eo.type='sawtooth';const f=A.createBiquadFilter();f.frequency.value=180;eg=A.createGain();eg.gain.value=0;eo.connect(f);f.connect(eg);eg.connect(A.destination);eo.start();
 const buf=A.createBuffer(1,A.sampleRate*2,A.sampleRate),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=A.createBufferSource();s.buffer=buf;s.loop=true;const w=A.createBiquadFilter();w.frequency.value=600;wg=A.createGain();wg.gain.value=0;s.connect(w);w.connect(wg);wg.connect(A.destination);s.start()}
addEventListener('pointerdown',()=>{audio();if(A&&A.state=='suspended')A.resume()});
setInterval(()=>{const play=$('game').style.display=='block'&&typeof G=='object'&&G;
 if(play&&me&&me!==seen){seen=me;paint(me)}
 if(!A)return;const on=play&&!G.pause&&S.sound&&!document.hidden,v=on?Math.min(1,Math.abs(G.v)/18):0,k=S.soundVolume??.8,t=A.currentTime;
 eo.frequency.setTargetAtTime(38+v*45,t,.3);eg.gain.setTargetAtTime(on?(.035+v*.05)*k:0,t,.2);wg.gain.setTargetAtTime(on?(.01+v*.09)*k:0,t,.3)},250);
})();

;(()=>{ // PBR: textures from the asset pack on launches, wood piers and the river
const load=(f,rep,srgb)=>{const t=new T.TextureLoader().load('pbr_'+f);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep,rep);if(srgb)t.encoding=T.sRGBEncoding;return t};
let K,env,envFor;const cache=new Map(),done=new WeakSet();
function init(){K={paint:{normalMap:load('paint_n.png',3),roughnessMap:load('paint_r.png',3),metalness:.08,roughness:.9},
 wood:{map:load('wood_c.png',2),normalMap:load('wood_n.png',2),roughnessMap:load('wood_r.png',2),metalness:0,roughness:1},
 metal:{normalMap:load('metal_n.png',1),roughnessMap:load('metal_r.png',1),metalness:.7,roughness:.8},
 glass:{roughnessMap:load('glass_r.png',1),metalness:.35,roughness:.5}};
 const sky=load('sky.jpg',1,true);sky.mapping=T.EquirectangularReflectionMapping;
 new T.TextureLoader().load('pbr_sky.jpg',t=>{t.mapping=T.EquirectangularReflectionMapping;const g=new T.PMREMGenerator(ren);env=g.fromEquirectangular(t).texture;g.dispose();cache.forEach(m=>{m.envMap=env;m.needsUpdate=true});const u=water.material.uniforms;u.hdr.value=t})}
function std(src,kind){const key=src.uuid+kind;let m=cache.get(key);if(m)return m;const o=Object.assign({},K[kind]);
 o.color=kind=='wood'?new T.Color(0xffffff):src.color.clone();if(src.map)o.map=src.map;o.side=src.side;o.vertexColors=src.vertexColors;o.envMap=env||null;o.envMapIntensity=.3;
 m=new T.MeshStandardMaterial(o);cache.set(key,m);return m}
const wooden=[0x8b6b45,0x5a3a22];
function apply(root,launchOn){root.traverse(o=>{if(!o.isMesh)return;let inLaunch=false;for(let p=o;p;p=p.parent)if(p.userData.launch){inLaunch=true;break}
 const p=o.geometry.parameters||{};
 const f=m=>{if(!m||!m.color||m.transparent||!(m.isMeshPhongMaterial||m.isMeshLambertMaterial))return m;
  if(wooden.includes(m.color.getHex()))return std(m,'wood');if(!inLaunch||!launchOn)return m;
  if(m.map)return std(m,'glass');return std(m,p.radiusTop<.2?'metal':'paint')};
 o.material=Array.isArray(o.material)?o.material.map(f):f(o.material)})}
setInterval(()=>{if(typeof G!='object'||!G||$('game').style.display!='block'||!water)return;
 const u=water.material.uniforms;if(Q<1){u.hk.value=0;return}if(!K)init();
 // player launch at Medium+, every launch and pier at High+
 if(me)apply(me,true);if(Q>=3)apply(sc,true);
 u.hk.value=u.hdr.value?(G.vn==1?.08:G.vn>=2?.6:.25):0},1500);
window.LKPBR=()=>({mats:cache.size,env:!!env,q:Q});
})();

;(()=>{ // searchlight dial, boats that give way, trip notices
const dial=document.createElement('canvas');dial.width=dial.height=120;dial.setAttribute('aria-label','সার্চলাইট');dial.style.cssText='position:absolute;z-index:13;width:104px;height:104px;touch-action:none;right:265px;bottom:48px;display:none';
const note=document.createElement('div');note.style.cssText='position:absolute;z-index:14;left:50%;top:104px;transform:translateX(-50%);max-width:70vw;background:#0d141de6;border-left:4px solid #38e1c6;border-radius:10px;padding:8px 14px;font-size:13px;pointer-events:none;display:none;text-align:center';
$('game').append(dial,note);
const aim=e=>{const r=dial.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;if(Math.hypot(x,y)<6)return;G.lyaw=-Math.atan2(x,-y);G.ld=35+165*Math.min(1,Math.hypot(x,y)/(r.width*.42))};
dial.onpointerdown=e=>{e.preventDefault();e.stopPropagation();dial.setPointerCapture(e.pointerId);aim(e)};dial.onpointermove=e=>{if(dial.hasPointerCapture(e.pointerId))aim(e)};
function draw(){const x=dial.getContext('2d'),a=G.lyaw||0,r=8+((G.ld||110)-35)/165*42,px=60-Math.sin(a)*r,py=60-Math.cos(a)*r;x.clearRect(0,0,120,120);
 x.fillStyle='#0b1118aa';x.strokeStyle='#e9b83e';x.lineWidth=3;x.beginPath();x.arc(60,60,57,0,7);x.fill();x.stroke();
 x.fillStyle='#fff3b055';x.beginPath();x.moveTo(60,60);x.lineTo(px-Math.cos(a)*11,py+Math.sin(a)*11);x.lineTo(px+Math.cos(a)*11,py-Math.sin(a)*11);x.fill();
 x.fillStyle='#fff';x.beginPath();x.moveTo(60,46);x.lineTo(68,58);x.lineTo(68,76);x.lineTo(52,76);x.lineTo(52,58);x.fill();x.fillStyle='#c4183c';x.fillRect(54,62,12,14);
 x.fillStyle='#fff3b0';x.beginPath();x.arc(px,py,10,0,7);x.fill()}
let timer=0;const say=(t,bad)=>{note.textContent=t;note.style.borderColor=bad?'#ff3b55':'#38e1c6';note.style.display='block';clearTimeout(timer);timer=setTimeout(()=>note.style.display='none',3500)};
let boats=[],trip=null,flag={},last=0;
function spawn(b,first){const d=first?60+Math.random()*260:240+Math.random()*120,s=(Math.random()-.5)*90,fx=Math.sin(G.h),fz=Math.cos(G.h);b.position.set(G.x+fx*d+fz*s,.5,G.z+fz*d-fx*s);b.rotation.y=Math.random()*6}
function boat(){const g=new T.Group(),add_=(geo,c,x,y,z)=>{const m=new T.Mesh(geo,new T.MeshPhongMaterial({color:c}));m.position.set(x,y,z);g.add(m)};add_(new T.BoxGeometry(2,.8,7),0x4a2f1c,0,0,0);add_(new T.BoxGeometry(1.6,.9,2.4),0xb08a4a,0,.8,-.6);add_(new T.CylinderGeometry(.25,.3,1.6,8),0x1d6fb8,0,1.2,2.4);add_(new T.SphereGeometry(.32,8,6),0x8d5a3a,0,2.3,2.4);sc.add(g);return g}
function tick(t){requestAnimationFrame(tick);const dt=Math.min(.05,(t-last)/1000);last=t;
 if(typeof G!='object'||!G||$('game').style.display!='block'||!me)return;
 if(trip!==G){trip=G;flag={};boats.forEach(b=>sc.remove(b));boats=[0,1,2,3,4].map(boat);boats.forEach(b=>spawn(b,true))}
 dial.style.display=G.lt?'block':'none';if(G.lt)draw();if(G.pause)return;
 const fx=Math.sin(G.h),fz=Math.cos(G.h);
 for(const b of boats){const dx=b.position.x-G.x,dz=b.position.z-G.z,ahead=dx*fx+dz*fz,side=dx*fz-dz*fx;
  if(ahead>-20&&ahead<110&&Math.abs(side)<30){const k=(side<0?-1:1)*14*dt;b.position.x+=fz*k;b.position.z-=fx*k;b.rotation.y=G.h+(side<0?-1.57:1.57)}
  else{b.position.x+=Math.sin(b.rotation.y)*1.5*dt;b.position.z+=Math.cos(b.rotation.y)*1.5*dt}
  if(ahead<-80||Math.hypot(dx,dz)>450)spawn(b)}
 const p=W3[dest+1],d=Math.hypot(p[0]-G.x,p[1]-G.z),kn=Math.abs(G.v)/2;
 if(!flag.go&&kn>1){flag.go=1;say('লঞ্চ ঘাট ছাড়ছে। শুভ যাত্রা, ক্যাপ্টেন!')}
 if(!flag.near&&d<400){flag.near=1;say('সামনে '+D[dest][0]+' ঘাট। গতি কমান।')}
 if(d<180&&kn>4&&t-(flag.fast||0)>6000){flag.fast=t;say('গতি বেশি! ভিড়তে ৪ নটের নিচে নামান।',1)}}
requestAnimationFrame(tick)})();

;(()=>{ // red popup: tap to berth automatically
const b=document.createElement('button');b.textContent='⚓ ঘাটে ভেড়ান';b.style.cssText='position:absolute;z-index:16;left:50%;top:150px;transform:translateX(-50%);background:#c4183c;color:#fff;border:3px solid #ff8095;border-radius:30px;padding:10px 22px;font-weight:800;font-size:16px;display:none';
$('game').append(b);b.onclick=()=>{if(G){G.dock={};G.ap=0}b.style.display='none'};
setInterval(()=>{const ok=typeof G=='object'&&G&&!G.dock&&!G.pause&&$('game').style.display=='block'&&Math.hypot(berthX(dest+1)-G.x,W3[dest+1][1]-G.z)<170;b.style.display=ok?'block':'none'},300);
})();
