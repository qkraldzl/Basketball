// 움직임 재기: 기술마다 관절이 순간적으로 튀는 정도, 디딘 발이 미끄러지는 빠르기, 공이 몸을 뚫는 시간
module.exports=async(p)=>{const r=await p.evaluate((SK)=>{const g=__g,out=[];g.setMap('hangang');g.reset();g.cast(0,0);g.W.scene.visible=false;const A=g.actors[0].g,N={};A.traverse(o=>{if(o.isBone)N[o.name]=o});window.__bones=Object.keys(N);
 const pick=s=>Object.keys(N).find(n=>n===s);const J=['hips','chest','head','elbowL','elbowR','handL','handR','kneeL','kneeR','footL','footR'].map(n=>[n,g.actors[0].b?g.actors[0].b[n]:null]);
 const B=g.actors[0].b||g.actors[0].rig&&g.actors[0].rig.b;if(!B)return{keys:Object.keys(g.actors[0]),bones:window.__bones};
 const L=Object.keys(B),V=A.position.clone();const list=SK?SK.split(','):g.SKILLS.map(s=>s.k);
 for(const k of list){g.demo(k);g.clearView();const H={};let pop=[0,''],sl=0,sn=0,smax=0,thr=0,low=9,first=0;const F=[];
  for(let i=0;i<210;i++){g.tickFrame(1/60);A.updateMatrixWorld(true);const q=g.S.players[0];const f={};for(const n of L){B[n].getWorldPosition(V);f[n]=[V.x,V.y,V.z]}F.push(f);if(q.act&&!first)first=i;
   const b=g.S.ball;if(b.state==='air'){const h=f.head;const d=Math.hypot(b.x-h[0],b.y-h[1]-.08,b.z-h[2]);const c=f.chest||f.spine||h;const d2=Math.hypot(b.x-c[0],b.z-c[2]);if(d<.19||(d2<.2&&b.y<c[1]&&b.y>c[1]-.5))thr++}
   if(i>12){const a=F[i-2],m=F[i-1],c=f;for(const n of L){const rt=a[L[0]];const v=[0,1,2].map(x=>(c[n][x]-2*m[n][x]+a[n][x])*3600);const s=Math.hypot(...v);if(s>pop[0])pop=[s,n+'@'+i+(q.act?' '+(q.act.n||q.act.kind)+':'+q.act.t.toFixed(2):' -')]}
    for(const n of ['footL','footR','toeL','toeR'].filter(n=>B[n]&&/toe|foot/.test(n))){const u=Math.hypot(c[n][0]-m[n][0],c[n][2]-m[n][2])*60;low=Math.min(low,c[n][1]);if(n.startsWith('foot')&&q.y<.01&&c[n][1]<.105&&Math.abs(c[n][1]-m[n][1])*60<.15){sn++;sl+=u;smax=Math.max(smax,u)}}}}
  out.push([k,Math.round(pop[0]),pop[1],+(sl/(sn||1)).toFixed(2),+smax.toFixed(2),thr,+low.toFixed(3)])}
 g.W.scene.visible=true;return{out,L}},process.env.SK||'');if(!r.out)return console.log(JSON.stringify(r));console.log(r.L.join(' '));for(const o of r.out.sort((a,b)=>b[1]-a[1]))console.log(o[0].padEnd(11),'튐',String(o[1]).padStart(5),o[2].padEnd(30),'미끄럼',o[3],'최대',o[4],'공이 몸속',o[5],'발 최저',o[6])}
