// 숫자로 재기: 3점 성공률(전문 선수와 보통 선수), 컴퓨터끼리 3대3의 패스 가로채기, 느슨한 상대의 실력
module.exports=async(p)=>{const r=await p.evaluate(()=>{
 const {uo,ua,Nn,Ru,seatStats,EASY}=__g.rules,out={},J=1/120;let sd=7;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},G=()=>Math.sqrt(-2*Math.log(R()+1e-9))*Math.cos(6.283*R());
 // 1) 비어 있는 3점: 손을 떼는 시간이 평균 dt초 어긋날 때
 const three=(st,dt,near)=>{let made=0,N=260;for(let i=0;i<N;i++){const S=uo({seed:i*7+3,solo:true,practice:true,mode:'x',stats:[st,{}]});for(let k=0;k<70;k++)ua(S,S.players.map(()=>Nn()));const q=S.players[0],a=(R()-.5)*2.2,d=near||7.1;Object.assign(q,{x:Math.sin(a)*d*.93,z:Math.abs(Math.cos(a))*d+(near?0:.1),vx:0,vz:0,act:null});S.phase='live';S.manual=true;const e=G()*dt;let up=false,ok=0;
   for(let k=0;k<420;k++){const I=Nn();const A=q.act;if(A&&A.cat==='shot'&&!A.done&&A.t>=.48+e-J)up=true;I.shoot=!up;ua(S,S.players.map((_,j)=>j?Nn():I));if(S.events.some(v=>v.e==='score')){ok=1;break}S.events.length=0}made+=ok}return Math.round(100*made/N)};
 out.three={normal:[.02,.05,.09].map(d=>three({},d)),shooter:[.02,.05,.09].map(d=>three({three:1},d)),mid_normal:three({},.05,4.2),mid_shooter:three({three:1},.05,4.2)};
 // 2) 컴퓨터끼리
 const game=(easy,sec)=>{const o={pass:0,cut:0,steal:0,viol:0,pts:[0,0],poss:[0,0],fg:[0,0],tr:[0,0],gap:0,gn:0,back:0,score:0};for(let g=0;g<6;g++){const m=new Ru({n:6,seats:Array(6).fill(null),seed:g*31+5,send(){},first:0});
   if(easy&&seatStats){for(const q of m.S.players)if(q.tm){m.M[q.i].easy=true;Object.assign(q.st,EASY)}}
   let by=-1,t0=performance.now();for(let k=0;k<sec*120&&m.S.phase!=='over'&&performance.now()-t0<9000;k++){const n0=m.S.events.length;m.tick(Nn());for(const v of m.S.events.splice(0)){const tm=v.p>=0?m.S.players[v.p].tm:0;if(v.e==='pass')o.pass++;if(v.e==='pickup'&&v.cut)o.cut++;if(v.e==='steal')o.steal++;if(v.e==='violation')o.viol++;if(v.e==='score'){o.pts[tm]+=v.pts;o.fg[tm]++;by=tm;o.score++}if(v.e==='release')o.tr[tm]++;if(v.e==='check'){o.poss[tm]++;if(by>=0){tm===by&&o.back++;by=-1}}}
    const b=m.S.ball;if(k%30===0&&b.state==='held'&&m.S.phase==='live'){const h=m.S.players[b.owner];if(h.tm===0){let d=9;for(const q of m.S.players)if(q.tm===1)d=Math.min(d,Math.hypot(q.x-h.x,q.z-h.z));o.gap+=d;o.gn++}}}}
  o.gap=+(o.gap/o.gn).toFixed(2);o.cutPct=+(100*o.cut/o.pass).toFixed(1);return o};
 out.even=game(false,150);out.easy=game(true,150);return out});for(const k in r)console.log(k,JSON.stringify(r[k]))}
