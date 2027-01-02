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
// ২১টি রেফারেন্স ছবির আলাদা hull proportion: একই বেস নৌকা কপি নয়।
const PROFILE=[
 [1.00,1.00],[1.04,1.03],[1.02,1.05],[1.06,1.02],[1.03,1.06],
 [1.00,1.02],[1.05,1.00],[1.02,1.04],[1.06,1.05],[1.03,1.02],
 [1.01,1.06],[1.05,1.03],[1.04,1.00],[1.07,1.04],[1.02,1.01],
 [1.06,1.06],[1.03,1.05],[1.08,1.01],[1.04,1.03],[1.00,1.04],[1.02,1.08]
];
SPEC.forEach((s,i)=>{s.lenScale=PROFILE[i][0];s.widthScale=PROFILE[i][1];s.nose=1.08+(i%4)*.045;s.bow=.69+(i%3)*.015});
SPEC.forEach((s,i)=>L[i].d=s.cat?1:s.decks); // তালিকায় ডেক সংখ্যা মডেলের সাথে মিলবে
for(let i=LOOK.length;i<L.length;i++)LOOK.push([NAVY,GOLD,'#14315c',0,1]);

// বাইরের ডিজাইন: আপলোড করা launch_3d_model.glb-এর রং ও সাজ
const REF={hull:0x186985,band:0x147791,red:0xbe2330,blue:0x1e78a0,white:0xeef0ec,deck:0xf4f4f0,roof:0xdce4e1,rail:0x285966,post:0xe1e7e2,vent:0xbecac7,mast:0x414b4e,ink:'#14566e'};
// সব জানালার কাচ একটিই material; রাতে আলো জ্বলে
const GLASS=new T.MeshBasicMaterial({color:0x25414c}),BRIDGE=new T.MeshBasicMaterial({color:0x305b69});
setInterval(()=>{const n=typeof G=='object'&&G&&G.vn==1&&$('game').style.display=='block';GLASS.color.setHex(n?0xffd48a:0x25414c);BRIDGE.color.setHex(n?0x6f8f9a:0x305b69)},500);

const tube=(g,pts,r,c,n=20)=>add(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),n,r,4,false),c,0,0,0);
function hullShape(a,b){const s=new T.Shape();s.moveTo(-b*.75,-a);s.quadraticCurveTo(-b,-a,-b,-a+3);s.lineTo(-b,a*.4);s.quadraticCurveTo(-b*.95,a*.85,0,a+5);s.quadraticCurveTo(b*.95,a*.85,b,a*.4);s.lineTo(b,-a+3);s.quadraticCurveTo(b,-a,b*.75,-a);return s}
function slabGeo(shape){const e=new T.ExtrudeGeometry(shape,{depth:1,bevelEnabled:false,curveSegments:10});e.rotateX(Math.PI/2);return e}
// নিচের দিকে সরু খোল: ডেকের রেখা থেকে জলরেখা পর্যন্ত। levels = [উচ্চতা, চওড়ার অনুপাত, লম্বার অনুপাত]
function loft(g,outline,color,levels,cap){const p=[],n=outline.length;
 const v=(i,l)=>[outline[i%n].x*l[1],l[0],outline[i%n].y*l[2]];
 for(let k=1;k<levels.length;k++)for(let i=0;i<n;i++){const A=v(i,levels[k-1]),B=v(i+1,levels[k-1]),C=v(i+1,levels[k]),D=v(i,levels[k]);p.push(...A,...C,...B,...A,...D,...C)}
 if(cap){const l=levels[levels.length-1];for(const t of T.ShapeUtils.triangulateShape(outline,[])){const q=t.map(i=>v(i,l));p.push(...q[0],...q[2],...q[1])}}
 // মুখ বাইরের দিকে রাখা
 let area=0;for(let i=0;i<n;i++){const A=outline[i],B=outline[(i+1)%n];area+=A.x*B.y-B.x*A.y}
 const flip=(area<0)!==(levels[levels.length-1][0]<levels[0][0]);
 if(flip)for(let i=0;i<p.length;i+=9)for(let j=0;j<3;j++){const t=p[i+3+j];p[i+3+j]=p[i+6+j];p[i+6+j]=t}
 const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(p,3));q.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.length/3*2),2));q.computeVertexNormals();
 return add(g,q,color,0,0,0)}
