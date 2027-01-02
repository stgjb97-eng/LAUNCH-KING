/* বাস্তবসম্মত গ্রাফিক্স আপগ্রেড (game.js ও env.js-এর উপরে বসে)
   Low: শুধু পানির রং · Medium: পানির ছিটা · High+: Clearcoat, কুয়াশা, Color Grading */
(()=>{
const N=[0,90,180,280];
let pts,pos,vel,life,next=0,mist=[],last=0,gradeKey='';
function setup(){
  pos=new Float32Array(N[3]*3).fill(-50);vel=new Float32Array(N[3]*3);life=new Float32Array(N[3]);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));
  pts=new T.Points(g,new T.PointsMaterial({map:dot,size:1.1,transparent:true,opacity:.7,depthWrite:false}));
  pts.frustumCulled=false;sc.add(pts);
  mist=[];for(let i=0;i<6;i++){const m=sprite({color:0xdfe6e8,opacity:0},120,14);mist.push(m)}
}
function emit(x,y,z,vx,vy,vz){
  const i=next;next=(next+1)%N[Q];life[i]=.5+R()*.7;
  pos.set([x,y,z],i*3);vel.set([vx,vy,vz],i*3);
}
// জিরজির কমানো: রেজোলিউশন আর হঠাৎ নামবে না, দূরের পানির ক্ষুদ্র ঢেউ নরম করা
(MOBILE?[1,1.2,1.4,1.65]:[1,1.15,1.35,1.6]).forEach((v,i)=>PR[i]=v);
autoRes=function(){};
let smoothed=null;
function calmWater(){
  const m=water.material;if(m===smoothed)return;smoothed=m;
  m.fragmentShader=m.fragmentShader.replace('exp(-d/220.)','exp(-d/80.)').replace('smoothstep(40.,230.,d)','smoothstep(15.,90.,d)');
  m.needsUpdate=true;
}
const oldFx=fx2;
fx2=function(fx,fz){
  oldFx(fx,fz);
  calmWater();
  wakeFoam();
  const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
  if(!pts||pts.parent!==sc)setup();
  const sp=Math.abs(G.v),half=(30+P.cur*.6)/2,night=G.vn==1;
  if(Q>0&&sp>2){
    const n=Math.min(Q*3,Math.ceil(sp*Q/8));
    for(let k=0;k<n;k++){
      const s=R()<.5?-1:1,stern=k%2,d=stern?-half-1:half*.85,w=stern?R()*3:3+R();
      const x=G.x+fx*d+fz*s*w,z=G.z+fz*d-fx*s*w,out=1+R()*sp*.15;
      emit(x,.3,z,fz*s*out-(stern?fx*2:0),1.5+R()*sp*.14,-fx*s*out-(stern?fz*2:0));
    }
  }
  for(let i=0;i<N[3];i++){
    if(life[i]<=0)continue;
    life[i]-=dt;vel[i*3+1]-=9.8*dt;
    for(let a=0;a<3;a++)pos[i*3+a]+=vel[i*3+a]*dt;
    if(life[i]<=0||pos[i*3+1]<0){life[i]=0;pos[i*3+1]=-50}
  }
  pts.geometry.attributes.position.needsUpdate=true;
  pts.material.color.set(night?0x66788c:0xffffff);
  // Volumetric fog-এর হালকা বিকল্প: নদীর উপর ভাসমান কুয়াশা
  const foggy=Q>=2&&(G.vw==2?.22:G.vn>=2?.1:0);
  mist.forEach((m,i)=>{
    const a=i*1.047+now*.00002,r=130+(i%3)*50;
    m.visible=!!foggy;m.material.opacity=foggy||0;
    m.position.set(G.x+Math.sin(a)*r,4,G.z+Math.cos(a)*r);
  });
  // Color grading: কম রঙিন, বাস্তব ছবির মতো
  const key=Q+','+G.vn;
  if(key!=gradeKey){gradeKey=key;$('c').style.filter=Q<2?'none':
    night?'contrast(1.1) saturate(.8)':
    G.vn>=2?'contrast(1.06) saturate(.95) sepia(.08)':'contrast(1.08) saturate(.82)'}
};
// দ্বিতীয় ভিডিওর রং: ঘোলা জলপাই-ধূসর ঢেউখেলানো নদী, ধোঁয়াটে আকাশ
const oldSky=skyApply;
skyApply=function(sky,top){
  const t=G.vn,w=G.vw,night=t==1,dull=w==1||w==3||w==4||w==5;
  if(!night&&t<2){
    sky=dull||w==2?'#98a1a4':'#c9d3d8';top=dull||w==2?'#6f7a80':'#6f93b8';
    const u=water.material.uniforms;
    sc.background.dispose();
    sc.background=tex(4,256,x=>{const q=x.createLinearGradient(0,0,0,256);q.addColorStop(0,top);q.addColorStop(.52,sky);x.fillStyle=q;x.fillRect(0,0,4,256)});
    sc.fog.color.set(sky);u.sky.value.set(sky);
    sc.fog.near=u.fn.value=w==2?40:130;sc.fog.far=u.ff.value=w==2?230:w==4?450:700;
    sunL.color.set(0xfff0d8);
  }
  oldSky(sky,top);
  const u=water.material.uniforms;
  if(!night&&t<2)u.mud.value.set(dull?0x454a40:0x595a42);
  if(!night)u.amp.value=Math.max(u.amp.value,1);
};
// লঞ্চের পেছনে চওড়া সাদা ফেনার রেখা
const FN=20;let foam;
const foamTex=tex(128,256,q=>{for(let i=0;i<2200;i++){const x=R()*128,y=R()*256,e=Math.abs(x-64)/64,edge=e>.55&&e<.92;if(!edge&&R()<.55)continue;
  q.fillStyle='rgba(255,255,255,'+(edge?.35+R()*.5:.08+R()*.3)*(e>.92?.3:1)+')';q.beginPath();q.ellipse(x,y,.5+R()*(edge?2.6:1.6),1+R()*(edge?7:3),0,0,7);q.fill()}});
