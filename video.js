// Shared by the static portfolio and the local API. No real account or video IDs.
'use strict';
const Video = (()=>{
const topics=['离线播放','锁屏收听','歌单整理'];
const metrics=['3 秒留存','植入点留存','观看占比','完播率'];
const weight=[25,40,20,15];
const grades=['优秀','稳定','待优化','待评估'];
const suggestions=[
 '把结果或冲突放到前 3 秒，保留后续内容，比较新版的开场留存。',
 '保留开场，把产品第一次露出提前。比较植入点留存，并核对完播率。',
 '删去中段重复说明，保持功能演示完整，比较平均观看占比。',
 '把使用结果和行动提示前移，精简片尾，比较完播率。'
];
const key=r=>r.platform+'-'+r.ref;
const mean=a=>{const v=a.filter(Number.isFinite);return v.length?v.reduce((x,y)=>x+y,0)/v.length:null};
function sample(){
 let seed=31;
 const roll=n=>Math.floor((seed=seed*16807%2147483647)/2147483647*n);
 return Array.from({length:120},(_,i)=>{
   const j=Math.floor(i/2), t=i%2, duration=j%2?42:30, pos=j%4<2?Math.round(duration*.4):Math.round(duration*.25);
   const start=50+roll(41),reach=Math.round(start*(.38+roll(42)/100));
   const row={ref:'V'+String(i+1).padStart(3,'0'),platform:t?'TT':'IG',creator:'C'+String(1+j%12).padStart(2,'0'),
     date:'2026-08-'+String(1+Math.floor(j/3)).padStart(2,'0'),topic:topics[j%3],duration,pos,
     start,reach:i%27===11?null:reach,finish:i%17===6?null:Math.min(reach,6+roll(21)),
     watch:Math.round(duration*(.2+roll(38)/100)*10)/10,views:12000+roll(175000),cost:i%19===3?null:120+roll(470)};
   if(i===0)Object.assign(row,{start:81,reach:21,finish:12,watch:9.5,views:184200,cost:340});
   if(i===1)Object.assign(row,{start:77,reach:52,finish:23,watch:14.8,views:96300,cost:290});
   return row;
 });
}
function validate(r){
 const fail=s=>{throw Error(s)};
 if(!r||!['IG','TT'].includes(r.platform)||!topics.includes(r.topic)||
    ![r.ref,r.creator].every(x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,32}$/.test(x)))fail('请使用平台代号和模拟编号');
 if(typeof r.date!=='string'||!/^\d{4}-\d\d-\d\d$/.test(r.date)||!Number.isFinite(Date.parse(r.date))||new Date(r.date).toISOString().slice(0,10)!==r.date)fail('日期有误');
 const valid=(x,limit)=>Number.isFinite(x)&&x>=0&&x<=limit;
 if(!valid(r.duration,86400)||!r.duration||r.pos!==null&&(!valid(r.pos,r.duration)||r.pos===r.duration))fail('植入时间必须早于视频结束');
 if(r.duration<3&&r.start!==null||r.reach!==null&&r.pos===null)fail('留存缺少对应时点');
 if(![r.start,r.reach,r.finish].every(v=>v===null||valid(v,100)))fail('留存或完播率超出范围');
 if(r.watch!==null&&!valid(r.watch,864000)||r.views!==null&&(!valid(r.views,1e12)||!Number.isSafeInteger(r.views))||r.cost!==null&&!valid(r.cost,1e9))fail('观看时长、播放或费用有误');
 return Object.fromEntries(['platform','ref','creator','date','topic','duration','pos','start','reach','finish','watch','views','cost'].map(k=>[k,r[k]]));
}
const band=d=>d<=15?0:d<=30?1:d<=60?2:3;
const place=r=>r.pos==null?3:r.pos/r.duration<=1/3?0:r.pos/r.duration<=2/3?1:2;
const values=r=>[r.start,r.reach,r.watch==null?null:r.watch*100/r.duration,r.finish];
function analyze(rows){
 const groups=new Map();
 const group=(r,i)=>[r.platform,band(r.duration),i,i===1?place(r):''].join('/');
 for(const r of rows)values(r).forEach((v,i)=>{
   if(v==null)return;
   const k=group(r,i);
   if(!groups.has(k))groups.set(k,[]);
   groups.get(k).push(v);
 });
 for(const a of groups.values())a.sort((x,y)=>x-y);
 function bound(a,v,upper=false){
   let l=0,h=a.length;
   while(l<h){const m=(l+h)>>1;if(a[m]<v||(upper&&a[m]===v))l=m+1;else h=m}
   return l;
 }
 return rows.map(r=>{
   const ranks=values(r).map((v,i)=>{
     const a=groups.get(group(r,i))||[],n=a.length-(v==null?0:1);
     // Exclude the current clip. A tie counts as half a win.
     return {n,v,p:v==null||n<10?null:50*(bound(a,v)+bound(a,v,true)-1)/n};
   });
   const total=ranks.reduce((s,d,i)=>s+(d.p==null?0:weight[i]),0);
   const score=ranks[0].p==null||ranks[1].p==null||total===65?null:
     Math.round(ranks.reduce((s,d,i)=>s+weight[i]*(d.p??0),0)/total);
   const grade=score==null?3:score>=70&&ranks[1].p>=50?0:score<40||ranks[1].p<25?2:1;
   const p=ranks.map(d=>d.p??101),weak=p[1]<25?1:p.indexOf(Math.min(...p));
   const gap=r.pos==null||r.watch==null?null:r.watch-r.pos;
   const hold=r.pos>3&&r.start>0&&r.reach!=null&&r.reach<=r.start?100*r.reach/r.start:null;
   const advice=grade===3?'先补齐数据或积累同组样本，暂不定级。':grade===0?'保留开场与植入节奏，换一个使用场景复测，并核对转化。':suggestions[weak];
   return {...r,ranks,score,grade,gap,hold,advice,issue:grade===3?'数据不足':grade===0?'可复用':metrics[weak]};
 });
}
function summarize(rows){
 const paid=rows.filter(r=>r.cost!=null&&r.views>0);
 const sum=(a,key)=>a.reduce((s,r)=>s+(r[key]??0),0);
 return {count:rows.length,views:rows.some(r=>r.views!=null)?sum(rows,'views'):null,reach:mean(rows.map(r=>r.reach)),valid:rows.filter(r=>r.reach!=null).length,
   cpm:paid.length?1000*sum(paid,'cost')/sum(paid,'views'):null,priced:paid.length};
}
function pairs(rows){
 const bins=new Map();
 for(const r of rows){
   const k=[r.creator,r.date,r.topic].join('/');
   if(!bins.has(k))bins.set(k,[]);
   bins.get(k).push(r);
 }
 return [...bins.values()].filter(b=>b.length===2&&b[0].platform!==b[1].platform&&b[0].ref!==b[1].ref)
   .map(b=>[b.find(r=>r.platform==='IG'),b.find(r=>r.platform==='TT')]);
}
return {topics,metrics,weight,grades,key,mean,sample,validate,analyze,summarize,pairs,band,place};
})();
if(typeof module!=='undefined')module.exports=Video;
