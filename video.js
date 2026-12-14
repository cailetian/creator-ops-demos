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
   const row={ref:'V'+String(i+1).padStart(3,'0'),platform:t?'TT':'IG',creator:'C'+String(1+(j%12+Math.floor(j/12)%2)%12).padStart(2,'0'),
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
     const lower=v==null?null:bound(a,v),ties=v==null?null:bound(a,v,true)-lower-1;
     return {n,v,lower,ties,p:v==null||n<10?null:100*(lower+ties/2)/n};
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
// Each comparison holds a different set of variables fixed. No score is re-fitted.
const comparisons=['卖点对比','频道对比','同博主跨频道','同频道换博主'];
function cross(rows,anchor,mode){
 const sameSlot=r=>band(r.duration)===band(anchor.duration)&&place(r)===place(anchor);
 const cases=[
   [r=>r.platform===anchor.platform&&sameSlot(r),'topic'],
   [r=>r.topic===anchor.topic&&sameSlot(r),'platform'],
   [r=>r.creator===anchor.creator&&r.date===anchor.date&&r.topic===anchor.topic,'platform'],
   [r=>r.platform===anchor.platform&&r.topic===anchor.topic&&sameSlot(r),'creator']
 ];
 const [accept,field]=cases[mode];
 let pool=rows.filter(accept);
 if(mode===2)pool=pairs(pool).flat();
 const groups=[...new Set(pool.map(r=>r[field]))].map(label=>{
   const group=pool.filter(r=>r[field]===label);
   return {label,rows:group,...summarize(group),start:mean(group.map(x=>x.start)),depth:mean(group.map(x=>values(x)[2])),finish:mean(group.map(x=>x.finish))};
 });
 groups.sort((x,y)=>Number(y.label===anchor[field])-Number(x.label===anchor[field]));
 return groups;
}
function ladder(rows,r){
 const tiers=[rows,rows.filter(x=>x.topic===r.topic),cross(rows,r,1).flatMap(g=>g.rows),cross(rows,r,2).flatMap(g=>g.rows)];
 return tiers.map(pool=>{
   const [ig,tt]=['IG','TT'].map(p=>summarize(pool.filter(x=>x.platform===p)));
   return {ig,tt,gap:ig.reach==null||tt.reach==null?null:ig.reach-tt.reach};
 });
}
function breakdown(r){
 const total=r.ranks.reduce((s,z,i)=>s+(z.p==null?0:weight[i]),0);
 return r.ranks.map((z,i)=>({...z,metric:metrics[i],share:z.p==null?null:weight[i]*100/total,
   points:r.score==null||z.p==null?null:z.p*weight[i]/total}));
}
function feedback(r){
 const scene={
  '离线播放':['断网后仍能播放音乐','a música tocando mesmo sem internet'],
  '锁屏收听':['锁屏后声音继续播放','o áudio continuando com a tela bloqueada'],
  '歌单整理':['一键找到整理好的歌单','a playlist organizada aparecendo na tela']
 }[r.topic];
 const [cn,pt]=scene;
 const plan=(why,msg,br,check)=>({why,msg,br,check});
 const focus=metrics.indexOf(r.issue);
 const read=i=>metrics[i]+'为 '+Number(r.ranks[i].v.toFixed(1))+'%，在同组的百分位为 P'+Number(r.ranks[i].p.toFixed(1))+'。';
 if(r.grade===3){
   const gaps=r.ranks.filter((x,i)=>x.p==null&&(i<2||r.ranks.slice(2).every(z=>z.p==null)));
   const missing=gaps.filter(x=>x.v==null).map(z=>metrics[r.ranks.indexOf(z)]);
   const request=missing.length?'请补一张带视频编号、统计周期和'+missing.join('、')+'的后台截图，暂时不用改片。':'这次先保留原版，我会补充同类样本后再反馈。';
   const names=['retenção aos 3 s','retenção no momento da primeira aparição do produto','tempo médio assistido','taxa de conclusão'];
   const fields=gaps.filter(x=>x.v==null).map(z=>names[r.ranks.indexOf(z)]);
   return plan('关键指标缺失或同组参照不足，不能把空值当成零分。',request,fields.length?'Pode mandar uma captura com o ID do vídeo, o período e '+fields.join(' e ')+'? Por enquanto, não precisa reeditar.':'Vamos manter esta versão até termos mais vídeos comparáveis.','补齐必要指标并确认每项至少有 10 条有效参照，再重新评分。');
 }
 if(r.grade===0)return plan('总分达到 70 且植入留存至少为 P50。'+read(1),'这版节奏值得复测。请保留开头和第 '+r.pos+' 秒的产品露出，只换一个生活场景来展示'+cn+'。','Vamos manter a abertura e a entrada do produto aos '+r.pos+' s. Mude só o cenário para mostrar '+pt+'.','复测植入点留存和完播率，再看归因安装及获客成本。');
 const why=read(focus)+(focus===1&&r.ranks[1].p<25?'植入留存低于 P25，优先核对产品出现前的铺垫。':'这是可评指标中百分位最低的一项，先回看相关镜头。');
 if(focus===0)return plan(why,'请把“'+cn+'”的结果镜头放到前 3 秒，后面的演示顺序和片长都保留。','Mostre '+pt+' nos primeiros 3 segundos. Mantenha o resto da demonstração e a duração.','先看 3 秒留存，再核对原植入时点的留存有没有下降。');
 if(focus===1){
   if(r.pos<=3)return plan(why,'产品已经在开头出现。这次只把首帧换成“'+cn+'”，其余镜头不动。','Mude só o primeiro quadro para mostrar '+pt+'. Mantenha o restante.','比较同秒留存和 3 秒留存，不计算 3 秒至植入保留率。');
   const earlier=Math.max(3,Math.round(r.pos*2/3));
   return plan(why+(r.gap<0?'平均观看时长比植入时点短 '+Number((-r.gap).toFixed(1))+' 秒，值得测试更早展示。':''),
    '开头和结尾先保留。能把“'+cn+'”从第 '+r.pos+' 秒移到第 '+earlier+' 秒吗？用原来的铺垫镜头和演示镜头交换位置，片长不变。',
    'Podemos antecipar a cena com '+pt+' de '+r.pos+' s para '+earlier+' s? Troque a ordem dos planos sem mudar a abertura, o final nem a duração.',
    '两版都比较第 '+r.pos+' 秒的留存和完播率，再看各自露出时的留存。只前移露出就可能提高触达，不能据此认定内容更好。');
 }
 if(focus===2)return plan(why,'请把中段重复口播换成一段连续操作，直接拍到“'+cn+'”。开场、露出秒数和片长不变。','Troque a fala repetida no meio por uma tomada contínua mostrando '+pt+'. Mantenha a abertura, o momento da entrada do produto e a duração.','复核观看占比和平均观看秒数，并确认植入点留存没有下降。');
 return plan(why,'请把“'+cn+'”的结果镜头放在结尾引导之前，开头和产品首次出现的时间不变。','Mostre '+pt+' antes do convite final. Mantenha a abertura e o momento da primeira aparição do produto.','同片长复测完播率，再核对结尾引导的点击和归因转化。');
}
return {cross,ladder,breakdown,feedback,comparisons,topics,metrics,weight,grades,key,mean,sample,validate,analyze,summarize,pairs,band,place};
})();
if(typeof module!=='undefined')module.exports=Video;