foamTex.wrapT=T.RepeatWrapping;window.foamTex=foamTex;
function wakeFoam(){
  if(!foam||foam.parent!==sc){
    const g=new T.BufferGeometry(),uv=[],ix=[],col=[];
    for(let i=0;i<FN;i++){uv.push(0,i*.5,1,i*.5);const a=1-i/(FN-1);col.push(1,1,1,a,1,1,1,a);if(i<FN-1){const k=i*2;ix.push(k,k+2,k+1,k+1,k+2,k+3)}}
    g.setAttribute('position',new T.BufferAttribute(new Float32Array(FN*6),3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setAttribute('color',new T.Float32BufferAttribute(col,4));g.setIndex(ix);
    foam=new T.Mesh(g,new T.MeshBasicMaterial({map:foamTex,vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide}));
    foam.frustumCulled=false;foam.renderOrder=1;sc.add(foam);
  }
  const u=water.material.uniforms,tr=u.trail.value,p=foam.geometry.attributes.position;
  for(let i=0;i<FN;i++){
    const c=tr[i],a=tr[Math.max(0,i-1)],b=tr[Math.min(FN-1,i+1)];
    let dx=a.x-b.x,dz=a.y-b.y;const l=Math.hypot(dx,dz)||1,wd=4+i*.75;dx/=l;dz/=l;
    for(let s=0;s<2;s++){
      const x=c.x+(s?-dz:dz)*wd,z=c.y+(s?dx:-dx)*wd;
      p.setXYZ(i*2+s,x,waveH(x,z,u.t.value,u.amp.value)+.25,z);
    }
  }
  p.needsUpdate=true;foamTex.offset.y=-u.t.value*.35;
  foam.material.opacity=Math.min(.85,Math.abs(G.v)/12);
  foam.material.color.set(G.vn==1?0x55677a:0xe8ece8);
}
// নিজের লঞ্চের রঙে Clearcoat (চকচকে বার্নিশ)
const oldPBR=boatPBR;
boatPBR=function(g){
  oldPBR(g);
  if(Q<(MOBILE?3:2))return;
  const swap=new Map();
  boatStd=boatStd.map(m=>{
    if(m.metalness>.5)return m;
    const p=new T.MeshPhysicalMaterial({color:m.color,roughness:m.roughness,metalness:m.metalness,clearcoat:.7,clearcoatRoughness:.18,envMap:m.envMap,envMapIntensity:m.envMapIntensity,side:m.side});
    swap.set(m,p);return p;
  });
  g.traverse(o=>{if(o.isMesh&&swap.has(o.material))o.material=swap.get(o.material)});
};
})();

