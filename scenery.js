// LAUNCH KING — পাহাড়, মেঘলা আকাশ ও ফেরিঘাটের দৃশ্য। সবই কোড দিয়ে তৈরি, বাইরের কোনো ছবি লাগে না।
(()=>{
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
// পাহাড়ের সারি: গোল বলয়ে উঁচু-নিচু চূড়া; নিচে কুয়াশা, চূড়ায় গাঢ় রং
function range(r,base,amp,phase,lowHex,highHex){const N=180,p=[],c=[],lo=new T.Color(lowHex),hi=new T.Color(highHex),mid=new T.Color();
 const h=i=>{const a=i%N/N*Math.PI*2;return base+amp*Math.max(0,.5+.34*Math.sin(a*5+phase)+.22*Math.sin(a*11+phase*2.3)+.12*Math.sin(a*29+phase*5)+.05*Math.sin(a*61))};
 const v=(i,y,col)=>{const a=i/N*Math.PI*2;p.push(Math.cos(a)*r,y,Math.sin(a)*r);c.push(col.r,col.g,col.b)};
 for(let i=0;i<N;i++){const a=h(i),b=h(i+1),ma=a*.55,mb=b*.55;mid.copy(lo).lerp(hi,.75);
  v(i,-8,lo);v(i+1,-8,lo);v(i+1,mb,mid);v(i,-8,lo);v(i+1,mb,mid);v(i,ma,mid);
  v(i,ma,mid);v(i+1,mb,mid);v(i+1,b,hi);v(i,ma,mid);v(i+1,b,hi);v(i,a,hi)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));
 const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false}));m.frustumCulled=false;return m}

/* ===== খেলার ভেতরে দূরের পাহাড় ===== */
let hills=[];
window.hillsBuild=()=>{seed=7;hills=[range(742,14,80,1.2,0xffffff,0xb4c2d4),range(718,8,48,4.1,0xffffff,0x8ea58c)];hills.forEach(h=>{h.userData.keep=1;sc.add(h)})};
window.hillsApply=sky=>{const n=G.vn==1,w=G.vw;hills.forEach((h,i)=>{h.visible=w!=2&&w!=4;h.material.color.set(sky).lerp(new T.Color(n?0x0b1428:0xffffff),n?.35:i?.12:.06)})};
window.hillsUpdate=()=>{for(const h of hills){h.position.x=G.x;h.position.z=G.z}};

/* ===== লঞ্চ বাছাই স্ক্রিন: ফেরিঘাট ===== */
const SKY_H='#c9dcea';
function canvasTex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return new T.CanvasTexture(c)}
function skyDome(){const t=canvasTex(2048,1024,x=>{
  const g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,'#2f6fb5');g.addColorStop(.6,'#6fa6d6');g.addColorStop(.86,'#a9c9e4');g.addColorStop(1,SKY_H);x.fillStyle=g;x.fillRect(0,0,2048,512);x.fillStyle=SKY_H;x.fillRect(0,512,2048,512);
  const puff=(cx,cy,r,col,a)=>{const q=x.createRadialGradient(cx,cy,r*.15,cx,cy,r);q.addColorStop(0,`rgba(${col},${a})`);q.addColorStop(1,`rgba(${col},0)`);x.fillStyle=q;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()};
  // স্তূপ মেঘ: নিচে ছায়া, ওপরে সাদা
  for(let k=0;k<46;k++){const cx=rnd()*2048,base=385+rnd()*85,w=45+rnd()*110,s=.5+(base-300)/300;
   for(let i=0;i<16;i++){const px=cx+(rnd()-.5)*w*1.7,r=(9+rnd()*24)*s;puff(px,base+5,r,'140,160,190',.35)}
   for(let i=0;i<34;i++){const px=cx+(rnd()-.5)*w*1.6,e=1-Math.abs(px-cx)/w,r=(8+rnd()*22*Math.max(.2,e))*s;puff(px,base-rnd()*34*e*s,r,'255,255,255',.6)}}
  for(let k=0;k<90;k++)puff(rnd()*2048,90+rnd()*270,14+rnd()*38,'255,255,255',.16)});
 const m=new T.Mesh(new T.SphereGeometry(1000,32,20),new T.MeshBasicMaterial({map:t,side:T.BackSide,fog:false,depthWrite:false}));m.renderOrder=-1;return m}
