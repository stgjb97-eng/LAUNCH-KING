// LAUNCH KING — বাংলাদেশি নদীপথের পরিবেশ, পারফরম্যান্স ও শব্দ।
// game.js এর পরে লোড হয়। সব মডেল ও শব্দ কোড দিয়ে তৈরি, বাইরের কোনো asset লাগে না।

/* ===== ১. স্থির বস্তু একত্র করা (draw call কমানো) ===== */
// একই material-এর সব স্থির mesh একটি geometry-তে জোড়া হয়। chunk দিলে এলাকা অনুযায়ী ভাগ হয়।
function mergeStatic(root,chunk){
  root.updateMatrixWorld(true);
  const inv=new T.Matrix4().copy(root.matrixWorld).invert(),buckets=new Map(),done=[],mx=new T.Matrix4(),nm=new T.Matrix3(),v=new T.Vector3();
  const visit=o=>{
    if(o!==root&&(o.userData.keep||o.userData.launch||o.userData.ghat))return;
    for(const c of o.children)visit(c);
    if(!o.isMesh||o.isInstancedMesh||o===water||!o.visible)return;
    const mats_=[].concat(o.material);if(mats_.some(m=>m.transparent||m.isShaderMaterial))return;
    mx.multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(mx);done.push(o);
    const g=o.geometry,P_=g.attributes.position,N_=g.attributes.normal,U_=g.attributes.uv,C_=g.attributes.color,I=g.index;
    const total=I?I.count:P_.count,groups=Array.isArray(o.material)?g.groups:[{start:0,count:total,materialIndex:0}];
    const key=chunk?Math.floor(o.matrixWorld.elements[12]/chunk)+','+Math.floor(o.matrixWorld.elements[14]/chunk):'';
    for(const gr of groups){
      const m=mats_[gr.materialIndex]||mats_[0],id=m.uuid+key;
      let b=buckets.get(id);if(!b)buckets.set(id,b={m,p:[],n:[],u:[],c:[],i:[]});
      const remap=new Map();
      for(let k=gr.start;k<gr.start+gr.count&&k<total;k++){
        const s=I?I.getX(k):k;let d=remap.get(s);
        if(d===undefined){d=b.p.length/3;remap.set(s,d);
          v.fromBufferAttribute(P_,s).applyMatrix4(mx);b.p.push(v.x,v.y,v.z);
          v.fromBufferAttribute(N_,s).applyMatrix3(nm).normalize();b.n.push(v.x,v.y,v.z);
          b.u.push(U_?U_.getX(s):0,U_?U_.getY(s):0);
          if(m.vertexColors)b.c.push(C_?C_.getX(s):1,C_?C_.getY(s):1,C_?C_.getZ(s):1)}
        b.i.push(d)}}};
  visit(root);
  for(const o of done){if(o.children.length){o.visible=true;o.geometry=new T.BufferGeometry()}else o.parent.remove(o)}
  for(const b of buckets.values()){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.u,2));
    if(b.c.length)g.setAttribute('color',new T.Float32BufferAttribute(b.c,3));
    g.setIndex(b.i);g.computeBoundingSphere();root.add(new T.Mesh(g,b.m))}
}
// দূরের (কুয়াশার আড়ালের) বস্তু আঁকা বন্ধ রাখা
let CULL=[];
function cullAdd(o){o.updateMatrixWorld(true);const s=new T.Box3().setFromObject(o).getBoundingSphere(new T.Sphere());
  CULL.push({o,dx:s.center.x-o.position.x,dz:s.center.z-o.position.z,r:s.radius})}
function cullUpdate(){const far=sc.fog.far+30;for(const c of CULL)c.o.visible=Math.hypot(c.o.position.x+c.dx-G.x,c.o.position.z+c.dz-G.z)-c.r<far}
function optimiseScene(){
  CULL=[];
  const groups=sc.children.filter(o=>o.userData.ghat||o.userData.launch);
  for(const g of groups)mergeStatic(g);
  mergeStatic(sc,260);
  for(const o of sc.children)if(o!==water&&(o.userData.ghat||o.userData.launch||(o.isMesh&&!o.isInstancedMesh&&!o.material.transparent))&&o!==me)cullAdd(o);
}