// গোল সামনের অংশসহ কেবিন/মেঝের আকার (z: পেছন z0 থেকে সামনে z1)
function deckShape(w,z0,z1,nose){const s=new T.Shape();s.moveTo(-w,z0);s.lineTo(-w,z1-nose);s.quadraticCurveTo(-w,z1,0,z1);s.quadraticCurveTo(w,z1,w,z1-nose);s.lineTo(w,z0);s.lineTo(-w,z0);return s}
const nosePt=(w,z1,nose,t)=>{const u=1-t;return t<=1?[-w*u*u,z1-nose*t*t]:[w*(t-1)*(t-1),z1-nose*(2-t)*(2-t)]};
function flag(g,x,y,z){cyl(g,.08,2.6,REF.mast,x,y+1.3,z);box(g,2,1.2,.08,0x0a7a47,x+1.1,y+2,z);ball(g,0xd81e2a,x+.95,y+2,z,.35,.35,.1)}

// একটি তলা: সাদা কেবিন, জানালা ও চৌকাঠ, বারান্দার রেলিং, ওপরে মেঝের কিনারা
function deckLevel(g,w,y,H,z0,z1,nose,trim){
 const put=(shape,c,yy,h)=>add(g,slabGeo(shape),c,0,yy,0).scale.y=h;
 const cw=w-.45,cz1=z1-1;
 put(deckShape(cw,z0+.3,cz1,nose),REF.white,y+H-.22,H-.22);
 put(deckShape(w+.12,z0-.1,z1+.1,nose),REF.deck,y+H,.22);
 const pane=new T.PlaneGeometry(.9,1.25);
 const win=(x,z,ry)=>{add(g,pane,GLASS,x,y+1.15,z).rotation.y=ry};
 const len=cz1-nose-z0-1.4,n=Math.max(1,len/1.7|0),step=len/n;
 for(const e of[-1,1]){for(let k=0;k<n;k++){const z=z0+1+step*(k+.5),x=e*(cw+.045);win(x,z,e*1.5708);
   // প্রতিটি জানালার গাঢ় অ্যালুমিনিয়াম ফ্রেম ও মাঝের সরু মুলিয়ন
   box(g,.09,1.43,1.08,REF.rail,e*(cw+.075),y+1.15,z);
   box(g,.12,1.23,.055,REF.post,e*(cw+.13),y+1.15,z);
   box(g,.12,.055,1.02,REF.post,e*(cw+.13),y+1.15,z);
   box(g,.14,.1,1.1,REF.deck,e*(cw+.07),y+.47,z)}
  // ডেকের দুই স্তরের নিরাপত্তা রেলিং
  box(g,.09,.09,z1-nose-z0,REF.rail,e*w,y+.9,(z0+z1-nose)/2);
  box(g,.07,.07,z1-nose-z0,REF.post,e*w,y+.48,(z0+z1-nose)/2);
  for(let z=z0;z<z1-nose;z+=1.35)box(g,.075,.9,.075,REF.post,e*w,y+.45,z);
  box(g,.1,.16,z1-nose-z0,trim,e*(w+.14),y+H-.12,(z0+z1-nose)/2);
  // লাইফবয়া: প্রতি ডেকে দুই পাশে দৃশ্যমান নিরাপত্তা সরঞ্জাম
  for(const z of[z0+3,z1-nose-2]){const ring=new T.Mesh(new T.TorusGeometry(.34,.085,8,18),new T.MeshStandardMaterial({color:0xd52d28,roughness:.72}));ring.position.set(e*(w+.18),y+1.55,z);ring.rotation.y=e*Math.PI/2;g.add(ring)}}
 // সামনের গোল বারান্দা
 const rail=[];for(let k=0;k<=12;k++){const[x,z]=nosePt(w,z1,nose,k/6);rail.push([x,y+.9,z]);if(k%2==0)box(g,.08,.9,.08,REF.post,x,y+.45,z)}
 tube(g,rail,.06,REF.rail,24);tube(g,rail.map(p=>[p[0]*1.02,y+H-.12,p[2]+.08]),.08,trim,24);
 for(let k=1;k<8;k++){const t=k/4,[x,z]=nosePt(cw,cz1,nose,t),[x2,z2]=nosePt(cw,cz1,nose,t+.01),ry=Math.atan2(-(z2-z),x2-x);win(x+Math.sin(ry)*.04,z+Math.cos(ry)*.04,ry)}
 // পেছনের জানালা
 for(let k=0;k<4;k++)win((k-1.5)*cw*.44,z0+.27,Math.PI)}

