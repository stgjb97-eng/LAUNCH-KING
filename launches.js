/* ===== LAUNCH KING: ছবি অনুযায়ী ২১টি লঞ্চ ===== */
(()=>{
// ২১ নম্বর: প্রিমিয়াম লঞ্চ (দাম সবচেয়ে বেশি)
L.push({n:'এমভি এম খান ৭',p:15000000,v:16,c:750,d:4});
FLEET.push(['এম খান ৭','প্রিমিয়াম ক্রুজ','বরিশাল',0xf4f4f0,0xd4a32a,2]);

const BLUE=0x1d6fb8,SKY=0x6cc4e8,TEAL=0x1f7f8f,NAVY=0x14315c,RED=0xc1121f,GOLD=0xd4a32a,WHITE=0xf4f4f0;
// hull=খোল, low=নিচের দাগ, decks=তলা, win=জানালা, line=তলার দাগ, band=সামনের ব্যান্ড, waves=পাশের ঢেউ নকশা
const base=(o)=>Object.assign({hull:TEAL,low:0x8f2226,decks:4,win:'oval',line:'#1d6fb8',ink:'#12338c',band:null,waves:[],roof:0x9fd0c0,route:'বরিশাল'},o);
const SPEC=[
 base({cat:1,hull:WHITE,line:'#15803d',ink:'#14532d'}),                                   // ১ গ্রিন লাইন
 base({hull:SKY,decks:3,win:'open',waves:[RED,0x1565c0],ink:'#c1121f',roof:0xb8c4c8,route:'চাঁদপুর',company:'শিপিং কর্পোরেশন'}),
 base({hull:SKY,decks:3,win:'open',waves:[RED,0xf4b62c,NAVY],ink:'#12338c',roof:0xb8c4c8,route:'চাঁদপুর',company:'সি বার্ডস কর্পোরেশন'}),
 base({hull:SKY,decks:3,win:'open',waves:[RED,0x29a0e0],ink:'#c1121f',roof:0xb8c4c8,route:'ভোলা'}),
 base({hull:NAVY,decks:3,win:'open',band:RED,waves:[],swirl:[RED,0x1fa79a],ink:'#c1121f',roof:0xb8c4c8,route:'চাঁদপুর'}),
 base({band:RED}),                      // ৬ রাজহংস ৮
 base({}),                              // ৭ এ আর খান ১
 base({band:RED}),                      // ৮ তাসরিফ ৪
 base({band:RED,band2:BLUE}),           // ৯ কর্ণফুলী ১৩
 base({band:RED,band2:GOLD}),           // ১০ গ্লোরী অব শ্রীনগর ৭
 base({band:RED}),                      // ১১ কুয়াকাটা ১
 base({band:RED,band2:WHITE}),          // ১২ কুয়াকাটা ২
 base({band:RED,band2:NAVY,hull:0x2a7f9f}), // ১৩ সুরভী ৯
 base({band:RED,line:'#c1121f'}),       // ১৪ পারাবত ১৮
 base({band:RED,line:'#1d4fa3'}),       // ১৫ পারাবত ১২
 base({hull:SKY}),                      // ১৬ সুন্দরবন ১৬
 base({hull:NAVY,line:'#14315c',roof:0xc8cdd0}),          // ১৭ মানামী
 base({hull:NAVY,band:NAVY,slash:NAVY,line:'#14315c'}),   // ১৮ অ্যাডভেঞ্চার ৯
 base({band:RED,roof:0xd8a0a0}),                          // ১৯ কীর্তনখোলা ১০
 base({hull:0x1457b8,win:'open',line:'#1457b8',roof:0xd0d4d6}), // ২০ সুন্দরবন ১০
 base({hull:NAVY,low:GOLD,win:'lux',line:'#d4a32a',ink:'#14315c',premium:1,roof:0xc8a878,waves:[WHITE],band:GOLD}) // ২১ এম খান ৭
];
SPEC.forEach((s,i)=>L[i].d=s.cat?1:s.decks); // তালিকায় ডেক সংখ্যা মডেলের সাথে মিলবে
for(let i=LOOK.length;i<L.length;i++)LOOK.push([NAVY,GOLD,'#14315c',0,1]);

function wallTex(s,rep){const key='wall'+s.win+s.line+'|'+rep;if(TXT[key])return TXT[key];
 const mk=lit=>{const t=tex(128,128,x=>{x.fillStyle='#eef0ec';x.fillRect(0,0,128,128);
  const inside=lit?'#ffd27a':s.win=='lux'?'#4a4438':'#27343d';
  const hole=(a,w,top,h,r)=>{x.beginPath();x.moveTo(a+r,top);x.arcTo(a+w,top,a+w,top+h,r);x.arcTo(a+w,top+h,a,top+h,r);x.arcTo(a,top+h,a,top,r);x.arcTo(a,top,a+w,top,r);x.fillStyle=inside;x.fill()};
  const shirts=['#c93c4a','#3567c9','#f4b62c','#1fa79a','#f4f4f0','#222831'];
  if(s.win=='oval'){hole(8,48,18,84,24);hole(72,48,18,84,24)}
  else if(s.win=='lux'){hole(5,54,20,88,10);hole(69,54,20,88,10);x.fillStyle='#d4a32a';x.fillRect(0,12,128,3)}
  else{hole(6,52,16,94,6);hole(70,52,16,94,6)}
  if(s.win!='lux')for(let i=0;i<7;i++){const px=(i%2?74:10)+R()*40,py=58+R()*8;x.fillStyle=shirts[R()*6|0];x.fillRect(px,py,8,30);x.fillStyle='#8a5a3c';x.beginPath();x.arc(px+4,py-4,4.5,0,7);x.fill()}
  x.fillStyle='#fff';x.fillRect(0,76,128,4);for(let i=4;i<128;i+=11)x.fillRect(i,76,2,34);
  x.fillStyle=s.line;x.fillRect(0,116,128,9)});
  t.wrapS=T.RepeatWrapping;t.repeat.x=rep;t.anisotropy=4;return t};
 const d=mk(0),n=mk(1),m=new T.MeshPhongMaterial({map:d,side:T.DoubleSide});m.userData={d,n};WIN.push(m);return TXT[key]=m}

const tube=(g,pts,r,c)=>add(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),28,r,6,false),c,0,0,0);
function hullShape(a,b){const s=new T.Shape();s.moveTo(-b*.75,-a);s.quadraticCurveTo(-b,-a,-b,-a+3);s.lineTo(-b,a*.4);s.quadraticCurveTo(-b*.95,a*.85,0,a+5);s.quadraticCurveTo(b*.95,a*.85,b,a*.4);s.lineTo(b,-a+3);s.quadraticCurveTo(b,-a,b*.75,-a);
 const e=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false,curveSegments:20});e.rotateX(Math.PI/2);return e}
