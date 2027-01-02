function ask(msg,input,only){return new Promise(done=>{const d=document.createElement('dialog');d.style.cssText='margin:auto;border:2px solid #f4b62c;border-radius:14px;background:#0b2947;color:#fff;padding:16px;max-width:80vw;text-align:center';const p=document.createElement('p');p.textContent=msg;d.append(p);let f;if(input){f=document.createElement('input');f.style.cssText='display:block;margin:10px auto;padding:8px;font:inherit';d.append(f)}
const end=v=>{d.remove();done(v)};for(const [t,v] of only?[['OK',1]]:[['OK',1],['Cancel',0]]){const b=document.createElement('button');b.textContent=t;b.style.margin='10px 6px 0';b.onclick=()=>end(v?(input?f.value:true):false);d.append(b)}d.oncancel=e=>{e.preventDefault();end(false)};document.body.append(d);d.showModal()})}
const say=m=>ask(m,0,1);
const S=Object.assign({sound:true,music:false,anim:true,fps:matchMedia('(pointer:coarse)').matches?60:60,steerSensitivity:1,cameraSensitivity:1,soundVolume:.75,musicVolume:.5},JSON.parse(localStorage.lks||'{}'));

const $=i=>document.getElementById(i),R=Math.random,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),tk=n=>'৳'+Math.round(n).toLocaleString('en-IN');
const names='পদ্মা,মেঘনা,যমুনা,সুরভী,সুন্দরবন,পারাবত,কীর্তনখোলা,গ্রীন লাইন,টিপু,ফারহান,মানামী,অ্যাডভেঞ্চার,তাসরিফ,কর্ণফুলী,রাজহংস,শুভরাজ,প্রিন্স,কুয়াকাটা,রয়্যাল ক্রুজ,লঞ্চ কিং VIP'.split(',');
const FLEET0=['সুন্দরবন ১৬','পারাবত ১৮','সুরভী ৯','কীর্তনখোলা ১০','মানামী','কুয়াকাটা ২','অ্যাডভেঞ্চার ৯','গ্রিন লাইন ২ ও ৩','সুন্দরবন ১০','পারাবত ১২','কর্ণফুলী ১৩','ভোলা','তাসরিফ ৪','গ্লোরী অব শ্রীনগর ৭','সোনারতরী ১','ময়ূর ৭','ইমাম হাসান ৫','এ আর খান ১','কুয়াকাটা ১','রাজহংস ৮'];
const L=FLEET0.map((n,i)=>({n:'এমভি '+n,p:i==19?10000000:i*i*6000+i*14000,v:9+i*.35,c:150+i*30,d:2+(i>5)+(i>12)}));
const cols=['#f4f4f0','#e8743b','#1fa79a','#c93c4a','#3567c9','#f4b62c','#7a3fb0'];
const D=[['চাঁদপুর',77,0],['বরিশাল',160,1],['পটুয়াখালী',200,2],['ভোলা',190,3],['হাতিয়া',260,4],['কুয়াকাটা',310,5],['পিরোজপুর',185,6],['বরগুনা',250,7],['কালাইয়া',210,8],['মনপুরা',230,9],['সন্দ্বীপ',280,10],['কক্সবাজার',420,11]];
let P={cash:50000,own:[0],cur:0,col:0,hp:100,fuel:100,up:0,horn:0,nm:{},trips:0,earn:0};
try{Object.assign(P,JSON.parse(localStorage.lk||'{}'))}catch(e){}
const save=()=>{try{localStorage.lk=JSON.stringify(P)}catch(e){}};
let dest=0,origin=0,activeRoute=[],night=0,wx=0,roof=0,G=null;
const art=new Image;art.src='img2.webp';
function boat(x,px,py,s,col,i){const d=L[i].d,w=(100+i*3)*s;x.fillStyle='#0d2341';x.beginPath();x.moveTo(px-w,py-30*s);x.lineTo(px+w,py-30*s);x.lineTo(px+w*.75,py);x.lineTo(px-w*.75,py);x.fill();
for(let k=0;k<d;k++){const q=w*(.95-k*.12),y=py-30*s-(k+1)*30*s;x.fillStyle=col;x.fillRect(px-q,y,q*2,28*s);x.fillStyle=night?'#ffd36a':'#27506f';for(let a=-q+8*s;a<q-12*s;a+=20*s)x.fillRect(px+a,y+7*s,12*s,15*s);x.fillStyle='#f4b62c';x.fillRect(px-q,y,q*2,3*s)}
x.fillRect(px-2*s,py-(d*30+75)*s,4*s,45*s);x.fillStyle='#c93c4a';x.fillRect(px+2*s,py-(d*30+75)*s,28*s,16*s)}
function menu(){activeRoute=routeFor(origin,dest+1);const l=L[P.cur],x=$('pv').getContext('2d');x.clearRect(0,0,420,230);if(P.cur==19)x.drawImage(art,95,0,230,230);else{x.fillStyle='#1b628a';x.fillRect(0,185,420,45);boat(x,210,200,1.2,cols[P.col],P.cur)}
$('cash').textContent=tk(P.cash);$('ln').textContent=`${P.nm[P.cur]||l.n} | ${(l.v+P.up).toFixed(1)} নট | ${l.c} যাত্রী | হাল ${P.hp|0}% | তেল ${P.fuel|0}%`;
$('bt').textContent=night?'🌙 রাতের ট্রিপ':'☀️ দিনের ট্রিপ';$('bw').textContent=['🌤 পরিষ্কার','🌧 বৃষ্টি ভাড়া+২০%','🌫 কুয়াশা ভাড়া+২০%'][wx];$('bro').textContent=roof?'✅ ছাদে যাত্রী +৩০%, ঝুঁকি':'ছাদে যাত্রী নেই';
const from=$('from');if(from){from.innerHTML=Array.from({length:D.length+1},(_,i)=>`<option value="${i}">${placeName(i)}</option>`).join('');from.value=String(origin);from.onchange=()=>{origin=+from.value;if(origin===dest+1)dest=(origin===0?0:origin%D.length);menu()}}
$('dst').innerHTML='';D.forEach((d,i)=>{const b=document.createElement('button');const path=routeFor(origin,i+1);b.className=i==dest?'on':'';b.disabled=!path.length||origin===i+1;b.innerHTML=`<b>${d[0]}</b><br><small>${path.length?(rlen(i)||d[1]*KM_BOOST).toFixed(0)+' কিমি নদীপথ · '+tk(fare(i)):'সরাসরি রুট নেই'}</small>`;b.onclick=()=>{dest=i;menu()};$('dst').append(b)});
$('stat').textContent=`১২টি সংরক্ষিত Auto Route · ${placeName(origin)} → ${D[dest][0]} · ক্যাপ্টেনের রেকর্ড: ${P.trips} ট্রিপ, মোট আয় ${tk(P.earn)}`;drawRoute();save()}
// কিলোমিটার ও ভাড়া বাড়াতে-কমাতে শুধু এই দুটি সংখ্যা বদলান
const KM_BOOST=1.25,MONEY_BOOST=1.25,PER_KM=39/KM_BOOST;
const fare=i=>D[i][1]*L[P.cur].c*.8*MONEY_BOOST*(1+(night&&.15)+(wx&&.2)+(roof&&.3));
function show(id){document.querySelectorAll('.s').forEach(e=>e.classList.toggle('show',e.id==id));$('game').style.display=id=='game'?'block':'none'}
function garage(){$('list').innerHTML='';L.forEach((l,i)=>{const own=P.own.includes(i),e=document.createElement('button');e.className='card'+(i==P.cur?' on':'')+(i==19?' g':'');e.innerHTML=(i==19?`<img src="${art.src}" width="100%">👑 `:'')+`<b>${l.n}</b><br>${l.v.toFixed(1)} নট · ${l.c} জন<br>${own?'কেনা আছে':tk(l.p)}`;
e.onclick=async()=>{if(!own){if(P.cash<l.p)return say('টাকা যথেষ্ট নেই');if(!await ask(l.n+' কিনবেন?'))return;P.cash-=l.p;P.own.push(i)}P.cur=i;save();garage()};$('list').append(e)});show('gar')}
function pay(c){if(P.cash<c){say('দরকার '+tk(c));return 0}P.cash-=c;return 1}
$('bg').onclick=garage;$('back').onclick=()=>{show('port');menu()};
$('bn').onclick=async()=>{const n=await ask('লঞ্চের নাম',1);if(n)P.nm[P.cur]=n.slice(0,24);menu()};
$('bc').onclick=()=>{P.col=(P.col+1)%7;menu()};$('bt').onclick=()=>{night^=1;menu()};$('bw').onclick=()=>{wx=(wx+1)%3;menu()};$('bro').onclick=()=>{roof^=1;menu()};
$('bh').onclick=()=>{P.horn=(P.horn+1)%3;horn();menu()};
$('bu').onclick=async()=>{const c=40000*(P.up+1);if(P.up<6&&await ask('আপগ্রেড '+tk(c))&&pay(c))P.up++;menu()};
$('br').onclick=()=>{const c=(200-P.hp-P.fuel)*150;if(pay(c))P.hp=P.fuel=100;menu()};
let ac;function tone(f,t,v){if(!S.sound)return;ac=ac||new AudioContext;ac.resume();const o=ac.createOscillator(),g=ac.createGain();o.type='sawtooth';o.frequency.value=f;g.gain.value=v*(S.soundVolume??.75);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+t)}
function horn(){const f=[110,160,220,85,300][P.horn]||110;tone(f,1.4,.15);tone(f*1.26,1.4,.1)}
const GN=['FULL','HALF','SLOW','STOP','SLOW','HALF','FULL','ASTERN'],GV=[1,.65,.35,0,-.15,-.3,-.45,-.6];
// throttle lever: only #lever moves. G.g is the single source of truth.
// LY = lever offset per notch, LB = tap row of each fixed label (% of control height)
const LY=[34,39,44,49,54,59,63,67],LB=[31.1,39.5,47.6,55.7,65.3,73,80.3,87.3];
const TH=$('gear'),LV=$('lever'),MK=$('mark');let drag=null,pos=3,shown='';
function lever(){const p=drag==null?(G?G.g:3):pos,k=p+'|'+(G?G.g:3);if(k==shown)return;shown=k;
 const i=Math.floor(p),y=LY[i]+((LY[i+1]??LY[i])-LY[i])*(p-i);TH.style.setProperty('--k',y);MK.style.top=LB[G?G.g:3]+'%'}
function shift(i){G.ap=0;if(i!=G.g){G.g=i;if(navigator.vibrate)navigator.vibrate(i==3?30:12);tone(90,.05,.12)}ui();lever()}
const yAt=e=>{const r=TH.getBoundingClientRect();return(e.clientY-r.top)/r.height*100};
// the notch under the finger is the selected one
function move(e){if(!drag||e.pointerId!=drag.id)return;e.preventDefault();const y=yAt(e);let n=0;LB.forEach((v,i)=>{if(Math.abs(v-y)<Math.abs(LB[n]-y))n=i});pos=n;shift(n);lever()}
TH.onpointerdown=e=>{if(!G||drag)return;e.preventDefault();e.stopPropagation();drag={id:e.pointerId};TH.setPointerCapture(e.pointerId);TH.classList.add('drag');G.ap=0;move(e)};
TH.onpointermove=move;
TH.onpointerup=TH.onpointercancel=TH.onlostpointercapture=e=>{if(!drag||e.pointerId!=drag.id)return;drag=null;TH.classList.remove('drag');lever()};
TH.oncontextmenu=TH.ondragstart=()=>false;
(function loop(){lever();requestAnimationFrame(loop)})();
const CAMS=['পেছন থেকে','সামনে','সাইড ভিউ','উপর থেকে','সারেং ঘর','লঞ্চের মাথা','পেছনের দৃশ্য','সিনেমাটিক'];
function ui(){$('ap').className=G.ap?'on':'';$('ff').className=G.ff>1?'on':'';$('lt').className=G.lt?'on':''}
let grab=null;const W=$('wh'),ang=e=>{const r=W.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)};
W.ondragstart=()=>false;W.onpointerdown=e=>{e.preventDefault();W.setPointerCapture(e.pointerId);grab=ang(e);G.ap=0;ui()};
W.onpointermove=e=>{if(grab==null)return;let a=ang(e),d=Math.atan2(Math.sin(a-grab),Math.cos(a-grab));grab=a;G.r=cl(G.r+d*.42*(S.steerSensitivity||1),-1,1)};W.onpointerup=W.onpointercancel=()=>grab=null;
$('horn').onclick=()=>{horn();G.o.forEach(o=>{if(o.t&&o.z-G.s<1.5)o.x+=o.x>G.x?.35:-.35})};
$('ap').onclick=()=>{G.ap^=1;ui()};$('ff').onclick=()=>{G.ff=G.ff==1?2:G.ff==2?4:1;$('ff').textContent=(G.ff==1?'':G.ff+'×')||'1×';G.note='গতি '+G.ff+'×';ui()};$('cam').onclick=()=>{G.cam=(G.cam+1)%8;G.ch=G.h;G.note=CAMS[G.cam];const c=G.cam;setTimeout(()=>{if(G&&G.cam==c&&G.note==CAMS[c])G.note=''},1500);ui()};$('lt').onclick=()=>{G.lt^=1;ui()};
$('pa').onclick=()=>{G.pause=1;ask('বিরতি। OK = চালিয়ে যান, Cancel = ঘাটে ফিরুন').then(y=>{if(y)G.pause=0;else end(0)})};
function startTrip(){if(P.fuel<30||P.hp<20)return say('আগে মেরামত ও তেল ভরুন');
const len=8+rlen(dest)/25,o=[];for(let z=1;z<len-.5;z+=.45+R()*.4)o.push({z,x:R()*1.6-.8,t:R()<.65?1:0,v:R()<.5?.004:-.004});
G={s:0,x:W3[origin][0],z:W3[origin][1],h:0,r:0,v:0,g:3,len,o,ap:0,ff:1,cam:0,lt:night,lyaw:0,pause:0,left:0,t:0,hit:0,wp:1};G.intro=performance.now();show('game');ui()}
$('go').onclick=startTrip;
function end(ok){let m='যাত্রা বাতিল';if(ok){const pay=fare(dest)*(.5+P.hp/200);P.cash+=pay;P.earn+=pay;P.trips++;P.best=[...(P.best||[]),[`${placeName(origin)} → ${D[dest][0]}`,pay]].sort((a,b)=>b[1]-a[1]).slice(0,10);m='ঘাটে ভিড়েছে! আয় '+tk(pay)}G=null;say(m);show('port');menu()}
const T=THREE,LL=p=>[(p[1]-90.41)*4350,(23.71-p[0])*4350];
const W3=[[23.71,90.41],[23.23,90.65],[22.70,90.37],[22.36,90.33],[22.69,90.65],[22.28,91.10],[21.82,90.12],[22.58,89.97],[22.16,90.12],[22.42,90.55],[22.20,90.95],[22.49,91.45],[21.45,91.97]].map(LL),
N=W3.concat([[23.55,90.60],[22.92,90.72],[21.85,91.65]].map(LL)),M13=[0,13,1],MB=[0,13,1,14,2],BH=[0,13,1,14,4],
ROUTE=[M13,MB,[...MB,3],BH,[...BH,10,5],[...MB,3,6],[...MB,7],[...MB,3,8],[...BH,9],[...BH,10],[...BH,10,5,11],[...BH,10,5,11,15,12]];
function routeFor(from,to){if(from===to)return[from];const adj=Array.from({length:N.length},()=>[]);for(const r of ROUTE)for(let i=1;i<r.length;i++){const a=r[i-1],b=r[i];if(!adj[a].includes(b))adj[a].push(b);if(!adj[b].includes(a))adj[b].push(a)}const q=[[from]],seen=new Set([from]);while(q.length){const p=q.shift(),n=p[p.length-1];for(const v of adj[n]){if(seen.has(v))continue;const np=p.concat(v);if(v===to)return np;seen.add(v);q.push(np)}}return[]}
const placeName=n=>n===0?'ঢাকা':(D[n-1]?.[0]||'নির্বাচিত ঘাট');