// ছাদ: রেলিং, ব্রিজ, কাচ, ক্যানোপি, ভেন্টিলেটর, মাস্তুল
function roofWorks(g,w,top,z0,z1,nose,name,premium,roofColor=REF.roof){
 const accent=premium?0xd4a32a:REF.red;
 box(g,w*1.9,.25,z1-nose-z0,roofColor,0,top+.1,(z0+z1-nose)/2);
 for(const e of[-1,1]){box(g,.09,.09,z1-nose-z0,REF.rail,e*w,top+1,(z0+z1-nose)/2);for(let z=z0;z<z1-nose;z+=2.4)box(g,.08,1,.08,REF.post,e*w,top+.5,z)}
 box(g,w*2,.09,.09,REF.rail,0,top+1,z0);
 const bl=Math.min(9,(z1-z0)*.24),bz=z1-nose-bl/2-.3,bw=w*.82;
 add(g,slabGeo(deckShape(bw,bz-bl/2,bz+bl/2,1.6)),REF.white,0,top+2.5,0).scale.y=2.3;
 box(g,bw*1.3,1.15,.12,BRIDGE,0,top+1.65,bz+bl/2+.02);
 for(const e of[-1,1])box(g,.12,1,bl-2.4,BRIDGE,e*(bw+.02),top+1.65,bz-.4);
 add(g,slabGeo(deckShape(bw+.5,bz-bl/2-.7,bz+bl/2+.9,2)),REF.deck,0,top+2.85,0).scale.y=.35;
 sign(g,name,bw*1.5,0,top+.68,bz+bl/2+.12,0,'#f4f4f0',REF.ink);
 const vz=(bz-bl/2-z0);for(let k=0;k<3;k++){const z=z0+vz*(.2+k*.27);box(g,1.5,.75,2,REF.vent,0,top+.6,z);box(g,1.7,.14,2.2,REF.deck,0,top+1.05,z)}
 for(const e of[-1,1]){cyl(g,.55,1.9,REF.white,e*w*.55,top+1.15,z0+vz*.12);cyl(g,.6,.55,premium?accent:REF.band,e*w*.55,top+2,z0+vz*.12);ball(g,0xe8641e,e*w*.7,top+.55,z0+vz*.62,.45,.4,1.4)}
 const mz=z0+vz*.38;cyl(g,.11,5,REF.mast,w*.35,top+2.6,mz);box(g,3,.11,.11,REF.mast,w*.35,top+4.5,mz);box(g,2,.09,.09,REF.mast,w*.35,top+3.7,mz);
 flag(g,0,top+2.85,bz-1);
 return vz}
// দুই পাশের বাঁকানো আর্চ (লাল - নীল - লাল)
function arches(g,x,top,a){
 for(const e of[-1,1])[[.14,.68,top-.5,REF.red],[.04,.5,top-2,REF.blue],[.34,.73,top-1.4,REF.red]].forEach(([s,f,peak,c],j)=>{
  const pts=[];for(let k=0;k<=8;k++){const t=k/8;pts.push([e*(x+.24+j*.05),2.8+(peak-2.8)*Math.sin(Math.PI*(.06+t*.88)),a*(s+(f-s)*t)])}
  tube(g,pts,.11,c,18)})}
// খোল: নীলচে-সবুজ খোল, লাল-সাদা-নীল তিন দাগ
function hullBody(g,a,b,col,s){
 const o=hullShape(a,b).getPoints(8);if(o[0].distanceTo(o[o.length-1])<.01)o.pop();
 const at=y=>{const t=(2.6-y)/2.2;return[y,1-.2*t,1-.05*t]},grow=(y,k)=>{const l=at(y);return[y,l[1]*k,l[2]*1.003]};
 loft(g,o,col,[at(2.6),at(1.4),at(.4)],true);
 // প্রতিটি জাহাজের নিজস্ব নিচের রং ও সাইড-ব্যান্ড; ছবির লিভারি অনুযায়ী।
 const lower=s.low||0x8f2226,mid=s.band2||REF.deck,upper=s.band||REF.blue;
 for(const[y0,y1,c]of[[2.12,2.34,s.premium?0xd4a32a:lower],[1.82,1.98,mid],[1.42,1.62,upper]])loft(g,o,c,[grow(y1,1.018),grow(y0,1.018)]);
 add(g,slabGeo(hullShape(a,b)),REF.deck,0,2.9,0).scale.set(1.025,.3,1.008);
 return o}
// সামনের খোলা ডেকের রেলিং
function bowRail(g,o,zf){const front=o.filter(p=>p.y>zf-1).sort((p,q)=>Math.atan2(p.y-zf,p.x)-Math.atan2(q.y-zf,q.x));
 tube(g,front.map(p=>[p.x,3.85,p.y]),.07,REF.post,30);front.forEach((p,i)=>{if(i%2==0)box(g,.09,.95,.09,REF.post,p.x,3.37,p.y)});
 const end=front.reduce((m,p)=>p.y>m.y?p:m);box(g,1.8,.55,.3,REF.deck,0,3.2,end.y-.8)}