/* ===== ২. প্রাকৃতিক তীর: কাদা, বালু, ঘাস ===== */
let shoreM=null;
function island(x,z,r){
  if(!shoreM)shoreM=new T.MeshPhongMaterial({vertexColors:true,shininess:4,specular:0x080806});
  const SEGS=28,ph=R()*7,ph2=R()*7,
    // [ব্যাসার্ধের অনুপাত, অতিরিক্ত, উচ্চতা, রং]
    rings=[[0,0,1.25,0x3f5a30],[.55,0,1.18,0x46602f],[.88,0,1,0x506a38],[.97,0,.8,0x585a3c],[1,1.2,.35,0x6a5f46],[1,2.6,.05,0x4d4230],[1,4.2,-.9,0x3a3226]],
    p=[],c=[],idx=[],col=new T.Color();
  rings.forEach(([k,add_,y,hex],j)=>{for(let i=0;i<=SEGS;i++){const a=i%SEGS/SEGS*Math.PI*2,
      wob=1+(j>2?.07*Math.sin(a*3+ph)+.05*Math.sin(a*7+ph2):0),d=(r*k+add_)*wob;
    p.push(Math.cos(a)*d,y,Math.sin(a)*d);col.set(hex).multiplyScalar(.9+.2*Math.abs(Math.sin(i%SEGS*12.9+j*4.1+ph)));c.push(col.r,col.g,col.b)}});
  for(let j=0;j<rings.length-1;j++)for(let i=0;i<SEGS;i++){const a=j*(SEGS+1)+i,b=a+SEGS+1;idx.push(a,a+1,b,a+1,b+1,b)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(idx);g.computeVertexNormals();
  add(sc,g,shoreM,x,0,z);
  // কাশফুল, নলখাগড়া, মাছ ধরার বাঁশের খুঁটি ও কচুরিপানা
  const at=(q,d)=>{const px=x+Math.cos(q)*d,pz=z+Math.sin(q)*d,key=(px/350|0)+','+(pz/350|0);C=chunks[key]||(chunks[key]={x:(px/350|0)*350,z:(pz/350|0)*350,core:{},hi:{},lo:{}});return[px,pz]};
  for(let k=0;k<r*DEN[Q]*.5;k++){const q=R()*7,[px,pz]=at(q,r*(.86+R()*.14)),kash=R()<.45;
    for(let i=0;i<4;i++){const ox=(R()-.5)*1.6,oz=(R()-.5)*1.6,h=1.1+R()*1.3;
      part('f',i%2?0x7c9a3e:0x93a64a,px+ox,.8+h/2,pz+oz,.14,h,.14,R()*3,(R()-.5)*.35,'hi');
      if(kash)part('s',0xe9e4d2,px+ox,.9+h,pz+oz,.14,.45,.14,0,(R()-.5)*.5,'hi')}}
  if(R()<.35){const q=R()*7;for(let i=0;i<7;i++){const[px,pz]=at(q+i*.035,r+3.4);part('t',0x8a7440,px,.7,pz,.09,2.4,.09,0,(R()-.5)*.2,'hi')}}
  for(let k=0;k<9*DEN[Q];k++){const q=R()*7,[px,pz]=at(q,r+4+R()*3);
    for(let i=0;i<6;i++){const lx=px+(R()-.5)*3.4,lz=pz+(R()-.5)*3.4,s=.45+R()*.4;part('h',[0x3d6b2c,0x527f33,0x6d9440][i%3],lx,.2,lz,s,s,s,R()*6,0,'hi')}
    if(R()<.3)part('s',0xa98bd0,px,.9,pz,.2,.35,.2,0,0,'hi')}
}

/* ===== ৩. গ্রামের টিনের ঘর, খড়ের গাদা, বাঁশের সাঁকো ===== */
let ROOFS=null,GABLE=null,HAY=null;
function gableGeo(){ // দোচালা ছাদ: একক মাপ, রিজ Z অক্ষ বরাবর
  const p=[[-.5,0,-.5],[.5,0,-.5],[0,1,-.5],[-.5,0,.5],[.5,0,.5],[0,1,.5]],f=[[0,3,5],[0,5,2],[1,2,5],[1,5,4],[0,2,1],[3,4,5]],a=[],u=[];
  for(const t of f)for(const i of t){a.push(...p[i]);u.push(p[i][2]+.5,p[i][1])}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.computeVertexNormals();return g}
function tinMats(){ // টিনের ঢেউ ও মরিচা
  return ['#a7afb3','#a4533a','#4d7890','#5f8466'].map(base=>new T.MeshPhongMaterial({shininess:45,specular:0x555555,map:tex(128,64,q=>{
    q.fillStyle=base;q.fillRect(0,0,128,64);for(let i=0;i<128;i+=6){q.fillStyle='#0003';q.fillRect(i,0,2,64);q.fillStyle='#fff3';q.fillRect(i+3,0,1,64)}
    for(let i=0;i<16;i++){q.fillStyle='#7a3b1c55';q.fillRect(R()*120,R()*56,3+R()*9,6+R()*22)}})}))}
function villageReset(){ROOFS=tinMats();GABLE=gableGeo();HAY=new T.ConeGeometry(1,1,10)}
function house(p,x,y,z,ry){
  const h=new T.Group(),w=4.6+R()*1.6,l=5.5+R()*3,wall=[0x9a7a55,0xa9b79c,0x7d97a8,0xc9b48a,0xb89a7a][R()*5|0],roof=ROOFS[R()*ROOFS.length|0];
  h.position.set(x,y,z);h.rotation.y=ry;p.add(h);
  box(h,w+2.4,.9,l+1,0x8a6a48,.9,.45,0); // মাটির ভিটা
  box(h,w,2.7,l,wall,0,2.25,0);
  const r=add(h,GABLE,roof,0,3.55,0);r.scale.set(w+1.5,2.1,l+1.2);
  const v=add(h,GABLE,roof,w/2+.9,3.05,0);v.scale.set(3,.6,l+.4); // বারান্দার চাল
  for(const q of[-l/2+.4,0,l/2-.4])cyl(h,.09,2.2,0x6b5230,w/2+2,2,q);
  box(h,.12,1.9,1.1,0x3b2a1c,w/2+.04,1.85,0);
  for(const q of[-l/3,l/3]){box(h,.12,.9,.9,0x27455a,w/2+.04,2.5,q);box(h,.16,.09,1,0xd8cdb5,w/2+.06,2.5,q)}
  return h}
function haystack(p,x,y,z){const s=1.6+R();cyl(p,.12,s*2.9,0x5a4020,x,y+s*1.45,z);cyl(p,s*.8,s,0xbfa04e,x,y+s*.5,z);add(p,HAY,0xcdb05a,x,y+s*1.75,z).scale.set(s,s*1.7,s)}
function village(x,y,z){ // উঠান ঘিরে ছোট বাড়ি
  house(sc,x,y,z,R()*6);
  if(R()<.65)haystack(sc,x+5.5+R()*3,y,z-4+R()*8);
  if(R()<.5){for(let i=0;i<5;i++)cyl(sc,.08,2.2,0xa9924f,x-6,y+1.1,z-4+i*2);box(sc,.1,.1,8,0xa9924f,x-6,y+1.7,z)}
  if(R()<.3)person(sc,x+4,y,z+3)}
// ঘাটের পাশে বাঁশের সাঁকো, চায়ের দোকান ও বাঁধা ডিঙি
function bazaarGhat(g,i){
  const bamboo=0xb39a55;
  for(const z of[-53,53]){
    for(let x=-3;x<=6.5;x+=1.9){box(g,.35,.2,3,0x8a6d42,x+.6,2.35,z);for(const q of[-1.5,1.5]){cyl(g,.13,3.8,bamboo,x,1.5,z+q);cyl(g,.07,1.1,bamboo,x,3.2,z+q)}}
    box(g,11,.18,2.6,0x9c7f4c,2,2.22,z);for(const q of[-1.5,1.5])box(g,10.5,.09,.09,bamboo,2,3.6,z+q)}
  if(i==0)return;
  const awn=[0xc4362f,0x2a63a8,0x1f8a5a,0xd99a1e];
  for(let k=0;k<5;k++){const z=-44+k*22+R()*5;box(g,3,1.1,4,0x7a5a36,-9,2.25,z);for(const q of[-2,2])cyl(g,.1,3,bamboo,-7,3.2,z+q);
    const a=box(g,5,.14,5.2,awn[(i+k)%4],-8.6,4.75,z);a.rotation.z=-.14;
    for(let n=0;n<6;n++)ball(g,[0xd9822b,0x4f8a2e,0xb02a2a,0xe0c23a][n%4],-8.6+(n%2)*.8,2.95,z-1.5+n*.55,.28,.25,.28);
    person(g,-10.6,1.7,z)}
}

/* ===== ৪. চলমান দেশি নৌকা (ছইওয়ালা ও মাছ ধরার ডিঙি) ===== */
let NOUKA=[],noukaT=0;
function noukaModel(kind){
  const g=new T.Group(),wood=0x4a2f1c,s=new T.Shape();
  s.moveTo(0,-6);s.quadraticCurveTo(1.7,-2.5,1.5,1);s.quadraticCurveTo(1.2,4,0,6);s.quadraticCurveTo(-1.2,4,-1.5,1);s.quadraticCurveTo(-1.7,-2.5,0,-6);
  const e=new T.ExtrudeGeometry(s,{depth:.9,bevelEnabled:false,curveSegments:10});e.rotateX(Math.PI/2);
  add(g,e,wood,0,1,0);add(g,e,0x7a5230,0,1.14,0).scale.set(.86,.16,.9);
  for(const q of[-1,1]){const tip=box(g,.35,.35,2.2,wood,0,1.35,q*5.7);tip.rotation.x=-q*.45}
  if(kind){ // ছই
    const ch=add(g,new T.CylinderGeometry(1.35,1.35,3.8,10,1,false,Math.PI/2,Math.PI),kind==2?0x8c7a48:0xa88b4c,0,1.1,-.4);ch.rotation.x=-Math.PI/2;
    for(const q of[-2.3,-.4,1.5]){const rib=add(g,new T.TorusGeometry(1.38,.08,5,10,Math.PI),0x4d3a1e,0,1.1,q)}
  }else{for(let i=0;i<5;i++)ball(g,0x5c6a55,(R()-.5)*1.4,1.3,-1+R()*2,.5,.22,.7)}
  const m=person(g,0,1.05,3.8);m.scale.setScalar(.85);
  const oar=cyl(g,.07,6,0x9a7a4a,1.2,1.7,4.1);oar.rotation.z=.85;
  sc.add(g);g.userData.keep=1;mergeStatic(g);return g}
const inWater=(x,z)=>isles.every(o=>Math.hypot(x-o[0],z-o[1])>o[2]+9)&&W3.every(p=>Math.hypot(x-p[0],z-p[1])>135);
function noukaBuild(){NOUKA=[];for(let i=0;i<[3,4,6,8][Q];i++)NOUKA.push({m:noukaModel(i%3),x:1e9,z:1e9,h:0,v:2.5+R()*3,ox:0,oz:0});for(const b of NOUKA)b.m.visible=false;noukaT=0}
function noukaUpdate(){
  const now=performance.now()/1000,dt=Math.min(.1,noukaT?now-noukaT:0);noukaT=now;const t=water.material.uniforms.t.value,amp=water.material.uniforms.amp.value;
  for(const b of NOUKA){
    const far=Math.hypot(b.x-G.x,b.z-G.z);
    if(far>420){const a=G.h+(R()-.5)*2.6,d=(b.x>1e8?90:250)+R()*140,x=G.x+Math.sin(a)*d,z=G.z+Math.cos(a)*d;
      if(!inWater(x,z)){b.m.visible=false;continue}b.x=x;b.z=z;b.h=G.h+(R()<.5?0:Math.PI)+(R()-.5)}
    const nx=b.x+Math.sin(b.h)*b.v*dt,nz=b.z+Math.cos(b.h)*b.v*dt;
    if(inWater(nx+Math.sin(b.h)*8,nz+Math.cos(b.h)*8)){b.x=nx;b.z=nz}else b.h+=dt*1.2;
    // লঞ্চ কাছে এলে মাঝি পাশে সরে যায়
    const dx=b.x-G.x,dz=b.z-G.z,d=Math.hypot(dx,dz)||1;
    if(d<48){const fx=Math.sin(G.h),fz=Math.cos(G.h),side=dx*fz-dz*fx>=0?1:-1,push=(48-d)*dt*1.1+dt*3;b.x+=fz*side*push;b.z-=fx*side*push;if(d<22){b.x=G.x+dx/d*22;b.z=G.z+dz/d*22}}
    b.m.visible=d<sc.fog.far;b.m.position.set(b.x,waveH(b.x,b.z,t,amp)*.8-.35,b.z);b.m.rotation.set(Math.sin(t*1.3+b.v)*.03,b.h,Math.sin(t*1.7+b.v*2)*.05,'YXZ')}}

/* ===== ৫. দিগন্ত, মেঘ, সূর্য ও সময়ের আলো ===== */
let horizon=null,sunDisc=null;const SUN=new T.Vector3(-.5,.65,.57);
function horizonTex(){return tex(1024,128,q=>{
  q.fillStyle='#fff';let y=86;
  for(let x=0;x<1024;x+=5){y=84+Math.sin(x*.049)*9+Math.sin(x*.0368)*7;const r=6+R()*11;q.beginPath();q.arc(x,y-R()*6,r,0,7);q.fill();q.fillRect(x-3,y-4,8,128)}
  for(let k=0;k<26;k++){const x=20+R()*980,h=58+R()*42,lean=(R()-.5)*12; // নারকেল ও সুপারি গাছ
    q.strokeStyle='#fff';q.lineWidth=2.4;q.beginPath();q.moveTo(x,120);q.quadraticCurveTo(x+lean*.2,h+20,x+lean,128-h-30);q.stroke();
    for(let i=0;i<7;i++){const a=i*.9+R()*.4,tx=x+lean,ty=128-h-30;q.lineWidth=2.6;q.beginPath();q.moveTo(tx,ty);q.quadraticCurveTo(tx+Math.cos(a)*10,ty-8,tx+Math.cos(a)*18,ty+Math.abs(Math.sin(a))*9);q.stroke()}}
  for(let k=0;k<12;k++){const x=R()*980,w=18+R()*22;q.beginPath();q.moveTo(x,82);q.lineTo(x+w/2,66);q.lineTo(x+w,82);q.fill();q.fillRect(x+3,80,w-6,48)}})}
function cloudTex(){return tex(256,128,q=>{for(let i=0;i<70;i++){const x=40+R()*176,base=88-R()*8,r=9+R()*24*(1-Math.abs(x-128)/150),y=base-R()*r*1.1,
  g=q.createRadialGradient(x,y,r*.2,x,y,r);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=g;q.beginPath();q.arc(x,y,r,0,7);q.fill()}})}
function skyBuild(){
  const t=horizonTex();t.wrapS=T.RepeatWrapping;t.repeat.x=5;
  horizon=new T.Mesh(new T.CylinderGeometry(690,690,56,48,1,true),new T.MeshBasicMaterial({map:t,alphaTest:.5,side:T.BackSide,fog:false}));
  horizon.position.y=24;horizon.userData.keep=1;sc.add(horizon);
  const puffy=[cloudTex(),cloudTex(),cloudTex()];clouds.forEach((c,i)=>{c.m.material.map=puffy[i%3];c.m.material.needsUpdate=true;c.y=110+R()*100;c.m.scale.multiplyScalar(1.35)});
  sunDisc=sprite({fog:false,color:0xfff2cc},50,50);window.hillsBuild&&hillsBuild()}
function skyApply(sky,top){
  const t=G.vn,w=G.vw,n=t==1,dull=w==1||w==3||w==4||w==5,u=water.material.uniforms;
  if(t==2)SUN.set(-.5,.2,.84);else if(t==3)SUN.set(.6,.22,.77);else if(t==1)SUN.set(-.45,.6,.66);else SUN.set(-.5,.65,.57);SUN.normalize();
  u.sdir.value.copy(SUN);u.top.value.set(top);
  u.mud.value.set(n?0x03060a:dull?0x55513a:t==2?0x5a3a22:t==3?0x554438:0x6b5830);
  horizon.visible=w!=2&&w!=4;horizon.material.color.set(sky).lerp(new T.Color(n?0x010306:0x1d3a22),n?.75:dull?.4:.55);
  sunDisc.visible=!n&&!dull&&w!=2;sunDisc.material.color.set(t==2?0xffb45a:t==3?0xffc890:0xfff6d8);sunDisc.scale.setScalar(t>=2?70:46);
  window.hillsApply&&hillsApply(sky);
  if(boatStd.length){const env=envTex();for(const m of boatStd){m.envMap=env;m.envMapIntensity=n?.25:.7;m.needsUpdate=true}}}
function skyUpdate(){window.hillsUpdate&&hillsUpdate();horizon.position.x=G.x;horizon.position.z=G.z;sunDisc.position.set(G.x+SUN.x*640,SUN.y*640,G.z+SUN.z*640);
  sunL.position.set(G.x+SUN.x*200,SUN.y*200,G.z+SUN.z*200)}

/* ===== ৬. নিজের লঞ্চে PBR রং ও ধাতু (Medium-এর উপরে) ===== */
let boatStd=[];
function boatPBR(g){
  boatStd=[];if(Q<2)return;const made=new Map();
  const conv=m=>{if(!m.isMeshPhongMaterial||m.map)return m;let s=made.get(m);if(!s){const h={};m.color.getHSL(h);const metal=h.s<.12&&h.l<.35;
      s=new T.MeshStandardMaterial({color:m.color,roughness:metal?.38:h.l>.8?.42:.55,metalness:metal?.7:.05});made.set(m,s);boatStd.push(s)}return s};
  g.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&!Array.isArray(o.material))o.material=conv(o.material)})}
