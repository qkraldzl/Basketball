// 같은 팀 컴퓨터가 쓸 만한지 재기. 사람 자리에 서로 다른 사람 흉내를 앉히고 4경기씩 한다
//  idle=가만히 서 있는 사람, chase=공만 쫓고 던질 줄 모르는 사람, ok=보통 사람(예전 컴퓨터 판단)
module.exports=async(p)=>{const r=await p.evaluate((WHO)=>{const {Nn,Ru,seatStats,EASY,Z1}=__g.rules,out={};
 for(const who of WHO)for(const old of [1,0])for(const easy of (process=>[0,1])()){const o={pts:[0,0],mateFG:0,mateShot:0,mateGot:0,pass:0,cut:0,steal:0,openLook:0,look:0,n:0,free:0,fn:0,flip:0,near:0,viol:0,poss:[0,0],why:{}};
  for(let g=0;g<10;g++){const seats=Array(6).fill(null);seats[0]={id:'h',kit:0};const m=new Ru({n:6,seats,seed:g*37+11,send(){},first:g%2?3:0});seatStats(m,seats);
   for(const q of m.S.players){if(q.i&&!q.tm)m.M[q.i].pro=!old;if(q.tm){m.M[q.i].easy=!!easy;Object.assign(q.st,easy?EASY:{spd:1,handle:1,shot:1,steal:1})}}
   const H=JSON.parse(JSON.stringify(m.M[0]));const t0=performance.now();
   for(let off=-1,k=0;k<70*120&&m.S.phase!=='over'&&performance.now()-t0<1500;k++){const S=m.S,h=S.players[0],b=S.ball;let I=Nn();
    if(who==='ok')I=Z1(S,h,H,m.human,1/120);else if(who==='chase'){const dx=b.x-h.x,dz=b.z-h.z,q=Math.hypot(dx,dz);if(q>.6&&!(b.state==='held'&&b.owner===0)){I.mx=dx/q;I.mz=dz/q}if(b.state==='held'&&b.owner===0&&S.phase==='live'&&k%100===0)I.pass=true}
    else if(b.state==='held'&&b.owner===0&&S.phase==='live'&&k%200===0)I.pass=true;
    m.tick(I);o.n++;if(k%12===0&&S.phase==='live')for(const q of [S.players[1],S.players[2]]){const v=Math.hypot(q.vx,q.vz),L=q.lv;if(L&&v>1.2&&L[2]>1.2&&(q.vx*L[0]+q.vz*L[1])/v/L[2]<-.3)o.flip++;q.lv=[q.vx,q.vz,v];if(b.state==='held'&&S.players[b.owner].tm===0&&Math.hypot(q.x-h.x,q.z-h.z)<1.6)o.near++}
    if(S.phase==='live'&&b.state==='held'&&S.players[b.owner].tm===1&&k%12===0){const c=S.players[b.owner],d=Math.hypot(c.x,c.z);if(d<7.5){o.fn++;let n=9;for(const q of S.T[0])n=Math.min(n,Math.hypot(q.x-c.x,q.z-c.z));if(n>2.2)o.free++}}
    if(S.phase==='check'&&S.pt<.02)off=-1;if(S.phase==='live'&&b.state==='held'){const q=S.players[b.owner].tm;if(q!==off){o.poss[q]++;off=q}}
    for(const v of S.events.splice(0)){const q=v.p>=0?S.players[v.p]:null;if(v.e==='score'){o.pts[q.tm]+=v.pts;if(!q.tm&&q.i)o.mateFG++}if(v.e==='release'&&q&&!q.tm&&q.i)o.mateShot++;if(v.e==='pickup'&&q&&!q.tm&&q.i)o.mateGot++;if(v.e==='pass'&&!q.tm)o.pass++;if(v.e==='pickup'&&v.cut&&q.tm)o.cut++;if(v.e==='violation'&&q&&!q.tm)o.viol++;if(v.e==='steal'&&q&&!q.tm)o.steal++}}}
  o.free=Math.round(100*o.free/o.fn)+'%';delete o.fn;delete o.openLook;delete o.look;o.sec=Math.round(o.n/120);delete o.n;delete o.why;o.ppp=[0,1].map(q=>+(o.pts[q]/o.poss[q]).toFixed(2));out[who+(old?' 예전동료':' 새동료  ')+(easy?' 약한상대':' 보통상대')]=o}return out},(process.env.WHO||'idle,chase,ok').split(','));for(const k in r)console.log(k,JSON.stringify(r[k]))}