/* দ্বীপ সরিয়ে নদীর দুই তীরে শহর, গোল গাছ, ব্রিজ আর যাতায়াতকারী লঞ্চ */
(()=>{
land=function(){};
horizonTex=function(){return tex(1024,128,q=>{
  const row=(col,base,r,h)=>{q.fillStyle=col;q.fillRect(0,base,1024,128-base);
    for(let x=0;x<=1024;x+=7){q.beginPath();q.ellipse(x,base,r+R()*r,h+R()*h,0,0,7);q.fill()}};
  row('#9aab9c',82,8,8);row('#63805c',96,9,7);row('#42603c',110,8,5);
})};
let owner,P2,len,ships=[],last=0;
// সদরঘাট → ফতুল্লা → মুন্সিগঞ্জ → মেঘনা → চাঁদপুর (আনুমানিক বাঁক)
const base=N.length,WAY=[[23.685,90.425],[23.64,90.47],[23.59,90.50],[23.555,90.55],[23.57,90.61],[23.52,90.64],[23.43,90.60],[23.35,90.63]];
N.push(...WAY.map(LL));
const ids=WAY.map((_,i)=>base+i),oldRoute=routeFor;
routeFor=function(a,b){return a==0&&b==1?[0,...ids,1]:a==1&&b==0?[1,...[...ids].reverse(),0]:oldRoute(a,b)};
// রুট বরাবর s দূরত্বে, পাশে off দূরত্বের বিন্দু ও দিক
function on(s,off){
  let i=0;while(i<P2.length-2&&s>P2[i+1].s)i++;
  const a=P2[i],b=P2[i+1],l=b.s-a.s||1,ux=(b.x-a.x)/l,uz=(b.z-a.z)/l,d=s-a.s;
  return[a.x+ux*d-uz*off,a.z+uz*d+ux*off,Math.atan2(ux,uz)];
}
function near(x,z){
  let best={d:1e9};
  for(let i=0;i<P2.length-1;i++){
    const a=P2[i],b=P2[i+1],l=b.s-a.s||1,ux=(b.x-a.x)/l,uz=(b.z-a.z)/l,t=Math.max(0,Math.min(l,(x-a.x)*ux+(z-a.z)*uz)),px=a.x+ux*t,pz=a.z+uz*t,d=Math.hypot(x-px,z-pz);
    if(d<best.d)best={d,px,pz,s:a.s+t};
  }
  return best;
}
function many(geo,color,list,map){
  const m=new T.InstancedMesh(geo,new T.MeshLambertMaterial(map?{color:0xffffff,map}:{color:0xffffff}),list.length),o=new T.Object3D(),c=new T.Color();
  list.forEach((v,i)=>{o.position.set(v[0],v[1],v[2]);o.scale.set(v[3],v[4],v[5]);o.rotation.y=v[6];o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,c.set(color[i%color.length]))});
  m.frustumCulled=false;sc.add(m);
}
function make(){
  owner=sc;len=0;
  P2=activeRoute.map((n,i,r)=>{if(i)len+=Math.hypot(N[n][0]-N[r[i-1]][0],N[n][1]-N[r[i-1]][1]);return{x:N[n][0],z:N[n][1],s:len}});
  const ground=[],house=[],roof=[],trunk=[],leaf=[],deck=[],pier=[],hill=[];
  const put=(list,p,min,v)=>{if(near(p[0],p[1]).d>=min)list.push(v)};
  for(const side of[-1,1]){
    let p;
    for(let s=280;s<len-280;s+=45){p=on(s,side*205);put(ground,p,190,[p[0],0,p[1],90,3,60,p[2]])}
    for(let s=280;s<len-280;s+=17){
      const q0=on(s,0),town=Math.hypot(q0[0]-W3[0][0],q0[1]-W3[0][1])<650;
      if(town){const h=8+R()*(R()<.15?32:14);p=on(s,side*(180+R()*35));put(house,p,172,[p[0],h/2+1.5,p[1],11,h,12,p[2]]);put(roof,p,172,[p[0],h+2,p[1],12,1,13,p[2]])}
      for(let k=0;k<(town?1:3);k++){const r=2.6+R()*2.4;p=on(s+R()*15,side*(156+R()*(town?9:75)));put(trunk,p,150,[p[0],3,p[1],.8,4,.8,0]);put(leaf,p,150,[p[0],4+r,p[1],r,r*1.15,r,R()*6])}
    }
    for(let s=400;s<len-300;s+=260){p=on(s+R()*90,side*(430+R()*90));0&&put(hill,p,370,[p[0],0,p[1],110+R()*70,35+R()*35,100,R()*6])}
  }
  for(const f of[.2]){
    const s=len*f;let p=on(s,0);const y=p[2];window.BR={x:p[0],z:p[1],y,sc};
    for(let w=-160;w<=160;w+=8)for(const e of[-5.3,5.3]){const X=p[0]+Math.cos(y)*w+Math.sin(y)*e,Z=p[1]-Math.sin(y)*w+Math.cos(y)*e;pier.push([X,34,Z,.25,1.8,.25,y]);if(!(w%40))pier.push([X,37,Z,.3,8,.3,y])}deck.push([p[0],32,p[1],330,2.4,11,y]);
    for(const e of[-5,5]){p=on(s+e,0);deck.push([p[0],34,p[1],330,1.2,.5,y])}
    for(const off of[-145,-95,-50,50,95,145]){p=on(s,off);pier.push([p[0],15.5,p[1],7,32,7,y]);isles.push([p[0],p[1],5])}
    for(const off of[-50,50]){p=on(s,off);pier.push([p[0],48,p[1],3,32,3,y])}
  }
  const box1=new T.BoxGeometry(1,1,1);
  many(new T.CylinderGeometry(.62,.76,1,13),[0x5f6f48,0x566b42,0x687548],ground);
  many(box1,[0xd9d2c3,0xb86f58,0x8fa6ad,0xe6e2d8,0xc4a062,0x9c8f86],house,tex(64,128,q=>{q.fillStyle='#fff';q.fillRect(0,0,64,128);for(let y=8;y<120;y+=16){q.fillStyle='#bbb';q.fillRect(0,y+9,64,2);q.fillStyle='#35505e';for(let x=6;x<60;x+=14)q.fillRect(x,y,8,8)}}));
  many(box1,[0x7d8286,0x9a4b38,0x4d6672],roof);
  many(new T.CylinderGeometry(.5,.6,1,6),[0x5b4330],trunk);
  many(new T.SphereGeometry(1,9,7),[0x3f6a35,0x4f7b3a,0x35592f],leaf);
  many(box1,[0xa7abad],deck);many(box1,[0x8f9294],pier);
  const mg=new T.ConeGeometry(1.15,1.5,28,8);mg.translate(0,.75,0);{const q=mg.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),a=Math.atan2(z,x),k=1+.2*Math.sin(a*3+y*5)+.11*Math.sin(a*7-y*11)+.06*Math.sin(a*13+y*23);q.setXYZ(i,x*k,y*(1+.12*Math.sin(a*5)),z*k)}mg.computeVertexNormals()}
  many(mg,[0x52704a,0x5f7d52,0x486644],hill);
  ships=[.1,.3,.52,.75].map((f,i)=>{
    const k=(i*3+1)%L.length,m=launch(null,k,L[k].n);m.scale.multiplyScalar(.75);bake(m);sc.add(m);
    const hit=[0,0,8];isles.push(hit);
    return{m,hit,s:len*f,dir:i%2?-1:1,wait:0,v:7+i};
  });
}
const old=fx2;
fx2=function(fx,fz){
  old(fx,fz);
  if(owner!==sc)make();
  const now=performance.now(),dt=Math.min(.05,(now-last)/1000)*(G.ff||1);last=now;
  for(const o of ships){
    if(o.wait>0)o.wait-=dt;else{
      o.s+=o.dir*o.v*dt;
      if(o.s<90||o.s>len-90){o.s=Math.max(90,Math.min(len-90,o.s));o.dir*=-1;o.wait=25}
    }
    const p=on(o.s,o.dir*38);o.hit[0]=p[0];o.hit[1]=p[1];
    o.m.position.set(p[0],0,p[1]);o.m.rotation.y=p[2]+(o.dir<0?Math.PI:0);
  }
  // ফুল স্পিডে ঢাকা–চাঁদপুর: 1× = ৮ মিনিট, 2× = ৪ মিনিট, 4× = ২ মিনিট (শেষের ৫০০ একক ঘাটের গতি .55)
  const vm=(L[P.cur].v+P.up)*2;
  G.vkm=(origin+dest==0||origin==1&&dest==-1)?Math.max(.2,(len-500)/Math.max(60*vm,vm*480-500/.55)):.4;
  const n=near(G.x,G.z);
  if(n.s>280&&n.s<len-280&&n.d>143){const k=(n.d-143)/n.d;G.x+=(n.px-G.x)*k;G.z+=(n.pz-G.z)*k;G.v*=.97}
};
})();