const ren=new T.WebGLRenderer({canvas:$('c'),antialias:!matchMedia('(pointer:coarse)').matches||+localStorage.lkq>=2,powerPreference:'high-performance',stencil:false,depth:true});ren.setPixelRatio(Math.min(devicePixelRatio,1.5));
let sc,cam,me,water,ripple,people=[],wake=[],traffic=[],isles=[],rain,big=0;
const mats={},M=c=>mats[c]||(mats[c]=new T.MeshPhongMaterial({color:c}));
const add=(p,g,m,x,y,z)=>{const o=new T.Mesh(g,m.isMaterial?m:M(m));o.position.set(x,y,z);p.add(o);return o};
const box=(p,w,h,d,c,x,y,z)=>add(p,new T.BoxGeometry(w,h,d),c,x,y,z);
const cyl=(p,r,h,c,x,y,z)=>add(p,new T.CylinderGeometry(r,r,h,10),c,x,y,z);
function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return new T.CanvasTexture(c)}
let WIN=[];
const winTex=(wall,rep,lit)=>{const mk=l=>{const k=[1,2,4,4][Q],t=tex(64*k,64*k,x=>{x.scale(k,k);x.fillStyle=wall;x.fillRect(0,0,64,64);x.fillStyle=l?'#ffd87a':'#1d3c52';x.fillRect(10,14,19,34);x.fillRect(36,14,19,34);x.fillStyle='#0004';x.fillRect(0,58,64,6)});t.wrapS=T.RepeatWrapping;t.repeat.x=rep;return t};
 const d=mk(0),n=mk(1),m=new T.MeshPhongMaterial({map:d});m.userData={d,n};WIN.push(m);return m};
let TXT={};function sign(p,text,w,x,y,z,ry,bg,fg){const k=text+bg+fg,m=TXT[k]||(TXT[k]=new T.MeshBasicMaterial({map:tex(512,96,q=>{q.fillStyle=bg;q.fillRect(0,0,512,96);q.fillStyle=fg||'#fff';q.font='700 56px sans-serif';q.textAlign='center';q.fillText(text,256,68,500)})}));add(p,new T.PlaneGeometry(w,w*.19),m,x,y,z).rotation.y=ry}
const BALL=new T.SphereGeometry(1,8,6),CAP=new T.SphereGeometry(1,8,4,0,7,0,1.5),LEG=new T.CylinderGeometry(.11,.11,.6,5);
function ball(p,c,x,y,z,sx,sy,sz){const o=add(p,BALL,c,x,y,z);o.scale.set(sx,sy,sz);return o}
function person(p,x,y,z){const g=new T.Group(),c=[0xc93c4a,0x3567c9,0xf4b62c,0x1fa79a,0xf4f4f0,0x7b3fa0][R()*6|0];
 for(const q of[-.16,.16]){add(g,LEG,0x2b2f45,q,.3,0);ball(g,c,q*2.7,.98,0,.11,.4,.11)}
 ball(g,c,0,1,0,.38,.55,.3);ball(g,0xb07a55,0,1.76,0,.27,.29,.27);add(g,CAP,0x1b1210,0,1.8,-.03).scale.set(.29,.3,.29);
 g.position.set(x,y,z);p.add(g);return g}
const arch=(col,rep)=>{const key=col+'|'+rep;if(TXT[key])return TXT[key];const mk=lit=>{const t=tex(64,96,x=>{x.fillStyle='#eef0ec';x.fillRect(0,0,64,96);x.fillStyle=lit?['#ffd27a','#ffd27a','#c99bff','#9fd4ff'][R()*4|0]:'#26333d';x.beginPath();x.moveTo(14,84);x.lineTo(14,36);x.arc(32,36,18,3.1416,0);x.lineTo(50,84);x.fill();x.fillStyle='#eef0ec';x.fillRect(12,62,40,4);for(let i=20;i<48;i+=9)x.fillRect(i,62,2,22);x.fillStyle=col;x.fillRect(0,90,64,6)});t.wrapS=T.RepeatWrapping;t.repeat.x=rep;return t};
 const d=mk(0),n=mk(1),m=new T.MeshPhongMaterial({map:d});m.userData={d,n};WIN.push(m);return TXT[key]=m};
function crowd(p,x0,x1,y,z0,z1,n){n=n*DEN[Q]|0;const col=[0xc93c4a,0x3567c9,0xf4b62c,0x1fa79a,0xf4f4f0,0x7b3fa0,0x222831,0xe8641e],C1=new T.Color(),
 b=new T.InstancedMesh(new T.CylinderGeometry(.2,.34,1.3,6),new T.MeshPhongMaterial(),n),h=new T.InstancedMesh(new T.SphereGeometry(.26,6,5),M(0x8a5a3c),n);
 for(let i=0;i<n;i++){const x=x0+R()*(x1-x0),z=z0+R()*(z1-z0),k=.8+R()*.3;O.rotation.set(0,0,0);O.scale.set(k,k,k);O.position.set(x,y+.65*k,z);O.updateMatrix();b.setMatrixAt(i,O.matrix);b.setColorAt(i,C1.set(col[i%8]));O.position.y=y+1.55*k;O.updateMatrix();h.setMatrixAt(i,O.matrix)}
 b.frustumCulled=h.frustumCulled=false;p.add(b,h)}
// name, company, route, hull colour, stripe colour, funnels (colours are game designs, not real liveries)
const FLEET=[['সুন্দরবন ১৬','সুন্দরবন নেভিগেশন','বরিশাল',0xf4f4f0,0x1d4fa3,2],['পারাবত ১৮','পারাবত লঞ্চ কোম্পানি','বরিশাল',0xc93c4a,0xf4f4f0,1],['সুরভী ৯','সুরভী শিপিং লাইন্স','বরিশাল',0x1fa79a,0xf4b62c,2],['কীর্তনখোলা ১০','সালমা শিপিং কর্পোরেশন','বরিশাল',0x1d4fa3,0xc93c4a,1],['মানামী','সালাম শিপিং লাইন্স','বরিশাল',0xf4f4f0,0xc93c4a,3],['কুয়াকাটা ২','ডলফিন ওয়াটার ট্রান্সপোর্ট','বরিশাল',0x2a8fd0,0xf4f4f0,2],['অ্যাডভেঞ্চার ৯','নিজাম শিপিং লাইন্স','বরিশাল',0xe8743b,0x14315c,1],['গ্রিন লাইন ২ ও ৩','গ্রিন লাইন ওয়াটার ওয়েজ','দিবা সার্ভিস',0x2f9e54,0xf4f4f0,0],['সুন্দরবন ১০','সুন্দরবন নেভিগেশন','বরিশাল',0xf4f4f0,0x2f9e54,2],['পারাবত ১২','পারাবত লঞ্চ কোম্পানি','বরিশাল',0x8f2226,0xf4b62c,1],['কর্ণফুলী ১৩','কর্ণফুলী শিপিং','ভোলা',0x3567c9,0xf4b62c,2],['ভোলা','এমভি ভোলা শিপিং','ভোলা',0x14315c,0x38e1c6,1],['তাসরিফ ৪','ফেয়ারী শিপিং লাইন্স','ভোলা',0xf4b62c,0xc93c4a,2],['গ্লোরী অব শ্রীনগর ৭','শ্রীনগর শিপিং','ভোলা',0x6b3fa0,0xf4f4f0,3],['সোনারতরী ১','মদিনা নদীবন্দর','চাঁদপুর',0xd9a21b,0x14315c,1],['ময়ূর ৭','ময়ূর শিপিং','চাঁদপুর',0x0f7c8c,0xe8743b,2],['ইমাম হাসান ৫','ইমাম হাসান শিপিং','চাঁদপুর',0xf4f4f0,0x0f7c8c,1],['এ আর খান ১','পটুয়াখালী রুট','পটুয়াখালী',0xb3122a,0x14315c,2],['কুয়াকাটা ১','পটুয়াখালী রুট','পটুয়াখালী',0x1c6e4a,0xf4b62c,1],['রাজহংস ৮','বরগুনা রুট','বরগুনা',0xeef3f8,0xe8743b,3]];
const npcShips=[];let berth=0;
// from the reference sheet: hull, lower line, name colour, bow swoosh (0 = none), size
const B=0x1457b8,GR=0x15803d,RD=0xc1121f,NV=0x17233f;
const LOOK=[[B,RD,'#12338c',0,1.2],[GR,RD,'#0f6b2c',0,1.1],[NV,RD,'#c1121f',0,.98],[B,RD,'#12338c',0,1.18],[B,RD,'#c1121f',RD,1.25],[B,NV,'#12338c',0,1.08],[B,NV,'#0f6b2c',0,1.14],[GR,RD,'#0f6b2c',0,1.04],[B,RD,'#12338c',RD,1.22],[GR,RD,'#0f6b2c',RD,1.06],[B,RD,'#12338c',B,1],[B,NV,'#12338c',0,.92],[B,NV,'#12338c',0x2a9df4,.98],[B,RD,'#12338c',RD,1.12],[0x3c4238,0xd9a21b,'#c1121f',0,.86],[B,NV,'#12338c',0x2a9df4,.96],[NV,RD,'#12338c',0,.9],[B,NV,'#12338c',0,.94],[B,NV,'#12338c',0x2a9df4,.88],[0x8f1522,NV,'#c1121f',0,.9]];
function launch(col,i,name){const f=FLEET[i],k=LOOK[i],g=launch0(col==null||col===cols[0]?k[0]:col,i,name),len=44+i*.8,wd=8+i*.12,b=wd/2;
 for(const e of[-1,1]){if(k[3])for(let n=0;n<6;n++)box(g,.1,.25+Math.sin(n/5*Math.PI*.8)*1.5,1,k[3],e*(b+.08),2.5+Math.sin(n/5*Math.PI*.8)*.7,len*.08+n);
  sign(g,f[1]+' • '+f[2],11,e*(b+.2),3.9,-4,e*1.57,'#f4f4f0',k[2])}
 const rc=[0x2f8f5a,0x2a7fd0,0xe8743b,0xf4f4f0,0xb5463a,0x7fc4e8,0x6fae4a][i%7];g.traverse(o=>{if(o.isMesh&&(o.geometry.parameters||{}).height==.25)o.material=M(rc)});
 g.scale.setScalar(.88+i*.022);return g}