function flag(g,x,y,z){cyl(g,.1,5,0xdddddd,x,y+2.5,z);box(g,2.4,1.4,.08,0x0a7a47,x+1.3,y+4.2,z);ball(g,0xd81e2a,x+1.15,y+4.2,z,.4,.4,.1)}

// গ্রিন লাইন: দুই খোলের দ্রুতগামী ক্যাটামারান
function catamaran(g,s,col,len,wd,name){const a=len/2,b=wd/2,hull=hullShape(a,wd*.17);
 for(const e of[-1,1]){add(g,hull,col,e*b*.66,2.4,0).scale.set(1,2.2,1);add(g,hull,0x15803d,e*b*.66,.9,0).scale.set(1.03,.5,1.005)}
 box(g,wd,.7,len*.9,WHITE,0,2.7,-1);for(const e of[-1,1])box(g,.15,.3,len*.9,0xc1121f,e*(b+.05),2.95,-1);
 const l=len*.66,side=wallTex(Object.assign({},s,{win:'lux'}),l/3|0),W=M(0xeef0ec);
 const hall=new T.Mesh(new T.BoxGeometry(wd*.88,2.8,l),[side,side,W,W,W,side]);hall.position.set(0,4.6,-3);g.add(hall);
 box(g,wd*.96,.25,l+2,WHITE,0,6.1,-3);
 for(const e of[-1,1]){tube(g,[[e*wd*.47,7.2,-3-l/2],[e*wd*.47,7.2,-3+l/2]],.07,0xc1121f);for(let z=-l/2;z<=l/2;z+=3)box(g,.09,1,.09,0xdddddd,e*wd*.47,6.7,-3+z)
  sign(g,name,len*.34,e*(wd*.44+.12),4.5,2,e*1.5708,'#f4f4f0','#14532d');sign(g,'GREEN LINE',len*.22,e*(wd*.44+.12),3.75,-len*.22,e*1.5708,'#f4f4f0','#15803d')}
 box(g,wd*.56,2,6,WHITE,0,7.2,l/2-9);box(g,wd*.58,.8,6.1,0x26333d,0,7.6,l/2-9);box(g,wd*.66,.25,7,WHITE,0,8.35,l/2-9);
 for(let z=-l/2;z<l/2-16;z+=5)box(g,2.2,.8,2.6,0xcfd4d6,(z%2?1:-1)*wd*.22,6.65,-3+z);
 sign(g,name,wd*.86,0,5.2,l/2-3+.15,0,'#f4f4f0','#14532d');flag(g,0,8.4,l/2-10);
 return 6.1}

