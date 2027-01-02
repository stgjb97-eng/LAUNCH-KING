// বাংলাদেশ নদী ম্যাপ — world(), openMap() বদলায়; গেমপ্লে ও রুট লজিক আগের মতোই
(()=>{
const W=1199,H=1312,img=new Image;img.src='bd-map.jpg';
const P=s=>s.split(' ').map(p=>p.split(',').map(Number));
// ছবির নদী বরাবর প্রতিটি রুট-অংশ (নোড নম্বর: 0 ঢাকা, 1–12 গন্তব্য, 13–15 বাঁক)
const E={'0-13':'600,580 630,590 665,605 700,622 720,635','13-1':'720,635 735,655 752,672 757,690',
'1-14':'757,690 752,715 740,738','14-2':'740,738 715,755 690,750 668,740','14-4':'740,738 735,765 750,795 765,820 765,842',
'2-3':'668,740 685,765 690,790 680,820 660,850 640,868 622,878','4-10':'765,842 785,865 790,890','10-5':'790,890 770,900 750,905 735,920',
'3-6':'622,878 610,910 600,940 610,975 610,1010','2-7':'668,740 630,732 600,752 570,785 535,830','3-8':'622,878 595,900 575,920 565,940',
'4-9':'765,842 735,838 705,845 680,850','5-11':'735,920 765,950 785,975 800,985','11-15':'800,985 850,1010 920,1030','15-12':'920,1030 980,1070 1030,1085'};
E['0-1']=E['0-13']+' '+E['13-1'];
const seg=(a,b)=>E[a+'-'+b]?P(E[a+'-'+b]):E[b+'-'+a]?P(E[b+'-'+a]).reverse():[];
const path=()=>{const r=activeRoute.filter(n=>n<16);return r.flatMap((n,i)=>i?seg(r[i-1],n):[])};
const along=(p,t)=>{const d=p.slice(1).map((q,i)=>Math.hypot(q[0]-p[i][0],q[1]-p[i][1]));let s=d.reduce((a,b)=>a+b,0)*t,i=0;
 while(i<d.length-1&&s>d[i])s-=d[i++];const a=p[i],b=p[i+1],f=d[i]?Math.min(1,s/d[i]):0;return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,Math.atan2(b[0]-a[0],a[1]-b[1])]};
const boatPos=p=>{if(!G||p.length<2)return null;const all=rlen(dest)*PER_KM;return along(p,Math.max(0,Math.min(1,1-remain()/all)))};
// গন্তব্যের পিন (D-এর ক্রমে, শুরুতে ঢাকা)
const PIN=P('638,543 776,686 661,735 616,880 769,842 745,921 610,1010 535,830 565,940 680,850 790,890 788,984 1044,1083');
// ছবিতে আগে থেকেই যাদের সাইনবোর্ড আছে
const HAS=[0,1,2,3,4,5,11,12];
// নতুন জায়গা যোগ করতে এখানে এক লাইন: [নাম, x, y] (x,y = bd-map.jpg-এর পিক্সেল)। এগুলো শুধু সাইনবোর্ড, রুট নয়
const MORE=[['নারায়ণগঞ্জ',668,566],['ফতুল্লা',628,592],['ইলিশা',752,805],['হিজলা',722,728],['ঝালকাঠি',622,762],['আমতলী',588,915]];
function board(m,t,x,y,s,bg){m.font=`700 ${15*s}px sans-serif`;const w=m.measureText(t).width+14*s,h=23*s;
 m.fillStyle=bg;m.strokeStyle='#fff';m.lineWidth=1.5*s;m.beginPath();m.rect(x-w/2,y-h-11*s,w,h);m.fill();m.stroke();
 m.beginPath();m.moveTo(x,y-11*s);m.lineTo(x,y);m.stroke();m.fillStyle='#fff';m.textAlign='center';m.textBaseline='middle';m.fillText(t,x,y-11*s-h/2)}
// ছবির ভুল বানান ঢেকে ঠিক লেখা
function fix(m,t,x,y,w,h,bg){m.fillStyle=bg;m.fillRect(x,y,w,h);m.fillStyle='#fff';m.font='700 18px sans-serif';m.textAlign='center';m.textBaseline='middle';m.fillText(t,x+w/2,y+h/2+1)}
function paint(m,w,h,cx,cy,k,dash,mini){
 m.setTransform(1,0,0,1,0,0);m.fillStyle='#0b3a63';m.fillRect(0,0,w,h);m.setTransform(k,0,0,k,w/2-cx*k,h/2-cy*k);
 if(!img.complete||!img.naturalWidth)return;m.drawImage(img,0,0,W,H);
 fix(m,'ভোলা',791,829,50,27,'#111');fix(m,'পায়রা সেতু',540,792,88,26,'#123a6b');fix(m,'পদ্মা নদী',236,488,100,36,'#123a6b');
 const p=path();if(p.length>1){m.lineJoin=m.lineCap='round';const line=()=>{m.beginPath();p.forEach((q,i)=>m[i?'lineTo':'moveTo'](q[0],q[1]));m.stroke()};
  m.strokeStyle='#fff';m.lineWidth=(mini?12:7)/Math.max(1,k);line();m.setLineDash([11,7]);m.lineDashOffset=-dash;m.strokeStyle='#e8101c';m.lineWidth=(mini?8:4.5)/Math.max(1,k);line();m.setLineDash([])}
 if(!mini){const names=['ঢাকা',...D.map(d=>d[0])],s=Math.max(.7,Math.min(1.1,1/k));
  PIN.forEach((q,i)=>{const on=i==dest+1,fr=i==origin;if(on||fr){m.strokeStyle=on?'#ffe14d':'#28e07a';m.lineWidth=4;m.beginPath();m.arc(q[0],q[1],17,0,7);m.stroke()}
   if(!HAS.includes(i))board(m,names[i],q[0],q[1],s*.9,on?'#b3122a':'#123a6b')});
  if(k>1.1)MORE.forEach(([t,x,y])=>board(m,t,x,y,.65,'#14663f'))}
 const b=boatPos(p);if(b){m.save();m.translate(b[0],b[1]);m.rotate(b[2]);const z=(mini?2.4:1.5)/Math.max(1,k);m.scale(z,z);m.fillStyle='#ffb000';m.strokeStyle='#000';m.lineWidth=1.5;m.beginPath();m.moveTo(0,-11);m.lineTo(7,8);m.lineTo(0,4);m.lineTo(-7,8);m.closePath();m.fill();m.stroke();m.restore()}
}
let dash=0;
window.world=function(m,w,h,v,u,labels){dash+=1;
 if(!labels){const p=path(),b=boatPos(p)||PIN[origin];paint(m,w,h,b[0],b[1],1.5,dash,true)}else paint(m,w,h,W/2,H/2,Math.min(w/W,h/H),0,false)};
const box=document.createElement('div');box.style.cssText='position:fixed;inset:0;z-index:70;display:none;background:#0b3a63;touch-action:none';
const btn='background:#b81f2b;color:#fff;border:0;border-radius:8px;padding:10px 14px;font-size:16px;min-width:46px';
box.innerHTML=`<canvas style="width:100%;height:100%;touch-action:none"></canvas><div style="position:absolute;right:8px;top:8px;display:flex;gap:6px">${['＋','－','পুরো ম্যাপ','আমার রুট','✕'].map(t=>`<button style="${btn}">${t}</button>`).join('')}</div><div style="position:absolute;left:8px;right:8px;bottom:8px;background:#000c;color:#fff;border-radius:8px;padding:8px;font-size:14px;text-align:center"></div>`;
document.body.append(box);
const c=box.querySelector('canvas'),info=box.lastElementChild,[zi,zo,full,mine,close]=box.querySelectorAll('button'),v={x:W/2,y:H/2,k:.4};
let open=false,was=0,moved=0,pd=0;const pts=new Map;
const fit=()=>Math.min(innerWidth/W,innerHeight/H),zoom=f=>v.k=Math.max(fit(),Math.min(4,v.k*f));
const all=()=>{v.x=W/2;v.y=H/2;v.k=fit()};
const route=()=>{const p=path();if(p.length<2)return all();const X=p.map(q=>q[0]),Y=p.map(q=>q[1]),a=Math.min(...X),b=Math.max(...X),d=Math.min(...Y),e=Math.max(...Y);v.x=(a+b)/2;v.y=(d+e)/2;v.k=Math.max(fit(),Math.min(2.5,.7*Math.min(innerWidth/(b-a+1),innerHeight/(e-d+1))))};
function text(){const km=rlen(dest),kn=L[P.cur].v+P.up,min=Math.round(km/(kn*1.852)*60);
 info.textContent=`${placeName(origin)} → ${D[dest][0]} · প্রায় ${km.toFixed(0)} কিমি · গতি ${kn.toFixed(1)} নট · সময় ${min/60|0} ঘণ্টা ${min%60} মিনিট`+(G?` · বাকি ${(remain()/PER_KM).toFixed(0)} কিমি`:'')}
function frame(){if(!open)return;const r=Math.min(devicePixelRatio,2),w=c.clientWidth*r|0,h=c.clientHeight*r|0;if(c.width!=w||c.height!=h){c.width=w;c.height=h}
 paint(c.getContext('2d'),w,h,v.x,v.y,v.k*r,dash+=.4,false);text();requestAnimationFrame(frame)}
window.openMap=()=>{if(open)return;open=true;was=G&&G.pause;if(G)G.pause=1;box.style.display='block';route();frame()};
close.onclick=()=>{open=false;box.style.display='none';if(G)G.pause=was};
zi.onclick=()=>zoom(1.4);zo.onclick=()=>zoom(1/1.4);full.onclick=all;mine.onclick=route;
c.onpointerdown=e=>{if(!pts.size)moved=0;pts.set(e.pointerId,[e.clientX,e.clientY]);c.setPointerCapture(e.pointerId)};
c.onpointermove=e=>{const o=pts.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];moved+=Math.abs(dx)+Math.abs(dy);pts.set(e.pointerId,[e.clientX,e.clientY]);
 if(pts.size==1){v.x=Math.max(0,Math.min(W,v.x-dx/v.k));v.y=Math.max(0,Math.min(H,v.y-dy/v.k))}else{const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)zoom(d/pd);pd=d;moved=99}};
c.onpointerup=c.onpointercancel=e=>{pts.delete(e.pointerId);pd=0;if(G||moved>10||e.type!='pointerup')return;
 const x=v.x+(e.clientX-innerWidth/2)/v.k,y=v.y+(e.clientY-innerHeight/2)/v.k,i=PIN.findIndex(q=>Math.hypot(q[0]-x,q[1]-y)<26/Math.min(1,v.k));
 if(i>0&&i!=origin&&routeFor(origin,i).length){dest=i-1;menu();const b=$('dst').children[dest];if(b)b.classList.add('on')}};
c.onwheel=e=>zoom(e.deltaY<0?1.15:1/1.15);
$('map').onclick=window.openMap;
img.onload=()=>{drawRoute();$('rt').onclick=window.openMap};
})();
