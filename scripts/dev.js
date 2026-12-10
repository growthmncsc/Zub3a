'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
process.env.LOCAL_DEMO=process.env.LOCAL_DEMO||'1';
const api=require('../api/app'),root=path.join(__dirname,'../public');
const mime={'.js':'text/javascript','.css':'text/css','.html':'text/html; charset=utf-8','.webp':'image/webp','.ttf':'font/ttf','.txt':'text/plain; charset=utf-8'};
const policy=require('../vercel.json').headers[0].headers;
http.createServer((req,res)=>{
 const u=new URL(req.url,'http://localhost');
 if(u.pathname==='/api/app')return api(req,res);
 const file=u.pathname==='/admin'?'admin.html':['/','/menu','/pedido'].includes(u.pathname)?'index.html':u.pathname.slice(1);
 if(!/^(?:(?:brand|products)\/)?[a-z][a-z0-9.-]*$/i.test(file)||!Object.hasOwn(mime,path.extname(file))) {res.writeHead(404);return res.end('No encontrado');}
 const absolute=path.join(root,file);
 if(!fs.existsSync(absolute)){res.writeHead(404);return res.end('No encontrado');}
 for(const {key,value} of policy)res.setHeader(key,value);
 res.setHeader('Content-Type',mime[path.extname(file)]);res.end(fs.readFileSync(absolute));
}).listen(Number(process.env.PORT)||3000,'127.0.0.1',()=>console.log('Zubea: demo local con datos de prueba en /admin'));