function classic(g,s,col,len,wd,name){const a=len/2,b=wd/2,H=2.15,e=hullShape(a,b);
 const slab=(c,y,t,w,l)=>add(g,e,c,0,y,0).scale.set(w,t,l);
 slab(col,2.6,2,1,1);slab(s.low,.7,.8,.98,.99);slab(WHITE,2.9,.3,1.03,1.01);
 let front=0,lk=0;
 for(let k=0;k<s.decks;k++){const y=2.9+k*(H+.25),l=len*(.8-k*.018),z=-2-k*len*.006,side=wallTex(s,l/3.2|0),W=M(0xeef0ec);front=z+l/2;lk=l;
  const hall=new T.Mesh(new T.BoxGeometry(wd*.9,H,l),[side,side,W,W,W,side]);hall.position.set(0,y+H/2,z);g.add(hall);
  box(g,wd+.3,.25,l,WHITE,0,y+H+.12,z);
  // গোল সামনের বারান্দা
  add(g,new T.CylinderGeometry(b*.9,b*.9,H,20,1,true,-Math.PI/2,Math.PI),wallTex(s,5),0,y+H/2,front).scale.z=.6;
  add(g,new T.CylinderGeometry(b+.15,b+.15,.25,28),WHITE,0,y+H+.12,front).scale.z=.75;
  add(g,new T.TorusGeometry(b,.07,6,28,Math.PI),0xffffff,0,y+1.05,front).rotation.x=Math.PI/2;
  if(s.band&&k==s.decks-2){add(g,new T.CylinderGeometry(b+.22,b+.22,.7,28,1,true,-Math.PI/2,Math.PI),new T.MeshPhongMaterial({color:s.band,side:T.DoubleSide}),0,y+H-.1,front).scale.z=.76;
   for(const q of[-1,1]){box(g,.14,.7,len*.2,s.band,q*(b*.9+.18),y+H-.1,front-len*.1);if(s.band2)box(g,.16,.18,len*.24,s.band2,q*(b*.9+.2),y+H-.55,front-len*.12)}}
  crowd(g,-b*.55,b*.55,y,front+b*.55,front+b*.68,14)}
 const top=2.9+s.decks*(H+.25),deck=s.decks*(H+.25);
 for(const q of[-1,1]){const x=q*(b*.9+.28);
  // ঢেউ নকশা
  s.waves.forEach((c,n)=>{const z0=-len*.24+n*1.4,y0=3.3+n*.35,h=deck-1.4-n*.5;
   if(s.premium)for(let j=0;j<3;j++){const z=-len*.28+j*len*.2;tube(g,[[x,3.2,z],[x,3.2+h*.8,z+len*.07],[x,3.2+h,z+len*.11],[x,3.2+h*.8,z+len*.15],[x,3.2,z+len*.21]],.3,c);tube(g,[[x,3.2,z+.7],[x,3+h*.7,z+len*.105],[x,3.2,z+len*.2]],.1,GOLD)}
   else tube(g,[[x,y0,z0],[x,y0+h*.75,z0+len*.12],[x,y0+h*.9,z0+len*.2],[x,y0+h*.45,z0+len*.3],[x,y0+h*.75,z0+len*.4],[x,y0+h,z0+len*.46]],.34,c)});
  if(s.swirl)s.swirl.forEach((c,n)=>tube(g,[[x,4+n,front-len*.28],[x,5.4+n,front-len*.18],[x,4.4+n,front-len*.08],[x,6.2+n,front]],.24,c));
  if(s.slash)for(let n=0;n<2;n++)tube(g,[[x,3.2,front-len*.2+n*2.4],[x,top-1,front-len*.06+n*2.4]],.5-n*.2,s.slash);
  sign(g,name,len*.28,q*(b*.9+.42),top-1,front-len*.2,q*1.5708,'#f4f4f0',s.ink);
  sign(g,s.company||'ঢাকা - '+s.route+' - ঢাকা',len*.26,q*(b*.9+.42),3.9,-len*.1,q*1.5708,'#f4f4f0',s.ink);
  // ছাদের রেলিং
  tube(g,[[q*b,top+1,-2-lk/2],[q*b,top+1,front]],.07,0xffffff);for(let z=-2-lk/2;z<=front;z+=2.5)box(g,.08,1,.08,0xffffff,q*b,top+.5,z)}
 box(g,wd*.86,.08,lk,s.roof,0,top+.05,front-lk/2);
 // সারেং ঘর, এসি, লাইফ র‍্যাফট, ধোঁয়ার নল
 const wz=front-4;
 box(g,wd*.64,2,6,WHITE,0,top+1,wz);box(g,wd*.66,.8,6.1,0x26333d,0,top+1.3,wz);box(g,wd*.78,.25,7.2,WHITE,0,top+2.15,wz);
 for(let k=0;k<7;k++)box(g,1.5,.8,2,k%2?0xd5d9da:0x8fa9b5,(k%2?1:-1)*wd*.24,top+.45,-len*.24+k*2.6);
 for(const q of[-1,1]){cyl(g,.75,2.8,WHITE,q*b*.45,top+1.4,-len*.3);cyl(g,.8,.7,s.premium?GOLD:s.hull,q*b*.45,top+2.5,-len*.3);ball(g,0xe8641e,q*b*.72,top+.6,2,.5,.45,1.6)}
 crowd(g,-wd*.4,wd*.4,top,-2-lk/2+1,wz-5,s.premium?60:130);
 flag(g,0,top+2.2,wz);cyl(g,.08,4,0x222222,0,top+1.5+2,wz-2);box(g,2.6,.12,.12,0x222222,0,top+5,wz-2);
 sign(g,name,wd*.62,0,top+2.75,wz+3.65,0,'#f4f4f0',s.ink);
 sign(g,name,wd*.9,0,2.9+(H+.25)+.1,front+b*.75+.2,0,'#f4f4f0',s.ink);
 sign(g,'ঢাকা - '+D[dest][0]+' - ঢাকা',wd*.8,0,3.6,front+b*.62+.15,0,'#f4f4f0','#c1121f');
 sign(g,name,wd*.5,0,2.1,a+5.15,0,'#f4f4f0',s.ink);
 sign(g,'লঞ্চ কিং',wd*.8,0,1.6,-a-.15,Math.PI,'#f4f4f0','#a3262c');
 if(s.premium){for(const q of[-1,1]){tube(g,[[q*(b+.12),2.65,-a+2],[q*(b+.12),2.65,a*.4]],.16,GOLD);for(let z=-len*.34;z<len*.3;z+=3)ball(g,new T.MeshBasicMaterial({color:0xffd98a}),q*(b+.1),top+1.1,z,.18,.18,.18)}}
 return top}