/* ===== বাস্তবতা: রং-কাচ, ঢেউয়ে দোল, V-আকৃতির ঢেউ, গলুইয়ের পানির ছিটা ===== */
(()=>{
const grime=tex(128,128,q=>{q.fillStyle='#fff';q.fillRect(0,0,128,128);
  for(let i=0;i<70;i++){q.fillStyle='rgba(105,88,66,'+(.03+R()*.07)+')';q.fillRect(R()*128,R()*60,1+R()*2,20+R()*70)}
  const g=q.createLinearGradient(0,96,0,128);g.addColorStop(0,'rgba(70,60,45,0)');g.addColorStop(1,'rgba(70,60,45,.28)');q.fillStyle=g;q.fillRect(0,96,128,32)});
const prev=boatPBR;
boatPBR=function(g){prev(g);g.traverse(o=>{if(!o.isMesh)return;for(const m of[].concat(o.material)){
  if(!m.isMeshStandardMaterial||m.transparent||!m.color)continue;
  const c=m.color,lum=c.r*.3+c.g*.59+c.b*.11;
  if(lum<.22){m.roughness=.07;m.metalness=.45;m.envMapIntensity=1.5} // জানালার কাচ
  else{m.roughness=Math.min(m.roughness,.48);if(!m.map&&lum>.6)m.map=grime} // রোদ-পানি লাগা রং
  m.needsUpdate=true}})};

const N_=Q<2?90:220,M=20;let spray,vel,life,arms,own,roll=0,pitch=0,last=0;
const dot=tex(32,32,q=>{const g=q.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=g;q.fillRect(0,0,32,32)});
function make(){own=sc;
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(N_*3).fill(-99),3));
  vel=new Float32Array(N_*3);life=new Float32Array(N_);
  spray=new T.Points(g,new T.PointsMaterial({map:dot,size:1.5,transparent:true,opacity:.75,depthWrite:false}));spray.frustumCulled=false;sc.add(spray);
  arms=[-1,1].map(side=>{const a=new T.BufferGeometry(),uv=[],ix=[],col=[];
    for(let i=0;i<M;i++){uv.push(0,i*.6,1,i*.6);const f=Math.sin(Math.min(1,i/3)*1.57)*(1-i/(M-1));col.push(1,1,1,f,1,1,1,f);if(i<M-1){const k=i*2;ix.push(k,k+2,k+1,k+1,k+2,k+3)}}
    a.setAttribute('position',new T.BufferAttribute(new Float32Array(M*6),3));a.setAttribute('uv',new T.Float32BufferAttribute(uv,2));a.setAttribute('color',new T.Float32BufferAttribute(col,4));a.setIndex(ix);
    const m=new T.Mesh(a,new T.MeshBasicMaterial({map:foamTex,vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide}));m.frustumCulled=false;m.userData.side=side;sc.add(m);return m});
}
const old=fx2;
fx2=function(fx,fz){old(fx,fz);if(!me)return;if(own!==sc)make();
  const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
  const u=water.material.uniforms,t=u.t.value,amp=u.amp.value,v=Math.min(1,Math.abs(G.v)/16),k=1-Math.exp(-dt*2.5),half=22*me.scale.x;
  // ভারী লঞ্চের মতো ধীর দোল, বাঁকে কাত, ইঞ্জিনের হালকা কাঁপুনি
  roll+=(me.rotation.z+G.r*v*.045-roll)*k;pitch+=(me.rotation.x-v*.012-pitch)*k;
  me.rotation.z=roll+Math.sin(now*.0011)*.006*amp;me.rotation.x=pitch+Math.sin(now*.0017)*.003*amp;
  me.position.y+=Math.sin(now*.045)*.012*v;
  // গলুইয়ে ধাক্কা খেয়ে ছিটকে ওঠা পানি
  const p=spray.geometry.attributes.position,bx=G.x+fx*half,bz=G.z+fz*half;
  let born=Math.round(v*v*N_*dt*1.6);
  for(let i=0;i<N_;i++){
    if(life[i]>0){life[i]-=dt;vel[i*3+1]-=14*dt;p.setXYZ(i,p.getX(i)+vel[i*3]*dt,p.getY(i)+vel[i*3+1]*dt,p.getZ(i)+vel[i*3+2]*dt)}
    else if(born>0){born--;const s=R()<.5?-1:1,o=1+R()*4*v;life[i]=.4+R()*.5;
      vel[i*3]=-fz*s*o+fx*G.v*.25;vel[i*3+1]=2+R()*5*v;vel[i*3+2]=fx*s*o+fz*G.v*.25;
      p.setXYZ(i,bx-fz*s*2.5,waveH(bx,bz,t,amp)+.4,bz+fx*s*2.5)}
    else p.setY(i,-99);
  }
  p.needsUpdate=true;spray.material.color.set(G.vn==1?0x66798c:0xeef2ee);
  // দুই পাশে ছড়িয়ে যাওয়া V ঢেউ
  const tr=u.trail.value;
  for(const m of arms){const q=m.geometry.attributes.position,s=m.userData.side;
    for(let i=0;i<M;i++){const c=tr[i],a=tr[Math.max(0,i-1)],b=tr[Math.min(M-1,i+1)];let dx=a.x-b.x,dz=a.y-b.y;const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;
      for(let e=0;e<2;e++){const w=5+i*2.3+e*(1.2+i*.22),x=c.x-dz*s*w,z=c.y+dx*s*w;q.setXYZ(i*2+e,x,waveH(x,z,t,amp)+.22,z)}}
    q.needsUpdate=true;m.material.opacity=v*.55;m.material.color.copy(spray.material.color)}
};
})();