// লঞ্চের বাড়তি খুঁটিনাটি: টায়ার ফেন্ডার, লাইফবয়া, পথনির্দেশক বাতি, নোঙর
function boatDetail(g,b,a,top){
  const tyre=new T.TorusGeometry(.55,.2,5,10),buoy=new T.TorusGeometry(.5,.16,5,12);
  for(let z=-a+4;z<a*.4;z+=4.5)for(const s of[-1,1])add(g,tyre,0x151515,s*(b+.22),1.5,z).rotation.y=1.5708;
  for(let z=-a*.6;z<a*.5;z+=7)for(const s of[-1,1])add(g,buoy,0xe8541e,s*(b*.9+.1),3.6,z).rotation.y=1.5708;
  ball(g,new T.MeshBasicMaterial({color:0xff3028}),-b*.7,top+2.5,a*.25,.28,.28,.28);ball(g,new T.MeshBasicMaterial({color:0x24e06a}),b*.7,top+2.5,a*.25,.28,.28,.28);
  for(const s of[-1,1]){box(g,.18,1.5,.18,0x22262a,s*b*.45,2.1,a+2.2);box(g,.18,.18,1.1,0x22262a,s*b*.45,1.45,a+2.2)}}

/* ===== ৭. পরিবেশের শব্দ (WebAudio দিয়ে তৈরি, কোনো ফাইল লাগে না) ===== */
let AU=null,chirpAt=0;
function audioInit(){
  const c=ac,master=c.createGain();master.gain.value=0;master.connect(c.destination);
  const buf=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=buf.getChannelData(0);let last=0;
  for(let i=0;i<d.length;i++){const w=Math.random()*2-1;last=(last+.08*w)/1.08;d[i]=last*2.5+w*.18}
  const noise=(type,f,q)=>{const s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();s.buffer=buf;s.loop=true;fl.type=type;fl.frequency.value=f;fl.Q.value=q;g.gain.value=0;s.connect(fl).connect(g).connect(master);s.start(0,Math.random());return{g,fl}};
  // ডিজেল ইঞ্জিন: নিচু সুর + ধুকধুক ছন্দ
  const o1=c.createOscillator(),o2=c.createOscillator(),lp=c.createBiquadFilter(),eg=c.createGain(),lfo=c.createOscillator(),lg=c.createGain(),am=c.createGain();
  o1.type='sawtooth';o2.type='square';lp.type='lowpass';lp.frequency.value=180;eg.gain.value=0;am.gain.value=.7;lg.gain.value=.3;lfo.type='sine';
  o1.connect(lp);o2.connect(lp);lp.connect(am).connect(eg).connect(master);lfo.connect(lg).connect(am.gain);o1.start();o2.start();lfo.start();
  AU={c,master,o1,o2,lp,eg,lfo,water:noise('bandpass',520,.7),wind:noise('lowpass',340,.4),rain:noise('highpass',2600,.3)}}
