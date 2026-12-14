'use strict';
const test=require('node:test'),a=require('node:assert/strict'),V=require('./video.js');
const {library,server}=require('./video-server.cjs');
const rows=V.sample().map(V.validate),first=rows[0];
test('120 clips, 60 candidate pairs, five unknown reach values',()=>{
 a.equal(rows.length,120);a.equal(V.pairs(rows).length,60);
 a.equal(V.summarize(rows).valid,115);
 a.equal(V.pairs([...rows,first]).length,59);
 a.equal(V.pairs([first,{...rows[1],ref:first.ref}]).length,0);
});
test('matching, weights and ties',()=>{
 const r=V.analyze(rows)[0];a.equal(r.score,26);a.equal(r.gap,-2.5);
 a.equal(r.ranks[1].n,14);a.equal(r.grade,2);
 const equal=Array(11).fill(first);a.equal(V.analyze(equal)[0].score,50);
 a.equal(V.analyze(equal.slice(1))[0].score,null);
 for(const patch of [{platform:'TT'},{duration:45},{pos:5},{reach:null},{start:null},{watch:null,finish:null}]){
   a.equal(V.analyze([{...first,...patch},...equal])[0].score,null);
 }
 a.equal(V.analyze([{...first,finish:null},...equal])[0].score,50);
});
test('missing cost, reach, zero plays and zero cost',()=>{
 const s=V.summarize([{cost:0,views:100,reach:0},{cost:null,views:300,reach:null},{cost:1,views:0,reach:40}]);
 a.equal(s.cpm,0);a.equal(s.reach,20);a.equal(V.summarize([]).cpm,null);
});
test('invalid inputs rejected, additional data discarded',()=>{
 for(const x of [{date:'2026-02-31'},{duration:0},{pos:30},{start:110},{views:-1},{creator:'<bad>'}])a.throws(()=>V.validate({...first,...x}));
 a.ok(!('extra' in V.validate({...first,extra:'ignored'})));
});
test('transaction rollback, ownership, optimistic edits',t=>{
 const db=library();t.after(()=>db.close());
 db.insert('a',[first]);db.insert('b',[first]);
 a.throws(()=>db.insert('a',[rows[1],first]));a.equal(db.read('a').rows.length,1);
 db.edit('a',{...first,views:42},1);a.throws(()=>db.edit('a',first,1));a.throws(()=>db.edit('c',first,2));
 a.equal(db.read('b').rows[0].views,first.views);a.equal(db.read('a').rows[0].views,42);
});
test('local HTTP server serves dashboard, read, insert and edit',async t=>{
 const app=server();await new Promise((ok,fail)=>app.once('error',fail).listen(0,'127.0.0.1',ok));
 t.after(()=>app.close());const base='http://127.0.0.1:'+app.address().port;
 a.match(await (await fetch(base)).text(),/达人视频分析后台/);
 const url=base+'/api/videos';a.equal((await (await fetch(url)).json()).rows.length,120);
 const row={...first,ref:'CASE'};
 const write=(method,obj)=>fetch(url,{method,headers:{'content-type':'application/json'},body:JSON.stringify(obj)});
 a.equal((await write('POST',{rows:[row]})).status,200);a.equal((await write('POST',{rows:[row]})).status,409);
 a.equal((await write('PATCH',{row,revision:1})).status,200);a.equal((await write('PATCH',{row,revision:1})).status,409);
});
test('four comparisons hold the selected variables fixed',()=>{
 const a=V.analyze(rows),r=a[0],gs=V.comparisons.map((_,i)=>V.cross(a,r,i));
 aCheck(gs.map(g=>g.length),[3,2,2,2]);
 function aCheck(actual,expected){require('node:assert/strict').deepEqual(actual,expected)}
 aCheck(gs[3].map(g=>g.valid),[3,2]);
 aCheck(V.ladder(a,r).map(t=>[t.ig.valid,t.tt.valid]),[[58,57],[20,20],[5,5],[1,1]]);
 aCheck(V.ladder(a,r).map(t=>Math.sign(t.gap)),[1,1,1,-1]);
 aCheck(V.cross([...a,r],r,2),[]);
 for(const x of a)for(let i=0;i<4;i++)for(const g of V.cross(a,x,i))for(const v of g.rows){
   if(i!==2)aCheck([V.band(x.duration),V.place(x)],[V.band(v.duration),V.place(v)]);
   if(i===0||i===3)aCheck(v.platform,x.platform);
   if(i!==0)aCheck(v.topic,x.topic);
   if(i===2)aCheck([v.creator,v.date],[x.creator,x.date]);
 }
});
test('each contribution, missing optional metric, feedback and tie counts',()=>{
 const data=V.analyze(rows);
 for(const r of data){
   const terms=V.breakdown(r),s=V.feedback(r);
   a.ok(s.br&&s.msg&&s.check);
   if(r.score!=null)a.equal(Math.round(terms.reduce((s,z)=>s+(z.points??0),0)),r.score);
   else a.ok(terms.every(z=>z.points==null));
 }
 a.equal(data[0].ranks[0].lower,21);a.equal(data[0].ranks[0].ties,1);
 a.equal(data[2].grade,2);a.ok(data[2].score>=40&&data[2].ranks[1].p<25);
 a.equal(V.breakdown(data[6])[3].points,null);
 a.match(V.feedback(data[0]).msg,/12 秒移到第 8 秒/);
 a.match(V.feedback(data[11]).msg,/截图/);
 a.equal(V.feedback(data[1]).msg.includes('复测'),true);
});
