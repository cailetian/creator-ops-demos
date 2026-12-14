// Local demo, Node 24. A fresh in-memory database per run. No cloud credentials.
'use strict';
const {DatabaseSync}=require('node:sqlite');
const {createServer}=require('node:http');
const {readFileSync}=require('node:fs');
const path=require('node:path');
const V=require('./video.js');
function library(){
 const db=new DatabaseSync(':memory:');
 db.exec('CREATE TABLE videos (owner TEXT, platform TEXT, ref TEXT, payload TEXT, revision INTEGER DEFAULT 1, PRIMARY KEY(owner, platform, ref))');
 const issue=(message,status=400)=>{throw Object.assign(new Error(message),{status})};
 function insert(owner,rows){
   if(!Array.isArray(rows)||!rows.length||rows.length>100)issue('每批限 1 至 100 条');
   const stmt=db.prepare('INSERT INTO videos(owner,platform,ref,payload) VALUES(?,?,?,?)');
   db.exec('BEGIN');
   try{
     for(const input of rows){
       const r=V.validate(input);
       stmt.run(owner,r.platform,r.ref,JSON.stringify(r));
     }
     db.exec('COMMIT');
   }catch(e){
     db.exec('ROLLBACK');
     if(e.message.includes('UNIQUE'))issue('同平台视频重复，整批未写入',409);
     issue(e.message);
   }
 }
 function edit(owner,input,revision){
   const r=V.validate(input);
   if(!Number.isSafeInteger(revision)||revision<1)issue('需要版本号');
   const q=db.prepare('UPDATE videos SET payload=?,revision=revision+1 WHERE owner=? AND platform=? AND ref=? AND revision=?');
   if(!q.run(JSON.stringify(r),owner,r.platform,r.ref,revision).changes)issue('记录不存在或已变更，请重新读取',409);
 }
 function read(owner){
   const rows=db.prepare('SELECT payload,revision FROM videos WHERE owner=? ORDER BY rowid').all(owner)
     .map(r=>({...JSON.parse(r.payload),revision:r.revision}));
   return {summary:V.summarize(rows),rows:V.analyze(rows)};
 }
 return {insert,edit,read,close:()=>db.close()};
}
function server(){
 const lib=library(),owner='local-demo',seed=V.sample();
 lib.insert(owner,seed.slice(0,60));lib.insert(owner,seed.slice(60));
 const http=createServer(async(req,res)=>{
   const send=(status,data)=>{res.writeHead(status,{'content-type':'application/json;charset=utf-8','cache-control':'no-store'});res.end(JSON.stringify(data))};
   const host='127.0.0.1:'+http.address().port;
   if(req.headers.host!==host||req.headers.origin&&req.headers.origin!=='http://'+host)return send(403,{error:'仅供本机使用'});
   const file={'/':'video.html','/video.html':'video.html','/video.js':'video.js','/atlas.js':'atlas.js'}[req.url.split('?')[0]];
   if(typeof file==='string'&&req.method==='GET'){
     res.setHeader('content-type',file.endsWith('html')?'text/html;charset=utf-8':'text/javascript;charset=utf-8');
     return res.end(readFileSync(path.join(__dirname,file)));
   }
   if(req.url!=='/api/videos')return send(404,{error:'未找到'});
   if(req.method==='GET')return send(200,lib.read(owner));
   if(!['POST','PATCH'].includes(req.method)||req.headers['content-type']?.split(';')[0]!=='application/json')return send(400,{error:'仅接收 JSON'});
   try{
     let body='';
     req.setEncoding('utf8');
     for await(const part of req){body+=part;if(body.length>200000)return send(413,{error:'请求过大'})}
     const data=JSON.parse(body);
     if(req.method==='POST')lib.insert(owner,data.rows);else lib.edit(owner,data.row,data.revision);
     send(200,{ok:true});
   }catch(e){send(e.status||400,{error:e.status?e.message:'请检查请求与字段'})}
 });
 http.once('close',lib.close);
 return http;
}
if(require.main===module)server().listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173/video.html'));
module.exports={library,server};