/* ===== প্রকৃতি: কাদা-বালু-পাথরের মাটি, ঘাস, ঝোপ, বাতাসে দোল ===== */
(()=>{
const TM={value:0};
const soil=tex(512,512,q=>{q.fillStyle='#c4bcaa';q.fillRect(0,0,512,512);
  const dab=(n,cols,r0,r1,al)=>{q.globalAlpha=al;for(let i=0;i<n;i++){q.fillStyle=cols[i%cols.length];q.beginPath();q.ellipse(R()*512,R()*512,r0+R()*r1,(r0+R()*r1)*.65,R()*3,0,7);q.fill()}q.globalAlpha=1};
  dab(160,['#6e5c44','#8a7a5c','#e0d3b0'],12,34,.22); // কাদা ও বালুর ছোপ
  dab(9000,['#5a4a36','#f1e6c8','#9b8a6a'],.6,1.4,.55); // বালুকণা
  dab(420,['#77736b','#a8a398','#55514a'],1.6,3,.9)}); // ছোট পাথর
soil.wrapS=soil.wrapT=T.RepeatWrapping;
function shade(m,ground,sway){
  if(!m||m.userData.nat)return;m.userData.nat=1;
  m.onBeforeCompile=s=>{s.uniforms.soil={value:soil};s.uniforms.tm=TM;
    s.vertexShader='uniform float tm;varying vec2 wxz;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      vec4 wp=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      wp=instanceMatrix*wp;
      #endif
      wp=modelMatrix*wp;wxz=wp.xz;
      ${sway?'float k=max(0.,wp.y-1.4)*.028;transformed.x+=sin(tm*1.7+wp.x*.13+wp.y*.4)*k;transformed.z+=sin(tm*1.2+wp.z*.11)*k*.7;':''}`);
    if(ground)s.fragmentShader='uniform sampler2D soil;varying vec2 wxz;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec3 d=texture2D(soil,wxz*.045).rgb;float n=texture2D(soil,wxz*.0063).r;
      diffuseColor.rgb*=mix(d*1.4,d*vec3(1.55,1.35,1.1),smoothstep(.62,.8,n));`)};
  m.customProgramCacheKey=()=>'nat'+!!ground+!!sway;m.needsUpdate=true;
}
const oldFlora=flora;
flora=function(){oldFlora();shade(shoreM,true,false);
  sc.traverse(o=>{if(o.isInstancedMesh&&o.material.isMeshPhongMaterial)shade(o.material,false,true)})};

// ঘাসের গোছা: কয়েকটি সরু বাঁকা পাতা
const blade=[];for(let i=0;i<5;i++){const a=i*1.26,c=Math.cos(a),s=Math.sin(a),l=.35+i*.07;
  blade.push(c*.1-s*.12,0,s*.1+c*.12, c*.1+s*.12,0,s*.1-c*.12, c*l,1-i*.08,s*l)}
const tuft=new T.BufferGeometry();tuft.setAttribute('position',new T.Float32BufferAttribute(blade,3));tuft.computeVertexNormals();
let own;const old=fx2;
fx2=function(fx,fz){old(fx,fz);TM.value=performance.now()/1000;
  if(own===sc)return;own=sc;const banks=[];
  sc.children.forEach(o=>{if(!o.isInstancedMesh)return;const p=o.geometry.parameters||{};
    if(p.radiusTop==.62){banks.push(o);shade(o.material,true,false)}
    else if(p.radiusTop==.5||p.widthSegments==9)shade(o.material,false,true)});
  const total=Q<2?1800:6000,mat=new T.MeshLambertMaterial({side:T.DoubleSide});shade(mat,false,true);
  const m4=new T.Matrix4(),o=new T.Object3D(),col=new T.Color(),C_=[0x55722f,0x6d8a38,0x8a9448,0x3f5e2b];
  // পাড়কে কয়েক ভাগে ভাগ করা হয়, যাতে পর্দার বাইরের ঘাস আঁকা না হয়
  for(let a=0;a<banks.length;a++){const b=banks[a],per=Math.max(8,Math.round(total/b.count)),step=16;
    for(let j=0;j<b.count;j+=step){const n=Math.min(step,b.count-j),g=tuft.clone(),im=new T.InstancedMesh(g,mat,n*per),box=new T.Box3();
      for(let k=0;k<n*per;k++){b.getMatrixAt(j+(k/per|0),m4);const q=R()*6.283,r=Math.sqrt(R())*.6,h=R()<.07?2.6+R()*2:.8+R()*1.3;
        o.position.set(Math.cos(q)*r,.5,Math.sin(q)*r).applyMatrix4(m4);box.expandByPoint(o.position);
        o.rotation.y=R()*6;o.scale.set(h*.9,h,h*.9);o.updateMatrix();im.setMatrixAt(k,o.matrix);im.setColorAt(k,col.set(C_[R()*4|0]))}
      g.boundingSphere=box.getBoundingSphere(new T.Sphere());g.boundingSphere.radius+=6;sc.add(im)}}
};
})();