function chirp(night_){
  const c=AU.c,t=c.currentTime,n=night_?6:2+(Math.random()*3|0),f=night_?4200:2100+Math.random()*1200;
  for(let i=0;i<n;i++){const o=c.createOscillator(),g=c.createGain(),s=t+i*(night_?.07:.16);o.frequency.setValueAtTime(f,s);if(!night_)o.frequency.exponentialRampToValueAtTime(f*(1.25+Math.random()*.3),s+.09);
    g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(night_?.012:.03,s+.015);g.gain.exponentialRampToValueAtTime(.0005,s+(night_?.05:.12));o.connect(g).connect(AU.master);o.start(s);o.stop(s+.15)}}
setInterval(()=>{
  if(!ac)return;const on=S.sound&&G&&G.vn!=null&&!G.pause&&!document.hidden&&document.body.classList.contains('play')&&!document.body.classList.contains('ask');
  if(!AU){if(!on)return;audioInit()}
  const t=AU.c.currentTime,set=(p,v)=>p.setTargetAtTime(v,t,.25);
  set(AU.master.gain,on?(S.soundVolume??.75):0);if(!on)return;
  const sp=Math.min(1,Math.abs(G.v)/22),load=G.g==3?0:1,w=G.vw,rpm=34+sp*30+load*5;
  set(AU.o1.frequency,rpm);set(AU.o2.frequency,rpm*.5);set(AU.lfo.frequency,7+sp*9);set(AU.lp.frequency,150+sp*260);set(AU.eg.gain,.07+sp*.09);
  set(AU.water.g.gain,.05+sp*.22);set(AU.water.fl.frequency,420+sp*700);
  set(AU.wind.g.gain,(w==4?.35:w==5?.2:.05)+sp*.05);set(AU.rain.g.gain,w==1?.08:w==4?.14:w==5?.2:0);
  if(t>chirpAt){chirpAt=t+(G.vn==1?1.2+Math.random()*2:4+Math.random()*9);if(w==0||w==3||w==2)chirp(G.vn==1)}
},200);