launch=function(col,i,name){const s=SPEC[i]||SPEC[6],len=44+i*.8,wd=8+i*.12,g=new T.Group();g.userData.launch=1;
 const hull=col==null||col===cols[0]?s.hull:col;
 const top=(s.cat?catamaran:classic)(g,s,hull,len,wd,name);
 boatDetail(g,wd/2,len/2,top);g.scale.setScalar(.88+i*.022);sc.add(g);return g};

/* ===== লঞ্চ বাছাই স্ক্রিনে ছবি ===== */
const src=i=>'launch-'+String(i+1).padStart(2,'0')+'.jpg';
const css=document.createElement('style');css.textContent=`
#sph{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#0d1419;border-radius:12px}
#sph[hidden]{display:none}#si{z-index:2}
#shop #sv3{position:absolute;right:0;top:0;z-index:3}
#sc button img{display:block;width:100%;height:56px;object-fit:cover;border-radius:6px;margin-bottom:3px;pointer-events:none}
#shop #sc button.vip{border:2px solid #ffd35a;background:#4a3408}`;document.head.append(css);
const sv=$('sv'),list=$('sc'),photo=document.createElement('img'),toggle=document.createElement('button');
photo.id='sph';photo.alt='';toggle.id='sv3';sv.append(photo,toggle);
let three=false;
const view=()=>{photo.hidden=three||$('sp').children.length>0;toggle.textContent=photo.hidden?'📷 ছবি':'🚢 3D দেখুন'};
toggle.onclick=()=>{if($('sp').children.length){three=false;photo.hidden=false;toggle.textContent='🚢 3D দেখুন'}else{three=!three;view()}};
new MutationObserver(()=>{[...list.children].forEach((b,i)=>{const im=document.createElement('img');im.src=src(i);im.loading='lazy';b.prepend(im);
  if(SPEC[i].premium){b.classList.add('vip');b.append(' 👑 প্রিমিয়াম')}
  if(b.classList.contains('on')){photo.src=src(i);photo.alt=L[i].n}});view()}).observe(list,{childList:true});
view();
})();