// গ্রিন লাইন: আগের মতোই দুই খোলের ক্যাটামারান, নতুন রং ও সাজ
function catamaran(g,s,col,len,wd,name){const a=len/2,b=wd/2,o=hullShape(a,wd*.17).getPoints(8);if(o[0].distanceTo(o[o.length-1])<.01)o.pop();
 for(const e of[-1,1]){const h=new T.Group();h.position.x=e*b*.66;g.add(h);
  loft(h,o,col,[[2.5,1,1],[.2,.72,.96]],true);
  loft(h,o,REF.red,[[2.15,1.01,1.002],[1.92,.98,1]]);loft(h,o,REF.deck,[[1.7,.96,.996],[1.52,.94,.994]])}
 box(g,wd,.5,len*.88,REF.deck,0,2.65,-1.5);for(const e of[-1,1])box(g,.15,.3,len*.88,REF.band,e*(b+.05),2.65,-1.5);
 const z0=-a+2,z1=a*.52,top=6.1;
 deckLevel(g,b*.98,2.9,top-2.9,z0,z1,b*(s.nose||1.1),s.band||REF.band);
 arches(g,b*.98,top,a);
 roofWorks(g,b*.94,top,z0,z1,b*(s.nose||1.1),name,false,s.roof||REF.roof);
 for(const e of[-1,1]){sign(g,name,len*.3,e*(b+.16),2.65,-len*.16,e*1.5708,'#f4f4f0',REF.ink);box(g,.09,.09,a-z1,REF.rail,e*b*.95,3.85,(z1+a-1)/2);for(let z=z1;z<a-1;z+=2)box(g,.08,.9,.08,REF.post,e*b*.95,3.35,z)}
 sign(g,'লঞ্চ কিং',wd*.7,0,3.9,z0+.2,Math.PI,'#f4f4f0','#a3262c');
 return top}

function classic(g,s,col,len,wd,name){const a=len/2,b=wd/2,H=2.4,top=2.9+s.decks*H,zf=a*(s.bow||.72);
 const o=hullBody(g,a,b,col,s);
 const nose=b*(s.nose||1.15);
 for(let k=0;k<s.decks;k++)deckLevel(g,b*(1-k*.025),2.9+k*H,H,-a+.7+k*.75,zf-k*1.25,nose,s.band|| (s.premium?0xd4a32a:REF.band));
 const rw=b*(1-(s.decks-1)*.025),rz0=-a+.7+(s.decks-1)*.75,rz1=zf-(s.decks-1)*1.25;
 arches(g,b,top,a);
 const vz=roofWorks(g,rw,top,rz0,rz1,nose,name,s.premium,s.roof||REF.roof);
 bowRail(g,o,zf);
 // পেছনের ট্রান্সম
 box(g,wd*.8,1.9,.6,REF.deck,0,2.2,-a-.05);
 crowd(g,-b*.55,b*.55,2.9,zf+.6,a*.93,36);
 crowd(g,-rw*.75,-rw*.28,top+.2,rz0+1,rz0+vz-1,s.premium?16:30);crowd(g,rw*.28,rw*.75,top+.2,rz0+1,rz0+vz-1,s.premium?16:30);
 for(const e of[-1,1]){const y=1.55,x=b*.93+.12;sign(g,name,len*.26,e*x,y,-len*.06,e*1.5708,'#f4f4f0',REF.ink)}
 sign(g,'লঞ্চ কিং',wd*.7,0,2.3,-a-.37,Math.PI,'#f4f4f0','#a3262c');
 return top}

// বাছাই স্ক্রিনে লঞ্চ একটু বড়, আর ঘাটের পানির উচ্চতা মিলিয়ে রাখা
function onWater(g){setTimeout(()=>{const w=g.parent;if(!w)return;const k=1.12;w.scale.setScalar(k);w.position.multiplyScalar(k);
 mergeStatic(g);if(w.parent&&window.showroomWater){w.updateMatrixWorld(true);window.showroomWater(w.parent,g.localToWorld(new T.Vector3(0,.65,0)).y)}},0)}

launch=function(col,i,name){const s=SPEC[i]||SPEC[6],len=(44+i*.8)*(s.lenScale||1),wd=(8+i*.12)*(s.widthScale||1),g=new T.Group();g.userData.launch=1;
 const hull=col==null||col===cols[0]?(s.hull||REF.hull):col;
 const top=(s.cat?catamaran:classic)(g,s,hull,len,wd,name);
 boatDetail(g,wd/2,len/2,top);g.scale.setScalar(.88+i*.022);sc.add(g);if($('gar').classList.contains('show'))onWater(g);return g};

/* ===== প্রিমিয়াম কার্ড ===== */
// নোট: মডেলগুলো procedural 3D reconstruction; একক ছবির photogrammetry scan নয়।
const css=document.createElement('style');css.textContent='#shop #sc button.vip{border:2px solid #ffd35a;background:#4a3408}';document.head.append(css);
const list=$('sc');
new MutationObserver(()=>{[...list.children].forEach((b,i)=>{if(SPEC[i].premium){b.classList.add('vip');b.append(' 👑 প্রিমিয়াম')}})}).observe(list,{childList:true});
})();
