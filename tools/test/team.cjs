// 여섯 명 전신: K=번호들
module.exports=async(p,shot)=>{
 for(const k of (process.env.K||'0,1,2').split(',').map(Number)){
  await p.evaluate((k)=>{__g.setMap('hangang');__g.reset();__g.cast(k);document.getElementById('ui').style.display='none';for(let f=0;f<7;f++)__g.tickFrame(.05)},k);
  const [x,,z]=await p.evaluate(()=>__g.actors[0].g.position.toArray());
  const d=await p.evaluate(()=>{const o=__g.actors[0].g,v=o.position.clone();o.getWorldDirection(v);return v.toArray()});
  for(const [n,s] of [['a',1],['b',-1]]){await p.evaluate(([a,b])=>{__g.freeCam(a,b,30);__g.tickFrame(.0001)},[[x+d[0]*4.1*s+.6,1.5,z+d[2]*4.1*s],[x,1.0,z]]);await shot('t'+k+n)}
 }}