/* ===== ঢাকা মহানগর: সদরঘাটের পেছনে ঘন ভবন, রাস্তা, দোকান, দূরের স্কাইলাইন ===== */
(()=>{
const win=tex(64,128,q=>{q.fillStyle='#fff';q.fillRect(0,0,64,128);for(let y=6;y<104;y+=14){q.fillStyle='#b9b4aa';q.fillRect(0,y+10,64,2);
  for(let x=4;x<60;x+=12){q.fillStyle=R()<.2?'#6d7f86':'#2f3f49';q.fillRect(x,y,7,9)}}
  for(let x=0;x<64;x+=13){q.fillStyle=['#a8432f','#1f6d52','#27558c','#c79a2b','#555'][x/13|0];q.fillRect(x,112,11,16)}});
function city(){
  const cells=new Map(),road=[],o=new T.Object3D(),col=new T.Color(),cx=W3[0][0],cz=W3[0][1];
  const put=(x,z,w,h,d,c)=>{const k=(x/220|0)+','+(z/220|0);let a=cells.get(k);if(!a)cells.set(k,a=[]);a.push([x,z,w,h,d,c])};
  const C_=[0xd9d2c3,0xb86f58,0x9fb3b8,0xe6e2d8,0xc4a062,0x9c8f86,0xcfc4b4,0x8fa08a];
  const clear=(x,z)=>(x<-62||z<-250||x>230&&z<150)&&!(x>-62&&x<230&&z>-250)&&(x<0||activeRoute.every(n=>Math.hypot(N[n][0]-x,N[n][1]-z)>240));
  for(let x=-850;x<=620;x+=19)for(let z=-850;z<=620;z+=19){
    const px=cx+x+R()*3,pz=cz+z+R()*3;if(!clear(x,z)||(x<0&&z>480&&R()<.6))continue;
    put(px,pz,21,1.6,21,0x57544e);
    if((Math.round((x+850)/19))%5==0||(Math.round((z+850)/19))%6==0)continue; // রাস্তা
    const far=Math.hypot(x,z),h=far<160?7+R()*14:far<450?10+R()*26:14+R()*(R()<.12?80:30);
    put(px,pz,12+R()*5,h,12+R()*5,C_[R()*8|0]);
    if(R()<.3)put(px+R()*4-2,pz+R()*4-2,4,h+3,4,0x8b8f92); // ছাদের পানির ট্যাংক
  }
  const box=new T.BoxGeometry(1,1,1),mat=new T.MeshLambertMaterial({map:win});
  for(const a of cells.values()){const m=new T.InstancedMesh(box.clone(),mat,a.length),b=new T.Box3(),p=new T.Vector3();
    a.forEach((v,i)=>{o.position.set(v[0],v[3]/2+(v[3]>2?1.4:0),v[1]);o.scale.set(v[2],v[3],v[4]);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,col.set(v[5]));b.expandByPoint(p.set(v[0],v[3]/2,v[1]))});
    m.geometry.boundingSphere=b.getBoundingSphere(new T.Sphere());m.geometry.boundingSphere.radius+=60;sc.add(m)}

}
let own;const old=fx2;
fx2=function(fx,fz){old(fx,fz);
  if(own!==sc){own=sc;if(origin==0||dest==-1)city()}
  const x=G.x-W3[0][0],z=G.z-W3[0][1];
  if(x<-46&&x>-900&&z<470&&z>-900){G.x=W3[0][0]-46;G.v*=.9}
  if(z<-246&&z>-500)G.z=W3[0][1]-246;
};
})();

