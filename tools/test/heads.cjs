// 고르는 화면에 쓸 얼굴 사진(F=얼굴 번호, 유니폼은 같은 번호): 회색 배경에 앞모습만 찍는다 → hs{F}.png
module.exports=async(p,shot)=>{const F=+(process.env.F||6);await p.evaluate(k=>{__g.setMap('arena');__g.reset();__g.cast(k,k);__g.tickFrame(.05)},F);await p.waitForTimeout(2500);await p.evaluate(()=>{document.getElementById('ui').style.display='none';for(let f=0;f<9;f++)__g.tickFrame(.05);
  const g=__g,A=g.actors[0].g,S=g.W.scene,v=g.ballMesh.position.clone(),d=v.clone(),h=A.getObjectByName('head');h.getWorldPosition(v);h.getWorldDirection(d);const L=Math.hypot(d.x,d.z);
  g.freeCam([v.x+d.x/L*1.5,v.y+.035,v.z+d.z/L*1.5],[v.x,v.y+.028,v.z],10.6);g.tickFrame(.0001);
  S.background=g.ballMesh.material.color.clone().set('#8a8c92');S.fog=null;const keep=o=>{let q=o;while(q){if(q===A)return true;q=q.parent}return false};
  S.traverse(o=>{if((o.isMesh||o.isPoints||o.isLine||o.isSprite)&&!keep(o))o.layers.mask=0});g.tickFrame(.0001)});await shot('hs'+F)}
