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
const oldFx=fx2;
fx2=function(fx,fz){
  oldFx(fx,fz);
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
  // Color grading (সময় অনুযায়ী)
  const key=Q+','+G.vn;
  if(key!=gradeKey){gradeKey=key;$('c').style.filter=Q<2?'none':
    night?'contrast(1.08) saturate(.95) brightness(1.03)':
    G.vn>=2?'contrast(1.06) saturate(1.14) sepia(.08)':'contrast(1.06) saturate(1.1)'}
};
// ছবির মতো সবুজাভ-ধূসর নদীর পানি (দিনের পরিষ্কার আবহাওয়ায়)
const oldSky=skyApply;
skyApply=function(sky,top){
  oldSky(sky,top);
  if(!G.vn||G.vn==0){if(![1,3,4,5].includes(G.vw))water.material.uniforms.mud.value.set(0x56603f)}
};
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