/* ===== ৮. অটো পাইলট: চর, ঘাট ও বাঁধা নৌকা এড়িয়ে নদীপথ খুঁজে চলে ===== */
const AP_CELL=12,AP_X=-1500,AP_Z=-600,AP_W=380,AP_H=420;
function apPath(){
  const cost=new Float32Array(AP_W*AP_H),rt=activeRoute,line=[[14,0],...rt.map(n=>N[n])];
  const stamp=(x0,x1,z0,z1,fn)=>{for(let j=Math.max(0,(z0-AP_Z)/AP_CELL|0);j<=Math.min(AP_H-1,(z1-AP_Z)/AP_CELL|0);j++)for(let i=Math.max(0,(x0-AP_X)/AP_CELL|0);i<=Math.min(AP_W-1,(x1-AP_X)/AP_CELL|0);i++){const c=fn(AP_X+i*AP_CELL,AP_Z+j*AP_CELL);if(c>cost[j*AP_W+i])cost[j*AP_W+i]=c}};
  for(const[x,z,r]of isles){const R2=r+30;stamp(x-R2,x+R2,z-R2,z+R2,(a,b)=>{const d=Math.hypot(a-x,b-z);return d<r+13?60:d<R2?(R2-d)/10:0})}
  W3.forEach(([x,z],i)=>{stamp(x-75,x+40,z-90,z+90,(a,b)=>{const ex=Math.max(x-52-a,0,a-x-(i==dest+1?6:16)),ez=Math.max(Math.abs(b-z)-(i==dest+1?45:64),0),d=Math.hypot(ex,ez);return d<6?60:d<24?(24-d)/9:0})});
  for(let k=0;k<traffic.length;k++){const o=traffic[k];stamp(o.cx-80,o.cx+80,o.cz-65,o.cz+65,(a,b)=>Math.hypot((a-o.cx)/75,(b-o.cz)/60)<1?3:0)}
  const cell=(x,z)=>cl(Math.round((z-AP_Z)/AP_CELL),0,AP_H-1)*AP_W+cl(Math.round((x-AP_X)/AP_CELL),0,AP_W-1),w=W3[dest+1],
    start=cell(G.x,G.z),goal=cell(w[0]+14,w[1]-150),gx=goal%AP_W,gz=goal/AP_W|0,g=new Float64Array(AP_W*AP_H).fill(1e9),seen=new Uint8Array(AP_W*AP_H),from=new Int32Array(AP_W*AP_H).fill(-1),off=new Float32Array(AP_W*AP_H).fill(-1),heap=[];
  // মূল নদীপথ থেকে দূরে গেলে খরচ বাড়ে
  const away=c=>{if(off[c]<0){const x=AP_X+c%AP_W*AP_CELL,z=AP_Z+(c/AP_W|0)*AP_CELL;let m=1e9;for(let k=1;k<line.length;k++){const a=line[k-1],b=line[k],dx=b[0]-a[0],dz=b[1]-a[1],t=cl(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1);m=Math.min(m,Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t))}off[c]=Math.max(0,m-80)/60}return off[c]};
  const push=(f,c)=>{let i=heap.length;heap.push([f,c]);while(i){const p=(i-1)>>1;if(heap[p][0]<=f)break;heap[i]=heap[p];i=p}heap[i]=[f,c]};
  const pop=()=>{const top=heap[0],last=heap.pop();if(heap.length){let i=0;for(;;){let k=2*i+1;if(k>=heap.length)break;if(k+1<heap.length&&heap[k+1][0]<heap[k][0])k++;if(heap[k][0]>=last[0])break;heap[i]=heap[k];i=k}heap[i]=last}return top[1]};
  g[start]=0;push(0,start);
  while(heap.length){const c=pop();if(c==goal)break;if(seen[c])continue;seen[c]=1;const x=c%AP_W,z=c/AP_W|0;
    for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){const i=x+dx,j=z+dz;if((!dx&&!dz)||i<0||j<0||i>=AP_W||j>=AP_H)continue;const n=j*AP_W+i,v=g[c]+(dx&&dz?1.414:1)*(1+cost[n]+away(n));if(v<g[n]){g[n]=v;from[n]=c;push(v+Math.hypot(i-gx,j-gz),n)}}}
  const path=[];for(let c=goal;c>=0;c=from[c])path.push([AP_X+c%AP_W*AP_CELL,AP_Z+(c/AP_W|0)*AP_CELL]);path.reverse();
  for(let z=w[1]-138;z<=w[1]+6;z+=12)path.push([w[0]+14,z]); // ঘাটের পাশ দিয়ে সোজা লেন
  return path}