function launch0(col,i,name){const g=new T.Group();g.userData.launch=1;const len=44+i*.8,wd=8+i*.12,a=len/2,b=wd/2,d=2;
 const s=new T.Shape();s.moveTo(-b*.75,-a);s.quadraticCurveTo(-b,-a,-b,-a+3);s.lineTo(-b,a*.4);s.quadraticCurveTo(-b*.95,a*.85,0,a+5);s.quadraticCurveTo(b*.95,a*.85,b,a*.4);s.lineTo(b,-a+3);s.quadraticCurveTo(b,-a,b*.75,-a);
 const e=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false,curveSegments:20});e.rotateX(Math.PI/2);
 const slab=(c,y,t,w,l)=>add(g,e,c,0,y,0).scale.set(w,t,l);
 slab(col,2.6,2,1,1);slab(LOOK[i][1],.7,.8,.98,.99);slab(0xf4f4f0,2.9,.3,1.03,1.01);
 for(let k=0;k<d;k++){const y=2.9+k*2.4,l=len*(.8-k*.04),z=-2,side=arch(col,l/2|0),W=M(0xeef0ec),front=z+l/2;
  add(g,new T.BoxGeometry(wd*.86,2.15,l),[side,side,W,W,W,side],0,y+1.07,z);
  box(g,wd,.25,l,0xf4f4f0,0,y+2.27,z);add(g,new T.CylinderGeometry(b,b,.25,28),0xf4f4f0,0,y+2.27,front);
  add(g,new T.TorusGeometry(b-.1,.07,6,28,Math.PI),0xffffff,0,y+1,front).rotation.x=1.5708;
  for(let q=0;q<=12;q++){const t=q/12*Math.PI;cyl(g,.07,1,0xffffff,Math.cos(t)*(b-.1),y+.5,front+Math.sin(t)*(b-.1))}
  for(const x of[-b+.1,b-.1]){cyl(g,.15,2.2,0xf4f4f0,x,y+1.1,front);box(g,.1,.1,l,0xffffff,x,y+1,z);for(let q=-l/2;q<=l/2;q+=2)box(g,.08,1,.08,0xffffff,x,y+.5,z+q)}
  for(let n=0;n<5;n++)person(g,(R()-.5)*wd*.7,y,front+R()*2).scale.setScalar(.75)}
 const top=2.9+d*2.4,roof=len*(.8-(d-1)*.04);
 box(g,wd*.6,2,6,0xf4f4f0,0,top+1,roof/2-7);box(g,wd*.62,.8,6.1,0x26333d,0,top+1.3,roof/2-7);box(g,wd*.75,.25,7.5,0xf4f4f0,0,top+2.1,roof/2-7);
 crowd(g,-wd*.42,wd*.42,top,-roof/2,roof/2-11,80);
 for(const x of[-b*.6,b*.6]){ball(g,0xe8641e,x,top+.6,-len*.2,.7,.55,2.2);cyl(g,.12,5,0x222222,x*.5,top+4,roof/2-8);box(g,2,.12,.12,0x222222,x*.5,top+6,roof/2-8)}
 cyl(g,1,3,0xf4f4f0,0,top+1.5,-len*.28);cyl(g,1.05,.8,LOOK[i][1],0,top+2.4,-len*.28);cyl(g,.1,6,0xdddddd,0,top+3,roof/2);box(g,2.4,1.4,.08,0x0a7a47,1.3,top+5.2,roof/2);ball(g,0xfff3b0,0,3.6,a+3,.5,.5,.5);
 sign(g,name,wd*.95,0,top-.1,roof/2-2+b+.15,0,'#f4f4f0',LOOK[i][2]);sign(g,'ঢাকা - '+D[dest][0]+' - ঢাকা',wd*.9,0,3.5,len*.4-2+b+.15,0,'#f4f4f0','#14315c');
 sign(g,'লঞ্চ কিং',wd*.9,0,1.6,-a-.15,Math.PI,'#f4f4f0','#a3262c');
 for(const x of[-1,1])sign(g,name,len*.4,x*(b+.15),2.3,-len*.08,x*1.57,'#f4f4f0',LOOK[i][2]);
 boatDetail(g,b,a,top);sc.add(g);return g}
let MATS;
function moored(g,px,pz,k,name){const col=[0xb5463a,0x2f8f6a,0x2d7fa8,0xb5463a,0x8a9296][k%5],len=30+k%3*4;box(g,len,2,9,[0x14315c,0x8f2226,0x1f6e6a][k%3],px,1.4,pz);
 for(let f=0;f<3;f++){box(g,len-3-f,1.9,8,MATS[0],px,3.4+f*2.3,pz);box(g,len-2-f,.25,9,0xf4f4f0,px,4.45+f*2.3,pz)}box(g,len-6,.3,7.5,col,px,9.4,pz);box(g,5,1.6,5,0xf4f4f0,px-len/3,10.2,pz);
 sign(g,name,12,px+len/2+.2,4.4,pz,1.57,'#f4f4f0','#14315c');crowd(g,px-len/2,px+len/2,9.55,pz-3.4,pz+3.4,45);isles.push([g.position.x+px-8,g.position.z+pz,6],[g.position.x+px+9,g.position.z+pz,6])}
function terminal(g,i){MATS=[winTex('#eef0ec',14)];const roof=[0x2f8f5a,0x2563a8,0x8d9296,0x2f8f5a][i%4],big=i==0;
 for(let a=big?-190:-20;a<=(big?20:20);a+=20){box(g,8,.25,16,roof,1,6.6,a);cyl(g,.5,6,0xf4b62c,4,3,a-7);box(g,16,.5,2.5,0x2563a8,-9,2.6,a);box(g,16,.2,3,roof,-9,5.4,a)}
 if(big){for(let z=-200;z<=20;z+=10){box(g,9,.4,9.6,0x1f9d78,1,7.2,z);cyl(g,.25,4,0xdddddd,-2.5,5,z);cyl(g,.25,4,0xdddddd,4.5,5,z)}
  for(let z=-190;z<=10;z+=28){box(g,26,.5,3,0x9aa0a2,-16,3.4,z);box(g,26,.3,3.4,0xd5d8d8,-16,6,z);for(let x=-27;x<=-5;x+=5.5)box(g,.3,2.6,.3,0x77797a,x,4.7,z-1.5)}
  for(let k=0;k<140;k++){const c=k%7;box(g,1+R()*3,.25,1+R()*3,c%2?0x3f7d2c:0x568f36,76+c*2+R()*5,.2,-200+(k/7|0)*11+R()*6)}
  box(g,8,2.2,170,0x2a5f7a,1,.9,-108);box(g,54,3,140,0x8f8a7c,-25,0,-130);
    crowd(g,-2,4.5,2.2,-190,-20,420);crowd(g,-18,0,3.35,-171,-169,40);
  box(g,420,2,12,0x8d9296,110,18,-330);for(let x=-80;x<=300;x+=48)box(g,5,18,8,0xa9aeb0,x,8,-330);for(let x=-100;x<=320;x+=7)box(g,.4,2,.4,0xdddddd,x,20,-324);
  const ms=['#d8c3a0','#b5654d','#5aa58f','#e6e0d0','#c0453c'].map(c=>winTex(c,4));
  for(let k=0;k<44;k++){const h=8+R()*24,row=k%2;box(g,10,h,10,ms[k%5],-42-row*13-R()*4,1.5+h/2,-200+(k>>1)*12)}}
 for(let k=0;k<(big?28:6);k++){const bx=48+R()*90,bz=(big?-210:-90)+R()*(big?150:50),b=new T.Group();b.position.set(bx,.5,bz);b.rotation.y=R()*6;g.add(b);box(b,1.8,.7,6,0x3a2a1e,0,0,0);for(const e of[-3.6,3.6])add(b,new T.ConeGeometry(.9,2,4),0x3a2a1e,0,.2,e).rotation.x=e>0?1.57:-1.57;person(b,0,.2,1.5);isles.push([g.position.x+bx,g.position.z+bz,2])}}
function dress(g,i){const flag=[0xe8343f,0xffd21f,0x1f8a4e,0x2d6cdf,0xffffff];
 for(let a=-22;a<=22;a+=2)add(g,new T.ConeGeometry(.5,1,3),flag[(a+22)/2%5],4,6.1-Math.cos(a*.5)*.25,a).rotation.x=3.1416;
 if(i==0){for(let z=-170;z<=-20;z+=50){box(g,20,.6,4,0x8a9296,-9,3,z);box(g,20,.3,4.6,0x2a4f9a,-9,7,z);for(let x=-18;x<=0;x+=4.5){for(const q of[-2,2])cyl(g,.15,4,0xdddddd,x,5,z+q);add(g,new T.ConeGeometry(1.5,2,3),x%9?0x1d6fd6:0xbfe03a,x,4.2,z+2.2).rotation.x=3.1416}}
   for(let z=-185;z<=15;z+=13){cyl(g,.7,6,0xf4b62c,5.5,3,z);cyl(g,.72,1.4,0x222222,5.5,5.4,z)}
   box(g,6,16,46,0xd9c9a3,-34,9,-22);for(let y=4;y<16;y+=4)box(g,.3,2,42,0x2b4050,-30.9,y,-22);sign(g,'সদরঘাট লঞ্চ টার্মিনাল, ঢাকা',40,-30.6,19.5,-22,1.57,'#b5121f')}
 else if(i==7||i==13){box(g,34,1,130,0xd9c28e,-10,1.2,0);for(let k=0;k<14;k++){const z=-60+k*9;add(g,new T.ConeGeometry(2.4,1.2,8),flag[k%5],-3,5,z);cyl(g,.1,3,0xdddddd,-3,3.4,z)}}
 else if(i==5||i==11||i==12){for(let z=-55;z<=55;z+=4){cyl(g,.35,4,0x5a3a22,6,1,z);box(g,4,.25,3.6,0x8b6b45,4,2.9,z)}}
 else if(i==1||i==2){box(g,16,8,40,0xe6e0d0,-26,5.5,30);add(g,new T.CylinderGeometry(11,11,42,3),i==1?0xa8452f:0x2a4f9a,-26,11,30).rotation.x=-1.5708;
   for(let k=0;k<16;k++){box(g,3,2,2.6,flag[k%5],-9,2.6,-56+k*4);person(g,-6,1.7,-56+k*4)}}}
function ghat(n,x,z,i){const g=new T.Group();g.userData.ghat=1;g.position.set(x,0,z);sc.add(g);
 box(g,52,3,124,0x6d8a45,-24,0,0);box(g,14,3.4,90,0xb8ab90,-5,0,0);
 box(g,8,2.2,46,0x8b2f28,1,.9,0);box(g,8.2,.3,46,0x8d9296,1,2.1,0);
 for(let a=-20;a<=20;a+=8){add(g,new T.TorusGeometry(.9,.35,6,10),0x141414,5.3,1,a).rotation.y=1.57;cyl(g,.18,4,0xdddddd,-2,4.2,a);cyl(g,.35,.8,0xf4b62c,4,2.6,a+3)}
 terminal(g,i);dress(g,i);bazaarGhat(g,i);
 sign(g,n+' লঞ্চ ঘাট',24,3.6,8.2,0,1.57,'#0b2947');
 if(i<2){box(g,3,5,96,0xe8e4d8,-9,4,0);box(g,5,.5,100,0x1d6fb8,-8,7,0);
  sign(g,i?'চাঁদপুর লঞ্চ ঘাট':'ঢাকা সদরঘাট',26,-6,14,0,1.57,'#1646a0');
  sign(g,i?'চাঁদপুর পৌরসভা':'ঢাকা নদী বন্দর',15,-6,17.8,0,1.57,'#f4f4f0','#10306a');
  sign(g,i?'যাত্রী টার্মিনাল':'বাংলাদেশ অভ্যন্তরীণ নৌ-পরিবহন',17,-6,11,-28,1.57,'#147a45');
  sign(g,i?'চাঁদপুর নদী বন্দর':'যাত্রীবাহী লঞ্চ টার্মিনাল',17,-6,11,28,1.57,'#b81f2d')}
 for(let k=0;k<11;k++){const h=5+R()*(i?9:22),a=-52+k*10.4,c=['#d8c3a0','#b5654d','#9bb3b8','#e6e0d0','#c9a24a'][k%5],m=TXT['b'+c]||(TXT['b'+c]=winTex(c,3));m.userData.d.wrapT=T.RepeatWrapping;const bx=new T.BoxGeometry(8,h,8),uv=bx.attributes.uv;for(let j=0;j<uv.count;j++)uv.setY(j,uv.getY(j)*(h/3|0));add(g,bx,[m,m,M(0x777770),M(c),m,m],-24-R()*14,1.5+h/2,a)}
 for(let k=0;k<34;k++)plant(x-10-R()*8,1.5,z-60+R()*120,i==6);for(let k=0;k<5;k++)village(x-44-R()*6,1.5,z-50+k*24);
 for(let k=0;k<30;k++)person(g,-8+R()*11,2.2,-22+R()*44);
 for(const a of[-26,-13,13,26]){const k=[2,14,8,19,5,16,11,17][berth%8],p=launch(null,k,L[k].n),h=[1,1.18,.9,1.08][berth++%4];p.position.set(x+26,0,z+a);p.rotation.y=-Math.PI/2;p.scale.multiplyScalar(.62);p.scale.y*=h;p.userData.at=[x+26,z+a];bake(p);npcShips.push(p);isles.push([x+26,z+a,5])}
 for(let k=0;k<4;k++){const b=box(g,2,.9,7,0x5a3a22,9+R()*4,.4,(k<2?-1:1)*(58+k*5));person(b,0,.3,0)}
 bake(g)}
const WAVE=`uniform float t,amp,spd;uniform vec4 boat;
float wave(vec2 p){return amp*(.5*sin(dot(p,vec2(.11,.05))+t*1.4)+.35*sin(dot(p,vec2(-.04,.15))+t*1.9)+.18*sin(dot(p,vec2(.27,.21))+t*2.7));}
vec2 wk(vec2 p){vec2 r=p-boat.xy;float b=17.-dot(r,boat.zw),q=dot(r,vec2(boat.w,-boat.z));if(b<0.)return vec2(0.);
 float a=abs(q)-(4.+b*.36),w=exp(-a*a/9.)*exp(-b/80.)*spd,s=max(b-30.,0.),c=b>30.?exp(-q*q/(18.+s*1.5))*exp(-s/65.)*spd:0.;
 return vec2(w*1.3*sin(b*.55-t*7.)+c*.35*sin(b*.9-t*9.),c+w*.7);}`;