let waterT=null;
function river(){waterT=canvasTex(256,256,x=>{x.fillStyle='#5b7f86';x.fillRect(0,0,256,256);
  for(let k=0;k<650;k++){const px=rnd()*256,py=rnd()*256,l=6+rnd()*16;x.strokeStyle=k%3?'rgba(190,215,218,.3)':'rgba(30,62,72,.35)';x.lineWidth=1+rnd()*1.4;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+l/2,py-2.5,px+l,py);x.stroke()}});
 waterT.wrapS=waterT.wrapT=T.RepeatWrapping;waterT.repeat.set(36,36);waterT.anisotropy=4;
 const m=new T.Mesh(new T.PlaneGeometry(1900,1900),new T.MeshBasicMaterial({map:waterT}));m.rotation.x=-Math.PI/2;return m}

const mat={},lam=c=>mat[c]||(mat[c]=new T.MeshLambertMaterial({color:c}));
const put=(p,geo,c,x,y,z)=>{const o=new T.Mesh(geo,c.isMaterial?c:lam(c));o.position.set(x,y,z);p.add(o);return o};
const bx=(p,w,h,d,c,x,y,z)=>put(p,new T.BoxGeometry(w,h,d),c,x,y,z);
const post=(p,r,h,c,x,y,z)=>put(p,new T.CylinderGeometry(r,r,h,6),c,x,y,z);
function gable(p,w,h,d,c,x,y,z){const s=new T.Shape();s.moveTo(-d/2,0);s.lineTo(0,h);s.lineTo(d/2,0);const g=new T.ExtrudeGeometry(s,{depth:w,bevelEnabled:false});g.translate(0,0,-w/2);g.rotateY(Math.PI/2);return put(p,g,c,x,y,z)}
const BLOB=new T.IcosahedronGeometry(1,1),PEOPLE=[0xc93c4a,0x3567c9,0xf4b62c,0x1fa79a,0xf4f4f0,0x7b3fa0];
function tree(p,x,y,z,s){if(rnd()<.35){post(p,.3*s,9*s,0x7a6248,x,y+4.5*s,z);for(let i=0;i<7;i++){const a=i*.9,f=put(p,BLOB,0x3f7a32,x+Math.cos(a)*1.9*s,y+9*s-.4*s,z+Math.sin(a)*1.9*s);f.scale.set(2.4*s,.22*s,.6*s);f.rotation.y=-a}}
 else{post(p,.35*s,3*s,0x5a4632,x,y+1.5*s,z);for(let i=0;i<3;i++){const o=put(p,BLOB,[0x3d6b2c,0x4c7f33,0x35602a][i],x+(rnd()-.5)*2.6*s,y+(3.6+rnd()*1.6)*s,z+(rnd()-.5)*2*s);o.scale.setScalar((1.6+rnd()*1.2)*s)}}}
