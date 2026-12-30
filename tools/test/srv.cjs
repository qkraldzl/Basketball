const http=require('http'),fs=require('fs'),{WebSocketServer,createWebSocketStream}=require('ws');
(async()=>{const A=require('aedes');
 for(const port of [9901,9902]){const b=A.Aedes.createBroker?await A.Aedes.createBroker():new A.Aedes();const s=http.createServer();new WebSocketServer({server:s}).on('connection',(w,r)=>b.handle(createWebSocketStream(w),r));s.listen(port)}
 require('peer').PeerServer({port:9904,path:'/',host:'0.0.0.0'});
 http.createServer((q,r)=>{const u=q.url.split('?')[0];if(u==='/Basketball/'){r.writeHead(200,{'content-type':'text/html; charset=utf-8'});r.end(fs.readFileSync(require('path').join(__dirname,'../../index.html')))}else{r.writeHead(404);r.end()}}).listen(9900);
 console.log('up')})();