function autoPilot(dt,dx,dz,dist){
  // নতুন করে অটো চালু হলে বা পথ থেকে অনেক সরে গেলে আবার পথ হিসাব হয়
  if(!G.path||G.t-G.apT>1){G.path=apPath();G.pi=0}G.apT=G.t;
  const P_=G.path;let best=1e9;for(let i=Math.max(0,G.pi-3);i<Math.min(P_.length,G.pi+25);i++){const d=Math.hypot(P_[i][0]-G.x,P_[i][1]-G.z);if(d<best){best=d;G.pi=i}}
  if(best>90){G.path=null;return}
  const rt=activeRoute;G.wp=G.wp||1;while(G.wp<rt.length&&Math.hypot(N[rt[G.wp]][0]-G.x,N[rt[G.wp]][1]-G.z)<220)G.wp++;
  const final_=dist<110&&dz>-25&&Math.abs(dx)<16;
  let tx,tz;if(final_){tx=dx*2.2;tz=Math.max(dz,32)}else{const t=P_[Math.min(P_.length-1,G.pi+4)];tx=t[0]-G.x;tz=t[1]-G.z}
  let want=Math.atan2(tx,tz);
  if(!final_){ // চলন্ত লঞ্চ সামনে পড়লে পাশ কাটানো
    const fx=Math.sin(G.h),fz=Math.cos(G.h);for(const o of traffic){const ox=o.m.position.x-G.x,oz=o.m.position.z-G.z,ahead=ox*fx+oz*fz,side=ox*fz-oz*fx;if(ahead>-8&&ahead<70&&Math.abs(side)<28)want+=(side>0?-1:1)*(1-ahead/80)}}
  const e=Math.atan2(Math.sin(want-G.h),Math.cos(want-G.h));G.r+=(cl(-e*2.5,-1,1)-G.r)*Math.min(1,dt*4);
  G.g=!final_?(Math.abs(e)>.7?2:Math.abs(e)>.3?1:0):dist>110?1:Math.abs(dz)>8?2:Math.abs(dx)<9?3:2}