const water_mat=()=>new T.ShaderMaterial({uniforms:{t:{value:0},amp:{value:.7},spd:{value:0},boat:{value:new T.Vector4()},night:{value:0},sl:{value:0},spa:{value:0},spk:{value:0},hdr:{value:null},hk:{value:0},rn:{value:0},sky:{value:new T.Color()},top:{value:new T.Color()},mud:{value:new T.Color(0x6b5830)},sdir:{value:new T.Vector3(-.5,.65,.57)},trail:{value:Array.from({length:20},()=>new T.Vector2())},refl:{value:null},rk:{value:0},res:{value:new T.Vector2(1,1)},sun:{value:new T.Color()},fn:{value:200},ff:{value:750}},
vertexShader:WAVE+`varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);p.y+=wave(p.xz)+wk(p.xz).x;w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
fragmentShader:WAVE+`uniform float night,sl,rn,fn,ff,spa,spk,hk;uniform sampler2D hdr;uniform vec3 sky,sun,top,mud,sdir;uniform vec2 trail[20],res;uniform sampler2D refl;uniform float rk;varying vec3 w;
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
float H(vec2 p,float d){float k=exp(-d/220.);return wave(p)+wk(p).x+k*(.38*ns(p*.35+vec2(t*.6,t*.35))+.16*ns(p*.9-vec2(t*.9,-t*.5)));}
void main(){vec2 p=w.xz;float d=distance(cameraPosition,w),h=H(p,d);vec3 n=normalize(vec3(h-H(p+vec2(.5,0),d),.5,h-H(p+vec2(0,.5),d))),v=normalize(cameraPosition-w);
 float near_=1.-smoothstep(40.,230.,d);if(near_>0.)n=normalize(n+vec3(ns(p*1.9+vec2(t*1.4,t))-.5,0.,ns(p*1.7-vec2(t,t*1.2)+17.)-.5)*.16*near_);
 float fr=.04+.96*pow(1.-max(dot(n,v),0.),4.);vec3 deep=mud*(.86+.28*ns(p*.017+vec2(t*.012,0.))),rd=reflect(-v,n),sk=mix(sky,top,sqrt(clamp(rd.y,0.,1.))),c=mix(deep*(.85+.5*max(dot(n,sdir),0.)*(1.-night)),sk,clamp(fr,0.,.75));
 if(rk>0.){vec2 uv=gl_FragCoord.xy/res;uv.y=1.-uv.y;vec3 rc=texture2D(refl,uv+n.xz*.06).rgb;c=mix(c,rc,clamp(.16+fr+night*.25,0.,.8)*rk);}
 float sp_=max(dot(reflect(-sdir,n),v),0.);c+=sun*(.65*pow(sp_,160.)+.09*pow(sp_,18.))*(1.-rn*.8)*(1.-night);
 float fo=clamp(wk(p).y,0.,1.)*smoothstep(.3,.75,ns(p*.8+t)*.6+ns(p*2.3-t)*.4)+smoothstep(.75,1.,wave(p)/amp)*ns(p*1.5+t*2.)*.35;
 c=mix(c,mix(vec3(.9,.94,.93),vec3(.3,.37,.45),night),clamp(fo,0.,.9));
 vec2 g=floor(p/3.),q=fract(p/3.)-.5;float a=fract(t*1.5+hs(g)),rr=length(q-(vec2(hs(g+3.),hs(g+7.))-.5)*.4);c+=rn*(1.-a)*.25*(1.-smoothstep(0.,.05,abs(rr-a*.35)))*exp(-d/160.);
 c+=night*mix(vec3(1.,.72,.3),vec3(.9,.2,.85),step(.55,ns(p*.13)))*.65*exp(-dot(p-boat.xy,p-boat.xy)/900.)*smoothstep(.45,.85,ns(p*vec2(.5,1.4)+t*2.));
 c+=night*(1.-rn)*vec3(.5,.62,.9)*.55*pow(max(dot(reflect(-normalize(vec3(-.5,.31,.82)),n),v),0.),45.);
 vec2 sp=p-boat.xy-boat.zw*48.;c+=sl*vec3(1.,.9,.65)*.3*exp(-dot(sp,sp)/420.)*(.7+.6*ns(p*.8+t));
 vec2 bp=p-boat.xy,lc=vec2(dot(bp,vec2(boat.w,-boat.z))-3.,dot(bp,boat.zw));c*=1.-.35*(1.-smoothstep(.6,1.3,length(lc/vec2(8.,24.))))*(1.-rn);
 float tf=0.;if(dot(bp,bp)<160000.)for(int i=0;i<19;i++){vec2 a=trail[i],e=trail[i+1]-a,pa=p-a;float h2=clamp(dot(pa,e)/max(dot(e,e),.01),0.,1.),dd2=length(pa-e*h2),age=(float(i)+h2)/19.,side=dd2-(5.+age*15.);
  tf=max(tf,max(exp(-side*side/(2.5+age*9.)),exp(-dd2*dd2/22.)*(1.-age))*(1.-age));}
 c=mix(c,mix(vec3(.83,.84,.79),vec3(.32,.38,.46),night),clamp(tf*spd*smoothstep(.34,.76,ns(p*.9+t*.7)*.55+ns(p*2.7-t)*.45)*1.2,0.,.78));
 if(hk>0.){vec3 hd=reflect(-v,n);c=mix(c,texture2D(hdr,vec2(atan(hd.z,hd.x)*.15915+.5,asin(clamp(hd.y,0.,1.))*.3183+.5)).rgb,clamp(fr,0.,.6)*hk);}
 vec2 sd=w.xz-boat.xy;float sr=max(length(sd),1.),sb=pow(abs(dot(sd/sr,vec2(sin(spa),cos(spa)))),80.);c+=vec3(.55,.52,.4)*sb*exp(-sr/75.)*smoothstep(8.,25.,sr)*spk*(.6+.8*ns(w.xz*.8+t*2.));
 gl_FragColor=vec4(mix(c,sky,smoothstep(fn,ff,d)),1.);}`});
let hemi,sunL,lamp,rainL,stars;
const waveH=(x,z,t,a)=>a*(.5*Math.sin(x*.11+z*.05+t*1.4)+.35*Math.sin(-x*.04+z*.15+t*1.9)+.18*Math.sin(x*.27+z*.21+t*2.7));
function setSky(){G.vt2=G.vn>=2;const t=G.vn,w=G.vw,n=t==1,dull=w==1||w==3||w==4||w==5;
 const sky=n?(dull?'#141b28':'#0a1430'):w==4?'#59646e':dull||w==2?'#95a2aa':t==3?'#f3c3b4':t==2?'#f2a164':'#a9d4ee',top=n?'#02040f':w==4?'#262d38':dull||w==2?'#66747e':t==3?'#6d8fd0':t==2?'#4b4a86':'#3f8fd8';
 if(sc.background&&sc.background.dispose)sc.background.dispose();sc.background=tex(4,256,x=>{const q=x.createLinearGradient(0,0,0,256);q.addColorStop(0,top);q.addColorStop(.55,sky);x.fillStyle=q;x.fillRect(0,0,4,256)});
 const near=w==2?40:220,far=w==2?220:w==4?450:760;sc.fog=new T.Fog(new T.Color(sky),near,far);
 hemi.intensity=n?.3:dull?.55:t>=2?.6:.75;sunL.intensity=n?.18:dull?.3:.9;sunL.color.set(n?0x8fa8ff:t>=2?0xff9a55:0xffdfa8);
 const u=water.material.uniforms;u.night.value=n?1:0;u.rn.value=w==1||w==4||w==5?1:0;u.amp.value=w==4?1.6:w==5?1.25:w==1?1:.7;u.sky.value.set(sky);u.sun.value.set(n?0x8aa8e0:dull?0x777777:t>=2?0xffa045:0xffd98a);u.fn.value=near;u.ff.value=far;
 for(const m of WIN){const x=m.userData[n?'n':'d'];x.wrapS=x.wrapT=T.RepeatWrapping;x.repeat.copy(m.userData.d.repeat);m.map=x;m.emissive.set(n?0x666644:0);m.needsUpdate=true}
 skyApply(sky,top);
 for(const c of clouds){c.m.material.color.set(n?0x2a3348:w==4?0x454d57:dull?0x9aa4aa:t>=2?0xffc0a0:0xffffff);c.m.material.opacity=dull?.95:n?.5:.75}
 rainL.visible=w==1||w==4||w==5;rainL.material.opacity=w==5?.9:.4;stars.visible=n&&!dull&&w!=2;moon.visible=stars.visible;
 $('wn').textContent=['দিন','রাত','সূর্যাস্ত','সূর্যোদয়'][t];$('wr').textContent=['পরিষ্কার','বৃষ্টি','কুয়াশা','মেঘলা','ঝড়','ভারী বৃষ্টি'][w];$('wq').textContent=['লো','মিডিয়াম','হাই','আল্ট্রা'][Q]}
const bar=document.createElement('div');bar.style.cssText='position:absolute;left:calc(min(38vh,38vw) + 16px);bottom:64px;display:flex;gap:6px';bar.innerHTML='<button id="wn"></button><button id="wr"></button><button id="wq"></button>';$('game').append(bar);
$('wn').onclick=()=>{G.vn=[2,3,1,0][G.vn];setSky()};$('wr').onclick=()=>{G.vw=[3,5,0,1,2,4][G.vw];setSky()};
$('wq').onclick=()=>{Q=(Q+1)%4;try{localStorage.lkq=Q}catch(e){}const w=G.vw,n=G.vn;build();G.vw=w;G.vn=n;setSky()};
const pts=new Map();let pin=0,orb=0,orbV=0;$('c').addEventListener('dblclick',()=>{orb=0;orbV=0;zm=1});$('c').addEventListener('pointerdown',e=>pts.set(e.pointerId,e));
$('c').addEventListener('pointermove',e=>{const o=pts.get(e.pointerId);if(!o)return;pts.set(e.pointerId,e);if(pts.size==1){orb+=(e.clientX-o.clientX)*.007*(S.cameraSensitivity||1);orbV=cl(orbV+(e.clientY-o.clientY)*.004*(S.cameraSensitivity||1),-.65,.65)}if(pts.size==2){const[a,b]=[...pts.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(pin)zm=cl(zm*pin/d,.5,2.2);pin=d}});
for(const t of['pointerup','pointercancel'])addEventListener(t,e=>{pts.delete(e.pointerId);pin=0});
$('c').addEventListener('wheel',e=>zm=cl(zm+e.deltaY*.001,.5,2.2),{passive:true});$('c').style.touchAction='none';
let Q=1,zm=1,clouds=[],puffs=[],moon,bolt=0,bank={},huts;try{Q=+(localStorage.lkq??1)}catch(e){} const MOBILE=matchMedia('(pointer:coarse)').matches;Q=Math.max(0,Math.min(3,Q|0));
const DEN=[.18,.28,.48,.72],SEG=[40,56,80,112],PR=matchMedia('(pointer:coarse)').matches?[.65,.8,.95,1.15]:[.72,.9,1.15,1.4],V=new T.Vector3(),O=new T.Object3D();
const GEO={t:new T.CylinderGeometry(.7,1,1,6),b:new T.IcosahedronGeometry(1,1),f:new T.ConeGeometry(1,1,4),s:new T.IcosahedronGeometry(1,0),c:new T.CircleGeometry(1,8).rotateX(-Math.PI/2),l:new T.PlaneGeometry(1,1,2,6)};
{const q=GEO.l.attributes.position;for(let i=0;i<q.count;i++){const v=q.getY(i)+.5,x=q.getX(i)*Math.sin(Math.min(1,v*.9+.08)*3.14);q.setXYZ(i,x,.22*v-.55*v*v-Math.abs(x)*.25,v)}GEO.l.computeVertexNormals()}
let chunks={},C;const FM={},leaf=c=>FM[c]||(FM[c]=new T.MeshPhongMaterial({color:c,side:T.DoubleSide}));
{ // কচুরিপানা: গোল চকচকে পাতার গোছা
 const P_=[];for(let k=0;k<7;k++){const a=k*.9+(k%2)*.2,up=k<4?.22:.6,r=k<4?.75:.42,at=(u,w)=>{const d=.12+r*(1+u),y=.05+d*up+(u*u+w*w)*.12,s=w*r*.8;return[Math.cos(a)*d-Math.sin(a)*s,y,Math.sin(a)*d+Math.cos(a)*s]};
  for(let i=0;i<9;i++){const p=i/9*6.283,q=(i+1)/9*6.283,A=at(0,0),B=at(Math.cos(p),Math.sin(p)),C_=at(Math.cos(q),Math.sin(q));P_.push(...A,...C_,...B,...A,...B,...C_)}}
 GEO.h=new T.BufferGeometry();GEO.h.setAttribute('position',new T.Float32BufferAttribute(P_,3));GEO.h.computeVertexNormals()}
function part(g,c,x,y,z,sx,sy,sz,ry=0,rz=0,lv='core'){O.position.set(x,y,z);O.rotation.set(g=='l'?rz:0,ry,g=='l'?0:rz,'YXZ');O.scale.set(sx,sy,sz);O.updateMatrix();const B=C[lv];const q=B[g]||(B[g]={g,m:[],k:[]});q.m.push(O.matrix.clone());q.k.push(c)}
function plant(x,y,z,sundar){const k=sundar?[9,10,11,11][R()*4|0]:(R()*9|0),h=.8+R()*.5,key=(x/350|0)+','+(z/350|0);C=chunks[key]||(chunks[key]={x:((x/350|0))*350,z:((z/350|0))*350,core:{},hi:{},lo:{}});
 const trunk=(H,r,c=0x5d422a,dx=0,dz=0,lean=0,lv)=>part('t',c,x+dx,y+H/2,z+dz,r,H,r,R()*6,lean,lv);
 const fronds=(H,n,l,w,c,lift)=>{for(let i=0;i<n;i++)part('l',c,x,y+H,z,w,l,l,i*6.283/n+R()*.4,lift-R()*.5,i%2?'hi':'core')};
 const crown=(H,rx,ry,c,n,sp)=>{for(let i=0;i<n;i++)part('b',c,x+(R()-.5)*sp,y+H+(R()-.5)*ry,z+(R()-.5)*sp,rx,ry,rx,R()*3,0,i<3?'core':'hi')};
 let H=6*h,top=0x2f6b2a;
 if(k==0){H=10*h;for(let i=0;i<5;i++)trunk(2.2*h,.34-i*.03,i%2?0x8a7355:0x766248,i*i*.07,0,-i*.05);x+=1.3;top=0x4f9a35;fronds(H,11,6*h,1.5*h,top,-.5)}
 else if(k==1){H=12*h;trunk(H,.17,0x9a9a80);part('t',0x6f9a3a,x,y+H,z,.3,1.6,.3);top=0x3f8a30;fronds(H+.8,7,2.8*h,.9,top,-.6)}
 else if(k==2){H=11*h;trunk(H,.5,0x2f251c);top=0x4a7a38;for(let i=0;i<18;i++){const q=i*2.4,t=(i%5)*.35-.6;part('f',i%2?top:0x5c8a40,x+Math.sin(q)*Math.cos(t)*1.5,y+H+Math.sin(t)*1.8,z+Math.cos(q)*Math.cos(t)*1.5,.9,2.4,.12,q,1.57-t,i<9?'core':'hi')}}
 else if(k==3){H=6*h;for(let i=0;i<6;i++)part('t',i%2?0x6b4f33:0x4d3a26,x,y+.5+i,z,.42,1,.42);top=0x7f9a55;fronds(H,14,3.4*h,.6,top,-.9);part('b',0xd98a1e,x,y+H-.7,z,.6,.5,.6)}
 else if(k==4){H=6*h;top=0x2a5a26;for(let i=0;i<7;i++)trunk(i?4.5*h:5*h,i?.12:.9,0x5a4a38,i?Math.sin(i)*3.2*h:0,i?Math.cos(i)*3.2*h:0);crown(H,3.4*h,1.9*h,top,8,6*h)}
 else if(k==5){H=7*h;top=0x6fa63c;trunk(4*h,.75,0x8a8378);for(const a of[-.8,0,.8])trunk(4.5*h,.25,0x8a8378,a*1.8,a,-a*.7);crown(H,2.6*h,1*h,top,7,8*h);part('b',0xb06a4a,x+2,y+H+1,z,1,.5,1,0,0,'hi')}
 else if(k==6){H=5.5*h;top=0x2c5e25;trunk(3*h,.55);crown(H,2.4*h,2.5*h,top,5,2.4*h);for(let i=0;i<6;i++)part('s',0xd9a62b,x+(R()-.5)*3.6,y+H-1.4*h-R(),z+(R()-.5)*3.6,.22,.34,.22,0,0,'hi')}
 else if(k==7){H=5*h;top=0x1f4f22;trunk(H,.4,0x6a5844);crown(H,1.5*h,2.1*h,top,5,1.6*h);for(let i=0;i<5;i++)part('s',0x8f9a2c,x+(i%2?.5:-.5),y+1+i*.6,z+(R()-.5),.4,.65,.4,0,0,i<3?'core':'hi')}
 else if(k==8){H=8*h;top=0x86ad3c;for(let i=0;i<9;i++){const a=(R()-.5)*2.5,b=(R()-.5)*2.5;trunk(H,.11,0xa9b24c,a,b,a*.14);part('l',top,x+a*2,y+H,z+b*2,.8,2.6,2.6,R()*6,-.2,i%2?'hi':'core')}}
 else if(k==9){H=9*h;top=0x3d6b35;trunk(H,.28,0x6b4c3a);crown(H,1.3*h,1.5*h,top,5,2*h);for(let i=0;i<10;i++)part('f',0x57483a,x+(R()-.5)*4,y+.45,z+(R()-.5)*4,.12,.9,.12,0,0,'hi')}
 else if(k==10){H=4*h;top=0x69a04a;for(const a of[-1,0,1])trunk(H,.16,0x9a8f7c,a*.4,a*.2,-a*.22);for(let i=0;i<12;i++)part('s',i<9?top:0xb5673a,x+(R()-.5)*3.6,y+H+(R()-.3)*2,z+(R()-.5)*3.6,.65,.4,.65,R()*3,0,i<6?'core':'hi')}
 else{H=1;top=0x5a9430;fronds(.8,9,5*h,1.2,top,-1.15);part('s',0x6a4a22,x,y+.8,z,.6,.5,.6)}
 part('c',0,x,y+.06,z,2.6*h,1,2.6*h);part('s',top,x,y+H,z,2*h,1.5*h,2*h,0,0,'lo')}
// প্রতি chunk-এ আকৃতি অনুযায়ী একটি InstancedMesh; রং থাকে instance-এ, তাই draw call কম
function flora(){const col=new T.Color(),p=new T.Vector3(),white=new T.MeshPhongMaterial(),whiteLeaf=new T.MeshPhongMaterial({side:T.DoubleSide});
 for(const k in chunks){const c=chunks[k];for(const lv of['core','hi','lo']){const g=new T.Group();c['g'+lv]=g;sc.add(g);for(const n in c[lv]){const b=c[lv][n],geo=GEO[b.g].clone(),m=new T.InstancedMesh(geo,b.g=='c'?new T.MeshBasicMaterial({color:0x06140a,transparent:true,opacity:.3,depthWrite:false}):b.g=='l'?whiteLeaf:white,b.m.length),box_=new T.Box3();
   b.m.forEach((q,i)=>{m.setMatrixAt(i,q);if(b.g!='c')m.setColorAt(i,col.set(b.k[i]));box_.expandByPoint(p.setFromMatrixPosition(q))});
   // গোটা chunk ঘিরে সীমা, যাতে পেছনের গাছ আঁকা না হয়
   geo.boundingSphere=box_.getBoundingSphere(new T.Sphere());geo.boundingSphere.radius+=16;
   m.castShadow=lv!='lo'&&b.g!='c';m.receiveShadow=true;g.add(m)}}}}
function lod(){const n=[150,240,360,520][Q];for(const k in chunks){const c=chunks[k],d=Math.hypot(G.x-c.x-175,G.z-c.z-175);c.ghi.visible=d<n;c.gcore.visible=d<n*2.2;c.glo.visible=d>=n*2.2&&d<1000}}
function land(x,z,r){island(x,z,r);
 for(let j=0;j<r*.55*DEN[Q];j++){const q=R()*7,d=R()*r*.85;plant(x+Math.cos(q)*d,1,z+Math.sin(q)*d,z>2000)}
 for(let j=0;j<7*DEN[Q];j++){const q=R()*7;part('s',0x5a9a35,x+Math.cos(q)*(r+4),.55,z+Math.sin(q)*(r+4),1+R()*2,.18,1+R()*2,R()*3)}
 if(r>22&&z<2100){village(x-7,1.1,z);village(x+7,1.1,z+9);if(r>34)village(x+2,1.1,z-11)}isles.push([x,z,r+2])}
function banks(){const done=[];for(const q of ROUTE)for(let j=1;j<q.length;j++){const a=N[q[j-1]],b=N[q[j]],key=q[j-1]+'-'+q[j];if(done.includes(key))continue;done.push(key);
 const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);for(let d=80;d<l;d+=95)for(const side of[-1,1]){const x=a[0]+dx*d/l-dz/l*side*170,z=a[1]+dz*d/l+dx/l*side*170,r=30+R()*16;
  const clear=ROUTE.every(q2=>q2.every((n,i)=>{if(!i)return 1;const c=N[q2[i-1]],e=N[n],ex=e[0]-c[0],ez=e[1]-c[1],t=cl(((x-c[0])*ex+(z-c[1])*ez)/(ex*ex+ez*ez),0,1);return Math.hypot(x-c[0]-ex*t,z-c[1]-ez*t)>r+100}));
  if(clear&&W3.every(p=>Math.hypot(x-p[0],z-p[1])>r+110))land(x,z,r)}
 for(let d=150;d<l;d+=230){const x=a[0]+dx*d/l-dz/l*75,z=a[1]+dz*d/l+dx/l*75,n=box(sc,2.4,.9,9,0x4a3322,x,.5,z);n.rotation.y=R()*3;person(sc,x,.8,z);isles.push([x,z,3])}}}
const dot=tex(64,64,q=>{const g=q.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'#fff');g.addColorStop(1,'#fff0');q.fillStyle=g;q.fillRect(0,0,64,64)});
const sprite=(o,w,h)=>{const m=new T.Sprite(new T.SpriteMaterial(Object.assign({map:dot,transparent:true,depthWrite:false},o)));m.scale.set(w,h,1);sc.add(m);return m};
let RT,trail=[],trT=0;const mirror=new T.PerspectiveCamera(),clipY=new T.Plane(new T.Vector3(0,1,0),-.4),SZ=new T.Vector2();
let reflectFrame=0;
let rfN=0;function reflect(){const U=water.material.uniforms;ren.getDrawingBufferSize(SZ);U.res.value.copy(SZ);const mobile=MOBILE;U.rk.value=Q>=(mobile?3:2)?1:0;if(Q<(mobile?3:2))return;if(mobile&&RT&&(rfN^=1)){U.refl.value=RT.texture;return}const scale=mobile?.3:.5,w=Math.max(256,Math.floor(SZ.x*scale)),h=Math.max(160,Math.floor(SZ.y*scale));
 if(!RT)RT=new T.WebGLRenderTarget(w,h);else if(RT.width!=w||RT.height!=h)RT.setSize(w,h);
 mirror.copy(cam);mirror.position.y=-cam.position.y;const k=G.cam==2?50:8,fx=Math.sin(G.ch+orb),fz=Math.cos(G.ch+orb);mirror.lookAt(G.x+fx*k,-(G.cam==2?7:3),G.z+fz*k);
 water.visible=false;ren.clippingPlanes=[clipY];ren.shadowMap.autoUpdate=false;ren.setRenderTarget(RT);ren.render(sc,mirror);ren.setRenderTarget(null);ren.clippingPlanes=[];ren.shadowMap.autoUpdate=true;water.visible=true;U.refl.value=RT.texture}
function wakeTrail(fx,fz){const U=water.material.uniforms,p=new T.Vector2(G.x-fx*14,G.z-fz*14);if(!trail.length||G.t<trT-1)trail=Array.from({length:20},()=>p.clone());if(Math.abs(G.t-trT)>.28){trT=G.t;trail.unshift(p.clone());trail.length=20}
 U.trail.value.forEach((v,i)=>v.copy(i?trail[i]:p))}
function fx2(fx,fz){wakeTrail(fx,fz);lod();sunL.target.position.set(G.x,0,G.z);skyUpdate();cullUpdate();const n=G.vn==1,storm=G.vw==4;
 for(const c of clouds){c.m.position.set(G.x+c.x,c.y,G.z+c.z)}moon.position.set(G.x-300,190,G.z+500);
 if(puffs.length<[8,14,22,32][Q]&&G.t-(G.fxT||0)>[.3,.2,.14,.1][Q]){G.fxT=G.t;const smoke=R()<.5,len=30+P.cur*.6,top=2.9+(L[P.cur].d+1)*2.4+4,d=smoke?-len*.25:len/2+2,m=sprite({color:smoke?0x777777:0xffffff,opacity:.6},2,2);
  m.position.set(G.x+fx*d+(smoke?0:(R()-.5)*8),smoke?top:1,G.z+fz*d);if(smoke||Math.abs(G.v)>4)puffs.push({m,up:smoke?.12:.04,t:1});else sc.remove(m)}
 puffs=puffs.filter(p=>{p.t-=.018;p.m.position.y+=p.up;p.m.position.x+=G.vw==4?.22:.04;p.m.scale.multiplyScalar(1.025);p.m.material.opacity=p.t*.5;if(p.t>0)return 1;sc.remove(p.m);p.m.material.dispose();return 0});
 if(storm){if(R()<.006){bolt=8;tone(45,1.2,.25)}hemi.intensity=bolt>0?(bolt--%3?2.2:.4):n?.25:.45}}
function build(){TXT={};trail=[];if(sc)sc.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry)o.geometry.dispose();for(const m of[].concat(o.material||[]))if(m.map)m.map.dispose()});bank={};clouds=[];puffs=[];ren.setPixelRatio(Math.min(devicePixelRatio,PR[Q]));sc=new T.Scene();cam=new T.PerspectiveCamera(62,innerWidth/innerHeight,1,1600);people=[];wake=[];traffic=[];isles=[];WIN=[];
 hemi=new T.HemisphereLight(0xe0f0ff,0x4a5535,.75);sunL=new T.DirectionalLight(0xffdfa8,.9);sunL.position.set(-100,90,60);lamp=new T.SpotLight(0xffe6a0,0,210,Math.PI/5,0.55,1.4);lamp.castShadow=false;sc.add(hemi,sunL,lamp,lamp.target);chunks={};
 ren.shadowMap.enabled=Q>=(MOBILE?2:1);ren.shadowMap.type=T.PCFSoftShadowMap;sunL.castShadow=Q>=(MOBILE?2:1);const sz=MOBILE?(Q==3?1024:512):[512,512,1024,2048][Q];sc.add(sunL.target);sunL.shadow.normalBias=.6;sunL.shadow.radius=3;sunL.shadow.mapSize.set(sz,sz);sunL.shadow.bias=-.001;Object.assign(sunL.shadow.camera,{left:-110,right:110,top:110,bottom:-110,near:10,far:600});sunL.shadow.camera.updateProjectionMatrix();
 const wg=new T.PlaneGeometry(1600,1600,SEG[Q],SEG[Q]);wg.rotateX(-Math.PI/2);water=add(sc,wg,water_mat(),0,0,0);water.frustumCulled=false;
 villageReset();
 ['ঢাকা সদরঘাট',...D.map(d=>d[0])].forEach((n,i)=>ghat(n,W3[i][0],W3[i][1],i));
 for(let k=0;k<1500&&isles.length<170;k++){const x=R()*3500-1100,z=R()*3600-180,r=14+R()*26;
  const near=(a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=cl(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1);return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)<r+100};
  if(W3.some(p=>Math.hypot(x-p[0],z-p[1])<r+130)||ROUTE.some(q=>q.some((n,j)=>j&&near(N[q[j-1]],N[n]))))continue;
  land(x,z,r)}
 banks();

 for(let k=0;k<6;k++){const m=launch(null,k*3+1,L[k*3+1].n);m.scale.multiplyScalar(.75);bake(m);traffic.push({m,cx:W3[k+1][0]+90,cz:W3[k+1][1]-140,a:k})}
 me=launch(cols[P.col],P.cur,P.nm[P.cur]||L[P.cur].n);
 const a=[];for(let i=0;i<1400;i++){const x=R()*140-70,y=R()*60,z=R()*140-70;a.push(x,y,z,x+.3,y+2.2,z)}
 const rg=new T.BufferGeometry();rg.setAttribute('position',new T.Float32BufferAttribute(a,3));rainL=new T.LineSegments(rg,new T.LineBasicMaterial({color:0xcfe0f0,transparent:true,opacity:.55}));rainL.frustumCulled=false;sc.add(rainL);
 const st=[];for(let i=0;i<500;i++){const q=R()*7,y=60+R()*400;st.push(Math.cos(q)*900,y,Math.sin(q)*900)}
 const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(st,3));stars=new T.Points(sg,new T.PointsMaterial({color:0xffffff,size:1.8,sizeAttenuation:false,fog:false}));stars.frustumCulled=false;sc.add(stars);
 flora();noukaBuild();optimiseScene();boatPBR(me);sc.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o!==water&&!o.material.transparent&&!o.material.isMeshBasicMaterial){o.castShadow=o.receiveShadow=true}});for(let i=0;i<36;i++){const q=R()*7,d=250+R()*600;clouds.push({x:Math.cos(q)*d,y:90+R()*120,z:Math.sin(q)*d,m:sprite({fog:false},120+R()*160,30+R()*35)})}
 moon=sprite({color:0xfff6d0,fog:false},55,55);skyBuild();G.vn=night?1:0;G.vw=wx;setSky()}
$('go').onclick=()=>{if(P.fuel<30||P.hp<20)return say('আগে মেরামত ও তেল ভরুন');
 G={x:14,z:0,h:0,r:0,v:0,g:3,s:0,o:[],ap:0,ff:1,cam:0,lt:night,pause:0,t:0,hit:0,pax:0,note:''};show('game');build();ui()};
function end(ok){let m='যাত্রা বাতিল';if(ok){const pay=fare(dest)*(.5+P.hp/200);P.cash+=pay;P.earn+=pay;P.trips++;P.best=[...(P.best||[]),[`${placeName(origin)} → ${D[dest][0]}`,pay]].sort((a,b)=>b[1]-a[1]).slice(0,10);m='ঘাটে ভিড়েছে! আয় '+tk(pay)}G=null;say(m);show('port');menu()}
function bump(d){if(G.hit>0)return;G.hit=2;G.boom=1;P.hp-=d*(roof?1.5:1);G.v*=-.3;tone(60,.4,.3)}
// launches berth nose-first, straight into the gap at the ghat
const berthX=p=>W3[p][0]+7+(28+P.cur*.4)*(.88+P.cur*.022);
function docking(dt){const d=G.dock,x=berthX(dest+1),z=W3[dest+1][1];
 // first line up in front of the berth, then go straight in
 const tx=d.in?x:x+45,ex=tx-G.x,ez=z-G.z,l=Math.hypot(ex,ez),want=d.in?-Math.PI/2:Math.atan2(ex,ez),turn=Math.atan2(Math.sin(want-G.h),Math.cos(want-G.h));
 G.h+=turn*Math.min(1,dt*2.5);const v=Math.min(d.in?8:14,l);if(d.in||Math.abs(turn)<1){G.x+=ex/(l||1)*v*dt;G.z+=ez/(l||1)*v*dt}G.v=v;G.g=2;G.r=0;G.note='অটো বার্থিং চলছে…';
 if(!d.in&&l<3)d.in=1;else if(d.in&&l<1.5&&Math.abs(turn)<.05){G.v=0;end(1)}}
function step(dt){if(!G.berthed){G.berthed=1;G.x=berthX(origin);G.z=W3[origin][1];G.h=G.ch=-Math.PI/2}
 if(G.dock)return docking(dt);const l=L[P.cur],p=W3[dest+1],cap=l.c;G.t+=dt;G.hit-=dt;
 G.pax=cap;
 {const dx=berthX(dest+1)-G.x,dz=p[1]-G.z,dist=Math.hypot(dx,dz);
  G.note=dist<120?'নাক ঘাটের দিকে সোজা রেখে সবুজ জায়গায় STOP দিন':'';
  if(G.ap){autoPilot(dt,dx,dz,dist);if(Math.sin(G.h)<-.9&&G.x-W3[origin][0]<90&&Math.abs(G.z-W3[origin][1])<30){G.g=5;G.r=0}ui()}
  else if(grab==null)G.r*=1-dt*.5;
  const t=(P.fuel>0?GV[G.g]:0)*(l.v+P.up)*2;G.v+=(t-G.v)*dt*(G.g==3?.9:.5);
  G.h-=G.r*dt*.7*(G.v<0?-1:1)*Math.min(1,Math.abs(G.v)/8+(G.g==3?0:.25));const vk=Math.min(Math.hypot(p[0]-G.x,p[1]-G.z),Math.hypot(W3[origin][0]-G.x,W3[origin][1]-G.z))<250?.55:(G.vkm||.2);G.x+=Math.sin(G.h)*G.v*vk*dt;G.z+=Math.cos(G.h)*G.v*vk*dt;
  P.fuel=Math.max(0,P.fuel-vk/3*Math.abs(G.v)*dt*.01);
  const fx=Math.sin(G.h),fz=Math.cos(G.h);
  for(const q of[14,0,-13]){const a=G.x+fx*q,b=G.z+fz*q;
   for(const w of W3)if(a-w[0]<7&&a-w[0]>-50&&Math.abs(b-w[1])<60){const push=7-(a-w[0]);G.x+=Math.min(push,1);if(Math.abs(G.v)>5)bump(8)}
   for(const o of isles){const d=Math.hypot(a-o[0],b-o[1]);if(d<o[2]+4){G.x+=(a-o[0])/d*.6;G.z+=(b-o[1])/d*.6;if(Math.abs(G.v)>3)bump(10)}}for(const o of traffic){const dx=a-o.m.position.x,dz=b-o.m.position.z,d=Math.hypot(dx,dz);if(d<11){G.x+=dx/d*.6;G.z+=dz/d*.6;if(Math.abs(G.v)>3)bump(10)}}}
  if(Math.abs(dx)<10&&Math.abs(dz)<12){if(fx>-.9)G.note='লঞ্চের নাক ঘাটের দিকে সোজা করুন';else if(Math.abs(G.v)<2&&G.g==3){P.hp=Math.max(P.hp,1);return end(1)}}
  if(P.fuel<=0)G.note='তেল শেষ! ⏸ চেপে ঘাটে ফিরুন'}
 if(P.hp<=0){P.hp=15;return end(0)}
 for(const q of people){q.t+=dt;const k=Math.min(1,q.t/1.6);q.m.position.set(1+(G.x-1)*k,2.3+k*.4,q.a+(G.z-q.a)*k)}
 people=people.filter(q=>q.t<1.6||(sc.remove(q.m),0))}
function spin(t){if(!me.spin||me.spin[0].l.parent!==sc){me.spin=[0,1].map(i=>{const l=new T.SpotLight(i?0x9fd4ff:0xfff0c0,0,190,.22,.6,1.2),cone=new T.ConeGeometry(9,90,20,1,true);cone.translate(0,-45,0);cone.rotateX(-Math.PI/2);
  const b=new T.Mesh(cone,new T.MeshBasicMaterial({color:l.color,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}));sc.add(l,l.target,b);return{l,b}})}
 const X=window.LKX||{on:0,br:1,spd:1,col:0},on=X.on?(G.lk||0):0,U=water.material.uniforms,a=G.spa_=(G.spa_||0)+Math.min(.1,t-(G.spt||t))*1.1*X.spd;G.spt=t;const y=me.position.y+13;U.spa.value=a;U.spk.value=on*X.br;
 me.spin.forEach((s,i)=>{const r=a+i*Math.PI,x=G.x+Math.sin(G.h)*(i?-7:7),z=G.z+Math.cos(G.h)*(i?-7:7);s.l.position.set(x,y,z);s.l.target.position.set(x+Math.sin(r)*70,0,z+Math.cos(r)*70);if(X.lights){s.l.color.set(X.lights[X.col]);s.b.material.color.set(X.lights[X.col])}s.l.intensity=2.6*on*X.br;s.b.position.set(x,y,z);s.b.lookAt(s.l.target.position);s.b.visible=on>.02;s.b.material.opacity=.1*on*X.br})}
function draw(){const w=$('game').clientWidth,h=$('game').clientHeight;if($('c').width!=Math.floor(w*ren.getPixelRatio())||$('c').height!=Math.floor(h*ren.getPixelRatio())){ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
 const t=performance.now()/1000,fx=Math.sin(G.h),fz=Math.cos(G.h),profiles=[[78,40,0,22],[-62,20,0,0],[72,15,Math.PI/2,0],[12,135,0,45],[-((22+P.cur*.4)*.72*(.88+P.cur*.022)+1),23,0,75],[-19,12,0,90],[-((27+P.cur*.4)*(.88+P.cur*.022)+4),19,Math.PI,70],[85,24,t*.15,0]],[bk,up,side,look]=profiles[G.cam]||profiles[0];
 const U=water.material.uniforms,a=U.amp.value,H=(q,r)=>waveH(G.x+fx*q+fz*r,G.z+fz*q-fx*r,t,a);
 me.position.set(G.x,H(0,0)*.7,G.z);me.rotation.set((H(-14,0)-H(14,0))/45,G.h,(H(0,5)-H(0,-5))/22+G.r*G.v*.002,'YXZ');
 U.t.value=t;U.boat.value.set(G.x,G.z,fx,fz);U.spd.value=Math.min(1,Math.abs(G.v)/18);
 stars.position.set(G.x,0,G.z);G.lk=(G.lk||0)+((G.vn&&G.lt?1:0)-(G.lk||0))*(G.pause?1:.15);aimLight();U.sl.value=G.lk;
 spin(t);
 for(const o of traffic){const a=o.a+t*.07;o.m.position.set(o.cx+Math.cos(a)*55,0,o.cz+Math.sin(a)*40);o.m.rotation.y=Math.atan2(-Math.sin(a)*55,Math.cos(a)*40)}
 cull();
 water.position.set(Math.round(G.x/8)*8,0,Math.round(G.z/8)*8);
 if(!sc.zone){sc.zone=add(sc,new T.PlaneGeometry(44,16),new T.MeshBasicMaterial({color:0x35e06a,transparent:true,opacity:.35}),berthX(dest+1),.8,W3[dest+1][1]);sc.zone.rotation.x=-1.57}
 if(G.vw==1||G.vw==4||G.vw==5){const q=rainL.geometry.attributes.position;for(let i=0;i<q.count;i+=2){const st=G.vw==4,len=st?3.4:G.vw==5?2.8:2;let y=q.getY(i)-(st?2.4:G.vw==5?1.9:1.3);if(y<0)y+=60;q.setY(i,y);q.setY(i+1,y+len);q.setX(i+1,q.getX(i)+(st?1.1:.25)+(st?.3*Math.sin(performance.now()/700):0))}rainL.geometry.setDrawRange(0,Math.floor(q.count*[.35,.55,.8,1][Q]/2)*2);q.needsUpdate=true;rainL.position.set(G.x,0,G.z)}
 const gd=Math.hypot(W3[dest+1][0]-G.x,W3[dest+1][1]-G.z);const cdt=Math.min(.1,t-(G.camT||t));G.camT=t;const ease=k=>1-Math.pow(1-k,cdt*30),far_=1+.09*Math.min(1,Math.abs(G.v)/22);G.zs=(G.zs||1)+(far_-(G.zs||1))*ease(.04);if(G.ch==null)G.ch=G.h;G.ch+=Math.atan2(Math.sin(G.h-G.ch),Math.cos(G.h-G.ch))*(G.cam==2?1:ease(.05));cam.position.lerp(V.set(G.x-Math.sin(G.ch+orb+side)*bk*zm*G.zs*Math.cos(orbV),up*zm*(gd<130?1.15:1)+Math.sin(orbV)*bk*zm+me.position.y*.25,G.z-Math.cos(G.ch+orb+side)*bk*zm*G.zs*Math.cos(orbV)),cam.position.lengthSq()?ease(.15):1);cam.lookAt(G.x+Math.sin(G.ch+orb+side)*look, (G.cam==3?7:3)+Math.sin(orbV)*18,G.z+Math.cos(G.ch+orb+side)*look);if(G.intro){const k=(performance.now()-G.intro)/6000;if(k>=1)G.intro=0;else{const s=k*k*(3-2*k),o=(1-s)*2.4,d=230-170*s;cam.position.set(G.x+Math.sin(G.h+Math.PI+o)*d,130-100*s,G.z+Math.cos(G.h+Math.PI+o)*d);cam.lookAt(G.x,5,G.z-60*(1-s))}}shade();fx2(fx,fz);noukaUpdate();reflect();ren.render(sc,cam)}
let shT=0,grade='';
function shade(){extras();const n=G.vn,f=Q<(MOBILE?2:1)?'none':n==1?'contrast(1.08) saturate(1.05) brightness(1.04)':n>=2?'contrast(1.1) saturate(1.22) sepia(.12)':`contrast(${1.04+Q*.025}) saturate(${1.05+Q*.05})`;
 // no CSS filter or overlay on the WebGL canvas: Android compositors smear it
  const fov=62+(Q?Math.min(1,Math.abs(G.v)/18)*7+(G.ff>1?3:0):0);if(Math.abs(cam.fov-fov)>.05){cam.fov+=(fov-cam.fov)*.05;cam.updateProjectionMatrix()}
 const now=performance.now();if(now-shT<1000)return;shT=now;const an=Math.min([1,2,4,8][Q],ren.capabilities.getMaxAnisotropy());
 sc.traverse(o=>{if(!o.isMesh)return;for(const m of[].concat(o.material)){if(m.map&&m.map.anisotropy!=an){m.map.anisotropy=an;m.map.needsUpdate=true}if(m.isMeshPhongMaterial)finish(m)}
  const m=o.material;if(ren.shadowMap.enabled&&m&&!m.isShaderMaterial&&!m.isMeshBasicMaterial&&!m.transparent)o.castShadow=o.receiveShadow=true})}
// surface type from colour: glass, metal, wood, paint
function finish(m){let spec=0x111111,shine=30;if(Q>=2){const h={};m.color.getHSL(h);
 if(m.map){spec=0x556677;shine=70}else if(h.h>.5&&h.h<.68&&h.l<.35){spec=0x99aabb;shine=140}
 else if(h.s<.15&&h.l>.25&&h.l<.8){spec=0x777777;shine=80}else if(h.h>.03&&h.h<.13&&h.l<.5){spec=0x0a0705;shine=8}else{spec=0x2a2a2a;shine=45}}
 m.specular.setHex(spec);m.shininess=shine;
 const e=Q>=2&&shine>=70?envTex():null;if(m.envMap!==e){m.envMap=e;m.combine=T.MixOperation;m.reflectivity=.22;m.needsUpdate=true}}
// sky environment map (light HDRI substitute)
const envs={};function envTex(){const n=G.vn,k=n==1?1:n>=2?2:0;if(envs[k])return envs[k];const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d'),gr=x.createLinearGradient(0,0,0,128);
 const col=[['#5f9fe0','#e8f4ff','#6b5638'],['#02040f','#1a2a50','#05080f'],['#5a5f95','#ffb070','#4a3428']][k];gr.addColorStop(0,col[0]);gr.addColorStop(.5,col[1]);gr.addColorStop(.56,col[2]);gr.addColorStop(1,col[2]);x.fillStyle=gr;x.fillRect(0,0,256,128);
 x.fillStyle=k==1?'#cfe0ff':'#fff6d0';x.beginPath();x.arc(70,34,k==1?3:7,0,7);x.fill();const t=new T.CanvasTexture(c);t.mapping=T.EquirectangularReflectionMapping;return envs[k]=t}
let aoM=null,aoFor=null,fxO=null,fxKey='';
function extras(){const n=G.vn;
 hemi.groundColor.setHex(n==1?0x101828:n>=2?0x7a4a30:0x8a7048); // bounced light from river
 if(aoFor!==me){aoFor=me;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),r=x.createRadialGradient(32,32,4,32,32,32);r.addColorStop(0,'#000a');r.addColorStop(1,'#0000');x.fillStyle=r;x.fillRect(0,0,64,64);
  aoM=new T.Mesh(new T.PlaneGeometry(18,52),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}));aoM.rotation.x=-Math.PI/2;aoM.position.y=.9;me.add(aoM)}
 aoM.visible=Q>=1;
 if(G.boom){G.boom=0;for(let i=0;i<[6,10,16,22][Q];i++){const m=sprite({color:i%3?0xff8a1e:0xffe27a,opacity:.9},1.2,1.2);m.position.set(G.x+Math.sin(G.h)*18+(R()-.5)*8,2+R()*4,G.z+Math.cos(G.h)*18+(R()-.5)*8);puffs.push({m,up:.1+R()*.25,t:.8})}}
 return;if(!fxO){fxO=[0,1].map(()=>{const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;pointer-events:none';$('c').after(d);return d})}
 const fast=Math.abs(G.v)>9||G.ff>1,key=[Q,n,G.vw,fast,!!G.intro].join();if(key==fxKey)return;fxKey=key;const[a,b]=fxO;
 // sun light scattering in haze
 a.style.background=Q>=2&&n!=1?`radial-gradient(ellipse at 22% 8%,rgba(255,${n>=2?170:230},150,${G.vw==2?.35:.18}),transparent 55%)`:'none';
 // no backdrop-filter: it draws a noisy band on many Android GPUs
 b.style.display='none'}
let avg=0,resT=0,resK=1;function autoRes(gap){if(!ren||gap>250)return;avg=avg?avg*.95+gap*.05:gap;const now=performance.now(),goal=S.fps==30?33:17;if(now-resT<2500)return;resT=now;
 const k=avg>goal*1.3?Math.max(.55,resK-.1):avg<goal*1.08?Math.min(1,resK+.05):resK;if(k!=resK){resK=k;ren.setPixelRatio(Math.min(devicePixelRatio,PR[Q])*k)}}
function hud(){const p=W3[dest+1],d=remain()/PER_KM;
 $('info').innerHTML=`গন্তব্য: <b>${D[dest][0]}</b><br>${d.toFixed(1)} কিমি বাকি · যাত্রী ${G.pax|0}<br>${(Math.abs(G.v)/2).toFixed(1)} নট · ${GN[G.g]} · হাল ${P.hp|0}% · তেল ${P.fuel|0}%`;
 $('m2').textContent=tk(P.cash);const meta=$('topStats');if(meta)meta.textContent=`FUEL ${P.fuel|0}%  ·  HULL ${P.hp|0}%`;$('wh').style.transform=`rotate(${G.r*150}deg)`;$('msg').textContent=G.note;$('msg').hidden=!G.note;
 mini()}
const NAMES=()=>['ঢাকা',...D.map(d=>d[0])];
const remain=()=>{const r=activeRoute;let i=Math.min(G.wp||1,r.length-1),n=N[r[i]],d=Math.hypot(n[0]-G.x,n[1]-G.z);for(;i<r.length-1;i++)d+=Math.hypot(N[r[i+1]][0]-N[r[i]][0],N[r[i+1]][1]-N[r[i]][1]);return d};
const rlen=i=>{const r=routeFor(origin,i+1);return r.reduce((a,n,j)=>j?a+Math.hypot(N[n][0]-N[r[j-1]][0],N[n][1]-N[r[j-1]][1]):0,0)/PER_KM};
function river(m,pts,w,seed=1){const P2=[pts[0]];for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],dx=b[0]-a[0],dz=b[1]-a[1];for(const t of[.25,.5,.75,1]){const o=t<1?Math.sin(t*9+i*seed)*.055:0;P2.push([a[0]+dx*t-dz*o,a[1]+dz*t+dx*o])}}
 for(const[c,e]of[['#8d9a72',14],['#5f9196',0]]){m.strokeStyle=c;m.lineWidth=w+e;m.beginPath();P2.forEach((p,i)=>m[i?'lineTo':'moveTo'](...p));m.stroke()}}
function world(m,w,h,v,u,labels,dash){m.setTransform(1,0,0,1,0,0);m.fillStyle='#38492c';m.fillRect(0,0,w,h);m.setTransform(v.k,0,0,v.k,w/2-v.x*v.k,h/2-v.z*v.k);m.lineCap=m.lineJoin='round';
 for(let i=0;i<500;i++){const x=-1400+(i*7919%4300),z=-500+(i*3571%4300);m.fillStyle=['#43552f66','#4d5c3566','#2f402666','#6a6a3c55'][i%4];m.beginPath();m.ellipse(x,z,40+i%7*14,25+i%5*10,i,0,7);m.fill()}
 m.fillStyle='#3d6d8c';m.beginPath();m.moveTo(-1600,3050);{const q=[[-600,2880],[-200,2700],[100,2780],[450,2560],[750,2580],[1200,2330],[1400,2000],[1650,1880],[1900,2150],[2050,2600],[2250,3100],[2420,3600],[2700,4600]];for(let i=0;i<q.length-1;i++)m.quadraticCurveTo(...q[i],(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2);m.lineTo(-1600,4600);m.fill();
  const g=m.createRadialGradient(950,2150,100,950,2150,900);g.addColorStop(0,'#b9b08acc');g.addColorStop(1,'#b9b08a00');m.save();m.clip();m.fillStyle=g;m.fillRect(0,1200,2000,2000);m.restore()}
 const L2=(a)=>a.map(LL);
 river(m,L2([[24.0,89.75],[23.75,89.95],[23.45,90.3],[23.23,90.6]]),70,2);
 river(m,[N[0],N[13],N[1]],45);river(m,[LL([23.95,90.85]),N[13]],60,3);river(m,[LL([23.9,90.35]),N[0],LL([23.9,90.55])],22);
 river(m,[N[1],N[14],LL([22.55,90.85]),LL([22.25,91.35]),LL([21.9,91.4])],150,2);
 river(m,[N[14],N[2],N[3],N[6]],40,4);river(m,[N[2],N[7],LL([22.2,89.9]),LL([21.75,89.85])],36,5);river(m,[N[3],N[8],LL([21.8,90.0])],28,6);
 river(m,[N[14],N[4],N[9],LL([22.05,90.5]),LL([21.8,90.55])],65,7);river(m,[N[4],N[10],N[5],N[11]],45,8);
 for(const q of[[[23.3,90.6],[23.05,90.15],[22.85,89.9]],[[23.0,90.5],[22.9,90.2],[22.58,89.97]],[[22.7,90.37],[22.45,90.15],[22.16,90.12]],[[22.36,90.33],[22.15,90.4],[21.85,90.35]],[[22.58,89.97],[22.4,89.65],[21.75,89.55]],[[22.42,90.55],[22.2,90.35],[21.9,90.2]]])river(m,L2(q),16,9);
 for(const[la,lo,a,b]of[[22.35,91.06,60,140],[22.49,91.45,45,130],[22.18,90.93,40,100],[22.5,90.72,60,260],[22.0,90.7,45,70],[21.95,91.0,50,40]]){const p=LL([la,lo]);m.fillStyle='#4a5c33';m.strokeStyle='#8d9a72';m.lineWidth=10;m.beginPath();m.ellipse(p[0]+(a>44&&lo>91.3?0:55),p[1],a,b,-.4,0,7);m.stroke();m.fill()}
 m.fillStyle='#d5e4cfcc';m.font=`italic ${15*u/v.k}px serif`;for(const[t,la,lo]of[['পদ্মা',23.5,90.15],['মেঘনা',23.0,90.72],['মেঘনা মোহনা',22.62,90.95],['তেঁতুলিয়া',22.15,90.55],['বলেশ্বর',22.05,89.8],['সুন্দরবন',22.0,89.5],['বঙ্গোপসাগর',21.6,90.8]])m.fillText(t,...LL([la,lo]));
 const path=r=>{m.beginPath();r.forEach((n,i)=>m[i?'lineTo':'moveTo'](...N[n]))};
 path(activeRoute);m.strokeStyle='#0009';m.lineWidth=7*u/v.k;m.stroke();m.setLineDash([10*u/v.k,7*u/v.k]);m.lineDashOffset=-dash*u/v.k;m.strokeStyle='#ffe14d';m.lineWidth=3.5*u/v.k;m.stroke();m.setLineDash([]);
 const nm=NAMES();W3.forEach((p,i)=>{const on=i==dest+1,r=(on||!i?7:5)*u/v.k;m.fillStyle=!i?'#28c76f':'#e02f3a';m.strokeStyle='#fff';m.lineWidth=2*u/v.k;m.beginPath();m.arc(p[0],p[1],r,0,7);m.fill();m.stroke();
  if(labels){m.font=`700 ${13*u/v.k}px sans-serif`;m.strokeStyle='#000c';m.lineWidth=3.5*u/v.k;m.fillStyle=on?'#ffe14d':'#fff';const x=p[0]+9*u/v.k,z=p[1]+4*u/v.k;m.strokeText(nm[i],x,z);m.fillText(nm[i],x,z)}});
 if(G&&G.x!=null){m.save();m.translate(G.x,G.z);m.rotate(Math.PI-G.h);m.scale(u/v.k,u/v.k);m.fillStyle='#ffb000';m.strokeStyle='#000';m.lineWidth=1.5;m.beginPath();m.moveTo(0,-11);m.lineTo(7,8);m.lineTo(0,4);m.lineTo(-7,8);m.closePath();m.fill();m.stroke();m.restore()}}
let mt=0;function mini(){const c=$('map'),g=$('game'),a=$('info'),top=a.offsetTop+a.offsetHeight+6,size=g.clientWidth>g.clientHeight?cl($('wh').offsetTop-top-4,64,112):112;
 Object.assign(c.style,{width:size+'px',height:size+'px',left:'8px',top:top+'px',borderRadius:'50%'});if(c.width!=224)c.width=c.height=224;if(mt++%6==0)world(c.getContext('2d'),224,224,{x:G.x,z:G.z,k:.3},2,0,mt)}
const wm=document.createElement('div');wm.style.cssText='position:fixed;inset:0;z-index:60;display:none;background:#243020;touch-action:none';
wm.innerHTML='<canvas id="wc" style="width:100%;height:100%;touch-action:none"></canvas><button id="wx0" style="position:absolute;right:10px;top:calc(10px + env(safe-area-inset-top,0px));background:#b81f2b;color:#fff;border:0;border-radius:8px;padding:10px 14px">✕ ম্যাপ বন্ধ</button><div style="position:absolute;right:10px;bottom:20px;display:flex;gap:8px"><button id="wzi">＋</button><button id="wzo">－</button><button id="wzm">আমার লঞ্চ</button></div><div id="wd" style="position:absolute;left:10px;bottom:20px;max-width:55%;background:#000a;color:#fff;padding:8px 10px;border-radius:8px;font-size:14px"></div>';document.body.append(wm);
const view={x:450,z:1600,k:.2},mp=new Map();let mo=0,moved=0,pd=0,dd=0;
const zoom=f=>view.k=cl(view.k*f,.08,2.5);
function frame(){if(!mo)return;const c=$('wc'),r=Math.min(devicePixelRatio,2),w=c.clientWidth*r|0,h=c.clientHeight*r|0;if(c.width!=w||c.height!=h){c.width=w;c.height=h}
 world(c.getContext('2d'),w,h,{x:view.x,z:view.z,k:view.k*r},r,1,dd+=.4);$('wd').textContent=`${placeName(origin)} → ${D[dest][0]} · নদীপথে প্রায় ${rlen(dest)|0} কিমি`+(G?` · বাকি ${remain()/PER_KM|0} কিমি`:'');requestAnimationFrame(frame)}
function openMap(){if(mo)return;mo=1;wm.style.display='block';view.k=cl(Math.min(innerWidth/3000,innerHeight/3500),.08,2.5);view.x=450;view.z=1600;if(G)G.pause=1;frame()}
$('wx0').onclick=()=>{mo=0;wm.style.display='none';if(G)G.pause=0};$('wzi').onclick=()=>zoom(1.4);$('wzo').onclick=()=>zoom(1/1.4);$('wzm').onclick=()=>{const p=G?[G.x,G.z]:W3[0];view.x=p[0];view.z=p[1];view.k=.6};
const wc2=$('wc');wc2.onpointerdown=e=>{mp.set(e.pointerId,[e.clientX,e.clientY]);if(mp.size==1)moved=0;wc2.setPointerCapture(e.pointerId)};
wc2.onpointermove=e=>{const o=mp.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];moved+=Math.abs(dx)+Math.abs(dy);mp.set(e.pointerId,[e.clientX,e.clientY]);
 if(mp.size==1){view.x=cl(view.x-dx/view.k,-1200,2700);view.z=cl(view.z-dy/view.k,-300,3700)}else{const[a,b]=[...mp.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)zoom(d/pd);pd=d;moved=99}};
wc2.onpointerup=wc2.onpointercancel=e=>{mp.delete(e.pointerId);pd=0;if(G||moved>10||e.type!='pointerup')return;const x=view.x+(e.clientX-innerWidth/2)/view.k,z=view.z+(e.clientY-innerHeight/2)/view.k,i=W3.findIndex(p=>Math.hypot(p[0]-x,p[1]-z)<28/view.k);if(i>0){dest=i-1;menu()}};
wc2.onwheel=e=>zoom(e.deltaY<0?1.15:1/1.15);
function drawRoute(){let c=$('rt');if(!c){c=document.createElement('canvas');c.id='rt';c.width=c.height=640;c.style.cssText='width:min(100%,360px);align-self:center;border-radius:14px;flex:none';$('dst').after(c);c.onclick=openMap}
 world(c.getContext('2d'),640,640,{x:450,z:1600,k:.18},1.7,1,0)}
const vp=document.querySelector('meta[name=viewport]');if(vp&&!vp.content.includes('viewport-fit'))vp.content+=',viewport-fit=cover';
$('map').onclick=openMap;
$('c').addEventListener('pointerdown',()=>{if(G)G.intro=0});
let last=0,et=0,ht=0;function loop(n){requestAnimationFrame(loop);const gap=n-last;if(S.fps==30&&gap<32)return;last=n;const dt=Math.min(.05,gap/1000);autoRes(gap);
if(!G||G.pause||document.hidden||getComputedStyle($('turn')).display!='none')return;if(!G.intro)for(let i=0;G&&i<G.ff;i++)step(dt);if(!G)return;draw();if(n-ht>200){ht=n;hud()}}
requestAnimationFrame(loop);
// merge each parked/NPC launch into one mesh per material (far fewer draw calls on phones)
const VC={};
function bake(root){root.updateMatrixWorld(true);const inv=new T.Matrix4().copy(root.matrixWorld).invert(),m4=new T.Matrix4(),by=new Map(),old=[];
 root.traverse(o=>{if(!o.isMesh||!o.visible)return;const src=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();src.applyMatrix4(m4.multiplyMatrices(inv,o.matrixWorld));
  const P=src.attributes.position.array,N=src.attributes.normal.array,U=src.attributes.uv&&src.attributes.uv.array,mats=[].concat(o.material);
  const parts=Array.isArray(o.material)?src.groups:[{start:0,count:P.length/3,materialIndex:0}];
  for(const g of parts){let m=mats[g.materialIndex];if(!m)continue;let c=null;if(m.isMeshPhongMaterial&&!m.map&&!m.transparent&&m.emissive.getHex()==0){c=m.color;m=VC[m.side]||(VC[m.side]=new T.MeshPhongMaterial({vertexColors:true,side:m.side}))}let b=by.get(m);if(!b)by.set(m,b={p:[],n:[],u:[],c:[]});
   for(let i=g.start;i<g.start+g.count;i++){b.p.push(P[i*3],P[i*3+1],P[i*3+2]);b.n.push(N[i*3],N[i*3+1],N[i*3+2]);b.u.push(U?U[i*2]:0,U?U[i*2+1]:0);if(m.vertexColors)b.c.push(c?c.r:1,c?c.g:1,c?c.b:1)}}
  src.dispose();old.push(o)});
 for(const o of old)o.parent.remove(o);
 by.forEach((b,m)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.u,2));if(b.c.length)g.setAttribute('color',new T.Float32BufferAttribute(b.c,3));root.add(new T.Mesh(g,m))})}
// hide whatever is far from the player (terminals, villages, people, parked launches)
let cullT=0;const CB=new T.Box3(),CS=new T.Sphere();
function cull(){const now=performance.now();if(now-cullT<400)return;cullT=now;const far=[420,550,800,1100][Q];
 if(!water.userData.merged){water.userData.merged=1;const cells={};for(const o of[...sc.children])if(o.isMesh&&o.material.isMeshPhongMaterial&&!Object.keys(o.userData).length){o.updateMatrixWorld();const p=new T.Box3().setFromObject(o).getCenter(new T.Vector3()),k=Math.floor(p.x/300)+','+Math.floor(p.z/300);(cells[k]||(cells[k]=new T.Group())).attach(o)}
  for(const k in cells){sc.add(cells[k]);bake(cells[k])}}
 for(const o of sc.children){if(o===me||!(o.isGroup||o.isSprite||(o.isMesh&&o.material.isMeshPhongMaterial)))continue;
  let c=o.userData.cb;if(c===undefined){let skip=false;o.traverse(q=>{if(q.isInstancedMesh)skip=true});CB.setFromObject(o);
   c=o.userData.cb=skip||CB.isEmpty()?null:(CB.getBoundingSphere(CS),{dx:CS.center.x-o.position.x,dz:CS.center.z-o.position.z,r:CS.radius})}
  if(c)o.visible=Math.hypot(o.position.x+c.dx-G.x,o.position.z+c.dz-G.z)-c.r<far}}

;if(!S.v60){S.v60=1;S.fps=60;localStorage.lks=JSON.stringify(S)}

;(()=>{ // launch selection screen
const css=document.createElement('style');css.textContent=`#shop{position:fixed;inset:0;z-index:20;display:flex;flex-direction:column;gap:6px;padding:8px;box-sizing:border-box;background:linear-gradient(#3b4a55,#6d6a58 45%,#1b2420);color:#fff}
#shop button{background:#101820d9;color:#fff;border:1px solid #ffffff30;border-radius:10px;padding:7px 12px;margin:0;width:auto;min-width:0;font-size:12px}
#shop button.on{border:2px solid #f2bd3d}#shop button.go{background:#f2bd3d;color:#111;font-weight:800}
#shop .bar{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
#sv{flex:1;min-height:0;position:relative}#sv canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
#si{position:absolute;left:0;top:0;width:150px;background:#101820cc;border-radius:12px;padding:8px;font-size:11px;pointer-events:none}
#si i{display:block;height:4px;background:#f2bd3d;border-radius:3px;margin:2px 0 5px}
#sc{display:flex;gap:6px;overflow-x:auto;flex:none}#sc button{flex:none;width:112px}`;
document.head.append(css);
const box=document.createElement('div');box.id='shop';
box.innerHTML='<div class="bar" style="justify-content:space-between"><button id="sx">← ঘাটে ফিরুন</button><b id="sm"></b><button class="fsb">⛶</button></div><div id="sv"><div id="si"></div></div><div class="bar" id="sp"></div><div id="sc"></div><div class="bar" id="st"></div>';
$('gar').append(box);const q=i=>box.querySelector('#'+i);
let sel=0,ren,vs,cam,m,on=0,ang=-1.1,px=null,paintOpen=0,showZoom=1,showPts=new Map(),showPinch=0;
const btn=(host,t,fn,c)=>{const b=document.createElement('button');b.textContent=t;b.className=c||'';b.onclick=fn;q(host).append(b);return b};
function model(){if(m){vs.remove(m);m.traverse(o=>o.geometry&&o.geometry.dispose())}
 const o0=sc;sc=vs;try{m=launch(cols[P.col],sel,P.nm[sel]||L[sel].n)}finally{sc=o0}
 if(P.col)m.traverse(o=>{if(!o.isMesh)return;const f=x=>{if(!x.color||x.map||![0xf4f4f0,0xeef0ec].includes(x.color.getHex()))return x;const n=x.clone();n.color.set(cols[P.col]);return n};o.material=Array.isArray(o.material)?o.material.map(f):f(o.material)});
 const b=new T.Box3().setFromObject(m),c=b.getCenter(new T.Vector3()),z=b.getSize(new T.Vector3());m.position.sub(c);m.userData.r=Math.max(z.x,z.z);
 const g=new T.Group();g.add(m);m=g;m.userData.r=Math.max(z.x,z.z);vs.add(m)}
function loop(){if(!$('gar').classList.contains('show')){on=0;return}requestAnimationFrame(loop);
 const c=ren.domElement,w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;if(c.width!=Math.floor(w*ren.getPixelRatio())||c.height!=Math.floor(h*ren.getPixelRatio())){ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
 m.rotation.y=ang;const d=m.userData.r*Math.max(1.4,2.1/cam.aspect)/showZoom;cam.position.set(0,d*.18,d);cam.lookAt(0,d*.035,0);const v=q('sv').getBoundingClientRect();cam.setViewOffset(w,h,0,h/2-(v.top+v.height*.4),w,h);window.showroomTick&&showroomTick(vs);ren.render(vs,cam)}
function init(){ren=new T.WebGLRenderer({antialias:true,alpha:true});ren.setPixelRatio(Math.min(devicePixelRatio,1.5));q('sv').prepend(ren.domElement);
 vs=new T.Scene();cam=new T.PerspectiveCamera(38,2,1,600);const s=new T.DirectionalLight(0xfff2d8,.9);s.position.set(30,50,40);vs.add(new T.HemisphereLight(0xdfefff,0x35403a,.85),s);
 window.showroom&&showroom(vs,cam);const c=q('sv');c.style.touchAction='none';c.onpointerdown=e=>{showPts.set(e.pointerId,{x:e.clientX,y:e.clientY});c.setPointerCapture(e.pointerId);px=e.clientX;if(showPts.size===2){const a=[...showPts.values()];showPinch=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}};c.onpointermove=e=>{const old=showPts.get(e.pointerId);if(!old)return;showPts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(showPts.size===1){ang+=(e.clientX-old.x)*.01;px=e.clientX}else if(showPts.size===2){const a=[...showPts.values()],dist=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);if(showPinch>0)showZoom=cl(showZoom*dist/showPinch,.65,2.8);showPinch=dist}};const end=e=>{showPts.delete(e.pointerId);px=null;showPinch=0};c.onpointerup=c.onpointercancel=end;c.addEventListener('wheel',e=>{e.preventDefault();showZoom=cl(showZoom*(e.deltaY<0?1.12:1/1.12),.65,2.8)},{passive:false})}
function draw(remodel){const l=L[sel],own=P.own.includes(sel);q('sm').textContent=tk(P.cash);
 q('si').innerHTML='<b></b>'+[['গতি',l.v.toFixed(1)+' নট',l.v/Math.max(...L.map(x=>x.v))],['যাত্রী ধারণ',l.c+' জন',l.c/Math.max(...L.map(x=>x.c))],['ডেক',l.d+'টি',l.d/4]].map(r=>`<div>${r[0]}: ${r[1]}</div><i style="width:${Math.round(r[2]*100)}%"></i>`).join('');
 q('si').firstChild.textContent=P.nm[sel]||l.n;
 q('sc').innerHTML='';L.forEach((x,i)=>btn('sc','',()=>{sel=i;draw(1)},i==sel?'on':'').innerText=x.n+'\n'+(i==P.cur?'✔ চালু':P.own.includes(i)?'কেনা আছে':tk(x.p)));
 q('sp').innerHTML='';if(paintOpen)cols.forEach((c,j)=>{const b=btn('sp','',()=>{P.col=j;if(window.LKX){LKX.body=j?c:null;try{localStorage.lkx2=JSON.stringify(LKX)}catch(e){}}save();draw(1)});b.setAttribute('aria-label','রং '+(j+1));b.style.cssText=`width:32px;height:32px;padding:0;border-radius:50%;background:${c};border:3px solid ${j==P.col?'#f2bd3d':'#fff'}`});
 q('st').innerHTML='';btn('st','‹',()=>{sel=(sel+L.length-1)%L.length;draw(1)});btn('st','রং',()=>{paintOpen^=1;draw()},paintOpen?'on':'');
 btn('st','নাম',async()=>{const n=await ask('লঞ্চের নাম',1);if(n){P.nm[sel]=n.slice(0,24);save();draw(1)}});
 btn('st','হর্ন',()=>{P.horn=(P.horn+1)%3;horn();save()});
 btn('st','ইঞ্জিন '+P.up+'/6',async()=>{const c=40000*(P.up+1);if(P.up<6&&await ask('আপগ্রেড '+tk(c))&&pay(c)){P.up++;save();draw()}});
 btn('st',own?(sel==P.cur?'✔ বাছাই করা':'বাছাই করুন'):'কিনুন '+tk(l.p),async()=>{if(!own){if(P.cash<l.p)return say('টাকা যথেষ্ট নেই');if(!await ask(l.n+' কিনবেন?'))return;P.cash-=l.p;P.own.push(sel)}P.cur=sel;save();draw()},'go');
 btn('st','›',()=>{sel=(sel+1)%L.length;draw(1)});
 if(remodel)model();q('sc').children[sel].scrollIntoView({inline:'center',block:'nearest'})}
q('sx').onclick=()=>$('back').click();
$('bg').onclick=()=>{show('gar');if(!ren)init();sel=P.cur;draw(1);if(!on){on=1;loop()}};
})();