function man(p,x,y,z){post(p,.38,1.5,PEOPLE[rnd()*6|0],x,y+.9,z);put(p,BLOB,0x9a6a48,x,y+2,z).scale.setScalar(.36)}
const signs=(text,w,h,bg,fg)=>new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:canvasTex(1024,Math.round(1024*h/w),x=>{const H=x.canvas.height;x.fillStyle=bg;x.fillRect(0,0,1024,H);x.fillStyle=fg;x.font='700 '+H*.62+'px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(text,512,H*.54,980)})}));

// ঘাট: z ঋণাত্মক দিকে (লঞ্চের পেছনে), পানির উচ্চতা y=0
function ghatGroup(){const g=new T.Group(),F=-62;
 // পন্টুন ও টায়ার
 bx(g,150,2.2,10,0x8b2f28,0,.7,F);bx(g,150.4,.35,10.4,0x9a9d9c,0,1.95,F);
 const tyre=new T.TorusGeometry(1,.38,6,10);for(let x=-72;x<=72;x+=7)put(g,tyre,0x17191a,x,.9,F+5.2);
 for(let x=-70;x<=70;x+=10){post(g,.4,1.1,0xf4b62c,x,2.6,F+4);bx(g,10,.12,.12,0xdddddd,x,3.5,F-4.6);post(g,.12,1.4,0xdddddd,x,2.8,F-4.6)}
 // ছাউনি
 for(const[x,w,c]of[[-46,44,0x2f8f5a],[46,44,0x2563a8]]){for(let i=-w/2;i<=w/2;i+=w/5){post(g,.22,5,0xdddddd,x+i,4.6,F-3);post(g,.22,5,0xdddddd,x+i,4.6,F+2)}gable(g,w+2,2.2,9,c,x,7,F-.5)}
 // সংযোগ সেতু, সিঁড়ি ও বাঁধ
 bx(g,9,.6,16,0x8d9296,0,2.4,F-13);for(const e of[-4.3,4.3])bx(g,.25,1.3,16,0xf4b62c,e,3.3,F-13);
 for(let k=0;k<5;k++)bx(g,240,1,3,k%2?0xb9ab8c:0xa89a7c,0,.3+k*.65,F-19-k*2.6);
 bx(g,420,3.4,70,0x9d947f,0,1.6,F-66);bx(g,420,.3,70,0x6f8a48,0,3.4,F-66);bx(g,130,.2,22,0xb8ab90,0,3.65,F-42);
 // টার্মিনাল ভবন
 const Z=F-50;bx(g,56,11,12,0xe8e0cc,0,9,Z);bx(g,58,.9,13.6,0xb5463a,0,14.8,Z);bx(g,58,.5,14,0xf4f4f0,0,9.2,Z+.3);
 for(let x=-24;x<=24;x+=6){for(const y of[6.4,11.9])bx(g,3,3,.2,0x2b4a5c,x,y,Z+6.1);post(g,.35,5.6,0xf4f4f0,x+3,6.5,Z+7)}
 gable(g,26,4,13,0x2f7d5a,0,15.2,Z);
 const s1=signs('লঞ্চ ঘাট',26,3.2,'#0b2947','#ffffff');s1.position.set(0,10.6,Z+7.4);g.add(s1);
 // দুই পাশের দোকান, বাড়ি ও গাছ
 const wall=[0xd8c3a0,0xb5654d,0x9bb3b8,0xe6e0d0,0xc9a24a],tin=[0x8d9296,0xa8452f,0x2a6f8a,0x7a8a52];
 for(const e of[-1,1])for(let k=0;k<9;k++){const x=e*(40+k*17+rnd()*4),z=F-36-rnd()*22,h=4+rnd()*5,w=9+rnd()*5;bx(g,w,h,8,wall[(k+(e>0?2:0))%5],x,3.5+h/2,z);gable(g,w+1,2.4,9.6,tin[k%4],x,3.5+h,z);for(let q=-1;q<=1;q++)bx(g,1.6,2,.15,0x33505e,x+q*w*.3,3.5+h*.5,z+4.05)}
 for(let k=0;k<70;k++){const x=rnd()*400-200;tree(g,x,3.5,F-62-rnd()*30,.8+rnd()*.6)}
 for(let k=0;k<16;k++){const e=k%2?1:-1;tree(g,e*(32+rnd()*150),3.6,F-27-rnd()*6,.6+rnd()*.35)}
 for(let k=0;k<70;k++)man(g,rnd()*120-60,k%3?2.1:3.7,k%3?F-3+rnd()*6:F-34-rnd()*8);
 // নৌকা
 for(const[x,z,ry]of[[-96,-44,.5],[100,-36,-.9],[-84,-8,1.9],[118,-66,1.2]]){const b=new T.Group();b.position.set(x,0,z);b.rotation.y=ry;g.add(b);bx(b,3,1,9,0x5a3a22,0,.5,0);for(const e of[-1,1]){const c=put(b,new T.ConeGeometry(1.6,4,4),0x5a3a22,0,.8,e*6);c.rotation.x=e*1.4;c.scale.z=.35}man(b,0,.4,2);bx(b,2.4,1.3,3,0x8a6a3a,0,1.6,-1)}
 return g}
// একই রঙের সব টুকরো এক mesh-এ জোড়া (মোবাইলে draw call কম)
window.showroom=(scene,cam)=>{seed=11;cam.far=2400;cam.updateProjectionMatrix();
 const root=new T.Group();root.add(skyDome(),river());
 for(const[r,base,amp,ph,lo,hi]of[[940,30,88,.7,0xc6d8e6,0x7f9cbe],[780,12,62,2.9,0xbccfd8,0x5f8397],[560,3,28,5.2,0x9db5a8,0x456c50]])root.add(range(r,base,amp,ph,lo,hi));
 // ওপারের গাছের সারি
 const far=new T.Group();for(let i=0;i<260;i++){const a=i/260*Math.PI*2,r=430+rnd()*40;if(Math.sin(a)<-.93)continue;const o=put(far,BLOB,[0x4f6e48,0x5b7a4c,0x476440][i%3],Math.cos(a)*r,3,Math.sin(a)*r);o.scale.set(9+rnd()*6,5+rnd()*5,9+rnd()*6)}
 mergeStatic(far);root.add(far);
 const ghat=ghatGroup();mergeStatic(ghat);root.add(ghat);
 scene.userData.env=root;scene.add(root)};
window.showroomWater=(scene,y)=>{if(scene.userData.env)scene.userData.env.position.y=y};
window.showroomTick=()=>{if(waterT){const t=performance.now()/1000;waterT.offset.set(t*.006%1,t*.012%1)}};

const css=document.createElement('style');css.textContent=`#shop{background:${SKY_H}!important}
#sv{touch-action:none}#sv canvas{position:fixed!important;inset:0!important;width:100%!important;height:100%!important;z-index:-1}
#sm{background:#101820b8;border-radius:10px;padding:5px 14px}`;
document.head.append(css);
})();
