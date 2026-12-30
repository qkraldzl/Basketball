module.exports=async(p,shot)=>{
 for(const m of ['arena','hangang']){console.log(m,await p.evaluate((m)=>{const g=__g;g.setMap(m);g.reset();g.demo('cross');g.clearView();const gl=g.renderer().getContext(),px=new Uint8Array(4),f=()=>{g.tickFrame(1/60);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px)};f();f();const t=performance.now();for(let i=0;i<5;i++)f();return ((performance.now()-t)/5).toFixed(0)+'ms '+g.renderer().info.render.triangles+' tri '+g.renderer().info.render.calls+' calls'},m))}
};
