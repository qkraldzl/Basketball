module.exports=async(p,shot)=>{const n=process.env.NM||'u';const L=(process.env.PT||'menu,mode,locker').split(',');
 const tick=async(k=1)=>{for(let i=0;i<k;i++)await p.evaluate(()=>{__g.tickFrame(1/30);const g=__g.renderer().getContext();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4))})};
 if(process.env.KIT)await p.evaluate(k=>__g.pickKit(0,+k),process.env.KIT);
 for(const s of L){
  if(s==='menu')await p.evaluate(()=>{__g.choose('menu')});
  if(s==='mode')await p.evaluate(()=>{__g.choose('go')});
  if(s==='locker')await p.evaluate(()=>{__g.choose('locker')});
  if(s==='select')await p.evaluate(()=>{__g.choose('select')});
  if(s==='help')await p.evaluate(()=>{__g.choose('help')});
  if(s==='trio'||s==='play'){await p.evaluate(()=>{__g.openRoom(6,'')});await p.waitForTimeout(2500)}
  if(s==='play'){for(let q=0;q<20;q++){await p.evaluate(()=>{if(__g.mode==='lobby'){__g.hold=false;__g.tapRoom('go')}});await p.waitForTimeout(400);if(await p.evaluate(()=>__g.mode!=='lobby'))break}await p.evaluate(()=>{__g.hold=true;__g.W.scene.visible=false;for(let i=0;i<150;i++)__g.tickFrame(1/60);__g.W.scene.visible=true})}
  if(s==='pause')await p.evaluate(()=>{__g.mode='pause'});
  await tick(+process.env.TK||8);await shot(n+'_'+s)}}