/* ===== মানুষ: মুখ, হাত-পা, লুঙ্গি/প্যান্ট/শাড়ি ===== */
(()=>{
const leg=new T.CylinderGeometry(.09,.07,.8,6),torso=new T.CylinderGeometry(.27,.2,.72,8),skirt=new T.CylinderGeometry(.2,.32,.85,8),
  arm=new T.CylinderGeometry(.07,.055,.68,5),head=new T.SphereGeometry(.17,9,7),eye=new T.BoxGeometry(.04,.025,.02),hair=new T.SphereGeometry(.185,9,5,0,6.29,0,1.5);
const pick=a=>a[R()*a.length|0];
person=function(p,x,y,z){const g=new T.Group(),shirt=pick([0xc93c4a,0x3567c9,0xe0d6c2,0x1fa79a,0xf4f4f0,0x6b4a8a,0x3a4a3a]),low=pick([0x2b2f45,0x3d3d3d,0x5a6b7a,0x6e3b3b]),
  skin=pick([0xb07a55,0x96603f,0xc08a62]),kind=R(),stride=R()<.4?.28:0;
 for(const s of[-1,1]){if(kind>.35){const l=add(g,leg,low,s*.11,.42,s*stride*.25);l.rotation.x=s*stride}
   const a=add(g,arm,shirt,s*.33,1.12,-s*stride*.2);a.rotation.z=s*.12;a.rotation.x=-s*stride;
   ball(g,skin,s*.38,.77,0,.06,.08,.06);ball(g,0x1b1210,s*.11,.05,.05,.09,.05,.15);add(g,eye,0x140c08,s*.06,1.72,.162)}
 if(kind<=.35)add(g,skirt,kind<.18?shirt:low,0,.47,0);
 add(g,torso,shirt,0,1.18,0).scale.z=.68;add(g,arm,skin,0,1.56,0).scale.set(1,.2,1);
 ball(g,skin,0,1.7,0,1,1.12,1).geometry=head;ball(g,skin,0,1.68,.17,.03,.045,.035);
 add(g,hair,kind<.18?shirt:0x17100c,0,1.73,-.025);
 g.scale.setScalar(.95+R()*.15);g.position.set(x,y,z);p.add(g);return g};
})();

/* ===== দ্রুত Go (লোডিং পর্দা) ও ফ্রেম অনুযায়ী রেজোলিউশন ===== */
(()=>{
const ov=document.createElement('div');ov.textContent='যাত্রা প্রস্তুত হচ্ছে…';
ov.style.cssText='position:fixed;inset:0;z-index:999;display:none;place-items:center;background:#07182b;color:#fff;font-size:22px';document.body.append(ov);
let busy=false,pass=false;
document.addEventListener('click',e=>{const b=e.target.closest('#go');if(!b||pass||P.fuel<30||P.hp<20)return;
  e.stopImmediatePropagation();if(busy)return;busy=true;ov.style.display='grid';
  setTimeout(()=>{pass=true;try{b.click()}finally{pass=false;requestAnimationFrame(()=>requestAnimationFrame(()=>{ov.style.display='none';busy=false}))}},60)},true);

})();

