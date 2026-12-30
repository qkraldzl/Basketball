module.exports=async(p,shot)=>{
 const list=[0,1,2,3,4,5,6].map(k=>[k,k]);const want=(process.env.F||'0,1,2,3,4,5,6').split(',').map(Number);
 for(const k of want){ await p.evaluate(([i,n,ex,m])=>{__g.setMap(m);__g.reset();const a=__g.cast(i,n);document.getElementById('ui').style.display='none';
   for(let f=0;f<7;f++)__g.tickFrame(.05);window.__hd=()=>{const h=__g.actors[0].g.getObjectByName('head');const v=__g.ballMesh.position.clone();h.getWorldPosition(v);const d=v.clone();h.getWorldDirection(d);return[v.toArray(),d.toArray()]};if(ex&&a.rig.face)Object.assign(a.rig.face,ex)},[...list[k],null,process.env.MAP||'hangang']);
  const [h,d]=await p.evaluate(()=>__hd());const [x,y,z]=h;
  const cam=(a,r)=>p.evaluate(([a,b])=>{__g.freeCam(a,b,26);__g.tickFrame(.0001)},[[x+(d[0]*Math.cos(a)+d[2]*Math.sin(a))*r,y+.10,z+(d[2]*Math.cos(a)-d[0]*Math.sin(a))*r],[x,y+.085,z]]);
  await cam(.12,.85);await shot('f'+k+'a');await cam(process.env.SIDE?+process.env.SIDE:.95,.85);await shot('f'+k+'b');
 }
}
