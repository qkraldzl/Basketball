// 연습에서 공이 돌아오는 시간: 골대나 바닥에서 튄 뒤 몇 초 만에 손에 들어오는가
module.exports=async(p)=>{const r=await p.evaluate(()=>{const {uo,ua,Nn}=__g.rules,out={};let sd=5;const R=()=>(sd=sd*16807%2147483647)/2147483647;
 for(const mv of [0,1])for(const kind of ['jump','dunk']){const o={made:[],miss:[],late:0,bounces:[]};
  for(let n=0;n<60;n++){const S=uo({seed:n+1,solo:true,practice:true});S.free=true;for(let k=0;k<70;k++)ua(S,[Nn(),Nn()]);const q=S.players[0],a=(R()-.5)*2.4,d=kind==='dunk'?3.4:3+R()*5;Object.assign(q,{x:Math.sin(a)*d,z:Math.cos(a)*d*.9+.4,vx:0,vz:0,act:null});
   let rel=0,end=0,made=0,fl=0,got=0;for(let k=0;k<1200;k++){const I=Nn();if(!rel){I.shoot=kind==='dunk'?true:k<50+R()*14;if(kind==='dunk'){I.mx=-q.x/3;I.mz=-q.z/3;I.sprint=true}}else if(mv){I.mx=Math.sin(k/60);I.mz=Math.cos(k/45)}
    ua(S,[I,Nn()]);for(const v of S.events.splice(0)){if(v.e==='release'||v.e==='dunk'||v.e==='dunkMiss')rel=k;if(v.e==='score')made=1;if(rel&&!end&&v.e==='bounce'&&S.ball.state==='air')end=k;if(end&&v.e==='bounce'&&S.ball.state==='air')fl++}
    if(rel&&k>rel+5&&S.ball.state==='held'){got=k;break}}
   if(!got)o.late++;else if(end){(made?o.made:o.miss).push((got-end)/120);o.bounces.push(fl)}}
  const f=a=>a.length?a.length+'번 평균 '+(a.reduce((x,y)=>x+y)/a.length).toFixed(2)+'초, 최대 '+Math.max(...a).toFixed(2):'-';out[kind+(mv?' 움직이며':' 서서')]={들어감:f(o.made),빗나감:f(o.miss),못받음:o.late,튄횟수최대:Math.max(0,...o.bounces)}}return out});for(const k in r)console.log(k,JSON.stringify(r[k]))}