/* ===== সেতুর ওপর চলন্ত গাড়ি ও বাস ===== */
(()=>{
const side=(pts,w,bev)=>{const sh=new T.Shape();pts.forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));
  const g=new T.ExtrudeGeometry(sh,{depth:w,bevelEnabled:true,bevelThickness:bev,bevelSize:bev,bevelSegments:3});g.translate(0,0,-w/2);return g};
const wheel=new T.CylinderGeometry(.55,.55,.4,16).rotateX(Math.PI/2),rim=new T.CylinderGeometry(.3,.3,.44,10).rotateX(Math.PI/2),lamp=new T.BoxGeometry(.12,.22,.5);
let own,parts,cars,last=0;
function make(){own=window.BR.sc;
  let env=null;me.traverse(o=>{if(!env&&o.isMesh&&o.material.envMap)env=o.material.envMap});
  const M_=(c,m,r,x={})=>new T.MeshStandardMaterial(Object.assign({color:c,metalness:m,roughness:r,envMap:env},x));
  cars=Array.from({length:Q<2?10:18},(_,i)=>({bus:i%5==4,lane:i%2?1:-1,w:R()*320-160,v:9+R()*6,c:[0xb5121b,0xe8e8e8,0x1c3f7c,0x2a2d31,0x9aa0a6,0x1e6b4a,0xd9981e][R()*7|0]}));
  const car=side([[-3,.6],[3,.6],[3.1,1.3],[1.7,1.55],[.8,2.5],[-1.3,2.55],[-2.2,1.7],[-3,1.55]],2.3,.22),
    glass=side([[1.45,1.65],[.75,2.35],[-1.2,2.38],[-1.85,1.7]],2.78,.03),
    bus=side([[-5,.7],[5,.7],[5.1,3.3],[4.6,3.9],[-4.9,3.9]],2.5,.25),bg=side([[-4.5,2.2],[4.9,2.2],[4.9,3.25],[-4.5,3.25]],3.02,.03);
  const paint=M_(0xffffff,.65,.25),gl=M_(0x0d1a24,.9,.06),tyre=M_(0x111111,0,.9),steel=M_(0xcfd4da,1,.25),
    head=M_(0xffffff,0,.4,{emissive:0xfff2c0}),tail=M_(0x550000,0,.4,{emissive:0xff1a10});
  const im=(g,m,n)=>{const o=new T.InstancedMesh(g,m,n);o.frustumCulled=false;own.add(o);return o};
  const nc=cars.filter(c=>!c.bus).length,nb=cars.length-nc,n=cars.length;
  parts={body:im(car,paint,nc),glass:im(glass,gl,nc),bus:im(bus,paint,nb),bg:im(bg,gl,nb),wheel:im(wheel,tyre,n*4),rim:im(rim,steel,n*4),head:im(lamp,head,n*2),tail:im(lamp,tail,n*2)};
  const col=new T.Color();let a=0,b=0;for(const c of cars)c.bus?parts.bus.setColorAt(b++,col.set(c.c)):parts.body.setColorAt(a++,col.set(c.c));
}
const base=new T.Object3D(),o=new T.Matrix4(),t=new T.Matrix4();
const old=fx2;
fx2=function(fx,fz){old(fx,fz);const B=window.BR;if(!B||B.sc!==sc||!me)return;if(own!==sc)make();
  const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
  let a=0,b=0;cars.forEach((c,i)=>{c.w+=c.lane*c.v*dt;if(c.w>163)c.w=-163;if(c.w<-163)c.w=163;
    const e=c.lane*2.6;base.position.set(B.x+Math.cos(B.y)*c.w+Math.sin(B.y)*e,33.2,B.z-Math.sin(B.y)*c.w+Math.cos(B.y)*e);
    base.rotation.y=B.y+(c.lane<0?Math.PI:0);base.updateMatrix();const m=base.matrix,h=c.bus?5.2:3.1;
    const put=(k,j,x,y,z)=>parts[k].setMatrixAt(j,o.copy(m).multiply(t.makeTranslation(x,y,z)));
    if(c.bus){put('bus',b,0,0,0);put('bg',b++,0,0,0)}else{put('body',a,0,0,0);put('glass',a++,0,0,0)}
    let k=0;for(const x of[-(h-1.2),h-1.2])for(const z of[-1.35,1.35]){put('wheel',i*4+k,x,.55,z);put('rim',i*4+k++,x,.55,z)}
    [-.75,.75].forEach((z,j)=>{put('head',i*2+j,h+.25,1.15,z);put('tail',i*2+j,-h-.22,1.25,z)})});
  for(const k in parts)parts[k].instanceMatrix.needsUpdate=true;
};
})();
