// 동작 연속 사진: SK=기술들(쉼표), N=장면 수, ANG=카메라 각도 → st_{기술}.png (가로로 이어 붙인 한 장)
// 화면을 그대로 읽어 한 장으로 잇기 때문에 빠르다
const fs=require('fs');
module.exports=async(p)=>{const all=await p.evaluate(()=>__g.SKILLS.map(s=>s.k));const part=(process.env.PT||'0/1').split('/').map(Number);
 const L=process.env.SK?process.env.SK.split(','):all.filter((_,i)=>i%part[1]===part[0]);const N=+(process.env.N||9),ANG=+(process.env.ANG||.9),KIT=+(process.env.KIT||0);
 await p.evaluate(([m,k])=>{__g.setMap(m);__g.reset();__g.cast(k,k);document.getElementById('ui').style.display='none';for(let f=0;f<9;f++)__g.tickFrame(.05)},[process.env.MAP||'hangang',KIT]);await p.waitForTimeout(1500);
 for(const k of L){const d=await p.evaluate(async([k,N,ANG])=>{const g=__g,sc=g.W.scene;const go=()=>{g.demo(k);g.clearView()};sc.visible=false;
   // 먼저 동작이 언제 시작하고 끝나는지 잰다
   go();let a=-1,b=-1;const dt=1/60;for(let i=0;i<330;i++){g.tickFrame(dt);const A=g.S.players[0].act;const on=A&&A.cat!=='catch';if(on&&a<0)a=i;if(on)b=i;if(a>=0&&i>b+20)break}
   if(a<0){a=20;b=100}a=Math.max(0,a-5);b+=8;
   const cw=g.renderer().domElement.width,ch=g.renderer().domElement.height,o=document.createElement('canvas');const s=300/ch,w=Math.round(cw*s);o.width=w*N;o.height=300;const c=o.getContext('2d');
   go();let i=-1;for(let n=0;n<N;n++){const to=Math.round(a+(b-a)*n/(N-1));while(i<to-1){g.tickFrame(dt);i++}sc.visible=true;const P=g.actors[0].g,v=P.position,q=g.S.players[0];const y=window.__yw??(window.__yw=q.yaw);if(n===0)window.__yw=Math.atan2(-v.x,-v.z);const t=window.__yw+ANG;const h=Math.max(1.05,g.S.players[0].y*.9+1.05);g.freeCam([v.x+Math.sin(t)*3.7,h+.35,v.z+Math.cos(t)*3.7],[v.x,h,v.z],37);g.tickFrame(dt);i++;c.drawImage(g.renderer().domElement,0,0,cw,ch,n*w,0,w,300);sc.visible=false}
   window.__yw=undefined;sc.visible=true;return o.toDataURL('image/jpeg',.85)},[k,N,ANG]);fs.writeFileSync((process.env.OUT||'.')+'/st_'+k+'.jpg',Buffer.from(d.split(',')[1],'base64'))}}