let SL=null;
function aimLight(){if(!SL||SL.sc!==sc){const mat=o=>new T.MeshBasicMaterial(Object.assign({color:0xfff0bd,transparent:true,depthWrite:false,blending:T.AdditiveBlending},o));
 const cg=new T.ConeGeometry(1,1,20,1,true);cg.translate(0,-.5,0);cg.rotateX(-Math.PI/2);
 const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),gr=x.createRadialGradient(64,64,4,64,64,64);gr.addColorStop(0,'#fff');gr.addColorStop(.6,'#fff9');gr.addColorStop(1,'#fff0');x.fillStyle=gr;x.fillRect(0,0,128,128);
 const pg=new T.PlaneGeometry(1,1);pg.rotateX(-Math.PI/2);
 SL={sc,beam:new T.Mesh(cg,mat({side:T.DoubleSide})),spot:new T.Mesh(pg,mat({map:new T.CanvasTexture(c)}))};sc.add(SL.beam,SL.spot)}
 const a=G.h+(G.lyaw||0),d=G.ld||110,dx=Math.sin(a),dz=Math.cos(a),on=G.lk>.02;
 SL.beam.visible=SL.spot.visible=on;lamp.intensity=3.4*G.lk;
 lamp.position.set(G.x+Math.sin(G.h)*8,14,G.z+Math.cos(G.h)*8);lamp.target.position.set(G.x+dx*d,0,G.z+dz*d);
 if(!on)return;
 SL.beam.position.copy(lamp.position);SL.beam.lookAt(lamp.target.position);const len=lamp.position.distanceTo(lamp.target.position),w=5+d*.08;
 SL.beam.scale.set(w,w*.5,len);SL.beam.material.opacity=.13*G.lk;
 SL.spot.position.set(G.x+dx*d,1.2,G.z+dz*d);SL.spot.rotation.y=a;SL.spot.scale.set(w*2.4,1,w*3.6);SL.spot.material.opacity=.6*G.lk}

;(()=>{const o=[7,16,15,11,14,19,17,12,10,13,18,5,2,1,9,0,4,6,3,8];for(const a of [FLEET,LOOK]){const c=a.slice();o.forEach((j,i)=>a[i]=c[j])}
const n=L.map(l=>l.n);o.forEach((j,i)=>L[i].n=n[j])})();
