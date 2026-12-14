const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'site'),port=+process.env.PORT||4173;
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.pdf':'application/pdf','.svg':'image/svg+xml'};
http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/'){r.writeHead(302,{Location:'/aurora/'});return r.end();}if(p.endsWith('/'))p+='index.html';
const f=path.join(root,p);if(!f.startsWith(root)){r.writeHead(403);return r.end();}
fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end('not found');}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});r.end(d);});}).listen(port,()=>console.log('http://localhost:'+port));
