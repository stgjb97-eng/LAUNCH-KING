(()=>{
const css=document.createElement('style');css.textContent=`
/* হোম */
#home #inst{background:#e9b93e;color:#1b1200;border:2px solid #e9b93e;border-radius:8px;min-height:52px;padding:8px 18px;font-weight:700}
#home #set{background:#fff;color:#111;border-color:#fff}
/* ঘাট */
#port.show{display:flex;flex-direction:column;flex-wrap:nowrap;gap:6px;overflow:hidden;background:url(home-scene.jpg) center/cover}
#port>*{flex:none}
#port.more{overflow:auto;background:linear-gradient(#0008,#000c),url(home-scene.jpg) center/cover}
#mtop{display:flex;gap:6px;align-items:stretch;overflow-x:auto}
#mtop>*{flex:none;font-size:13px;border-radius:9px;background:#111c26d9;color:#fff;padding:5px 12px;text-align:center}
#mtop .name{background:#fff;color:#b3122a;border:3px double #b3122a;text-align:left;font-weight:800}
#mtop .name small{display:block;color:#222}
#mtop .gold{background:#e9b93e;color:#1b1200;font-weight:700;margin:0}
#mtop .back{align-self:stretch}
#port #mbottom #rt{display:none}
#pauseResume{background:#b3122a!important}
#mgap{flex:1 0 0!important;min-height:0}
#mchips{display:flex;gap:6px;overflow-x:auto}
#mchips button{flex:none;border-radius:30px;background:#111c26d9;font-size:13px}
#mbottom{display:flex;gap:8px;align-items:stretch}
#port #mbottom #dst{display:flex;flex-wrap:nowrap;flex:1;min-width:0;overflow-x:auto;max-width:none;width:auto;gap:7px}
#port #mbottom #dst button{flex:0 0 140px;background:#f6f4ea;color:#b3122a;font-size:17px;border:2px solid #f6f4ea;outline:0}
#port #mbottom #dst small{display:block;color:#14663f;font-size:12px}
#port #mbottom #dst button.on{background:#13807a;color:#fff;border-color:#e9b93e}
#port #mbottom #dst button.on small{color:#fff}
#port #mbottom #go{width:110px;flex:none;background:#b3122a;color:#fff;font-size:24px;border:3px solid #e0485a}
#mmore{display:none;flex-direction:column;gap:8px;background:#071521ee;border-radius:12px;padding:10px}
#port.more #mmore{display:flex}
#port.more #mgap{display:none}
/* বিরতি */
#pauseRestart{display:none}
#pauseScreen .pause-head{justify-content:center;flex-direction:column-reverse}
#pauseScreen .pause-head span{font-size:0}
#pauseScreen .pause-head span:after{content:'Game paused';font-size:13px;font-weight:400}
#pauseSettings{background:#fff!important;color:#111}
#pauseQuit{grid-column:1/-1}
`;document.head.append(css);

const q=id=>document.getElementById(id);
const make=(tag,id,html)=>{const e=document.createElement(tag);if(id)e.id=id;e.innerHTML=html||'';return e};
const port=q('port');

const inst=make('button','inst','⤓ Install game');inst.onclick=install;
q('set').before(inst);

const top=make('div','mtop'),gap=make('div','mgap'),chips=make('div','mchips'),bottom=make('div','mbottom'),more=make('div','mmore');
const name=make('div');name.className='name';
const cash=make('div'),fuel=make('button'),hull=make('button');
const change=q('bg');change.className='gold';change.innerHTML='<small>লঞ্চ, রং, নাম, হর্ন</small><br>লঞ্চ পরিবর্তন';
const map=make('button','', 'Map');map.onclick=()=>openMap();
const back=port.querySelector('.back');back.textContent='←';
fuel.onclick=hull.onclick=()=>q('br').click();
top.append(name,cash,fuel,hull,change,q('bw'),map,back);

const moreBtn=make('button','','আরও');
moreBtn.onclick=()=>{port.classList.toggle('more');port.scrollTop=0};
chips.append(q('bt'),moreBtn,q('bro'));

const from=q('from');
const extra=make('div');extra.className='row';
extra.append(q('bn'),q('bc'),q('bh'),q('bu'),q('br'));
more.append(make('b','','যাত্রার শুরু'),from,extra,q('ln'),q('stat'));

q('go').textContent='Go';
bottom.append(q('dst'),q('go'));

[...port.children].forEach(e=>e.style.display='none');
port.append(top,gap,chips,more,bottom);

const obs=new MutationObserver(()=>draw());
const watch=()=>obs.observe(q('dst'),{childList:true});
function draw(){
  obs.disconnect();
  name.innerHTML=placeName(origin)+'<small>'+L[P.cur].n+'</small>';
  cash.innerHTML='<small>Cash</small><br><b>'+tk(P.cash)+'</b>';
  fuel.innerHTML='<small>Fuel</small><br><b>'+Math.round(P.fuel)+'%</b>';
  hull.innerHTML='<small>Hull</small><br><b>'+Math.round(P.hp)+'%</b>';
  [...q('dst').children].forEach((b,i)=>{
    const r=routeFor(origin,i+1);
    b.innerHTML='<b>'+D[i][0]+'</b><small>'+(r.length&&origin!==i+1
      ?'up to '+tk(fare(i))+'<br>'+(rlen(i)||D[i][1]).toFixed(0)+' km':'রুট নেই')+'</small>';
  });
  watch();
}
watch();

/* বিরতি মেনুতে Leaderboard */
const pause=q('pauseScreen');
function addBoard(){
  const row=pause.querySelector('.pause-actions');
  if(!row||q('pauseBoard'))return;
  const b=make('button','pauseBoard','Leaderboard');
  b.onclick=()=>say((P.best||[]).map((t,i)=>(i+1)+'. '+t[0]+' · '+tk(t[1])).join(' | ')||'এখনো কোনো ট্রিপ নেই।');
  q('pauseQuit').before(b);
}
new MutationObserver(addBoard).observe(pause,{childList:true,subtree:true});
addBoard();
})();
