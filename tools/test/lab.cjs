// usage: node lab.cjs file.html script.js  (script exports async (p,shot))
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:+process.env.W||1000,height:+process.env.H||600}});p.on('console',m=>{if(!/GPU stall/.test(m.text()))console.log(m.type(),m.text().slice(0,900))});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+process.argv[2]+'?test'+(process.env.Q||''));
const t=Date.now();while(Date.now()-t<60000){await p.waitForTimeout(500);const m=await p.evaluate(()=>window.__g&&__g.mode).catch(()=>0);if(m&&m!=='load')break}
console.log('ready',Date.now()-t);
await p.evaluate(()=>{__g.hold=true});await p.waitForTimeout(200);
await require(require('path').resolve(process.argv[3]))(p,(n)=>p.screenshot({path:n+'.png'}));
await b.close()})()
