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
const foamTex=tex(64,64,q=>{for(let i=0;i<260;i++){const x=R()*64,a=1-Math.abs(x-32)/32;q.fillStyle='rgba(255,255,255,'+a*.8+')';q.beginPath();q.arc(x,R()*64,1+R()*3,0,7);q.fill()}});
foamTex.wrapT=T.RepeatWrapping;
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
  p.needsUpdate=true;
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
