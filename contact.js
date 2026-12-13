// Adapter for normalized public profile records from Apify datasets.
// Never infer account ownership from a matching username or guess email addresses.
const order = ['Instagram','TikTok','YouTube','Linktree'];
function cleanURL(value){
 try{
  const url=new URL(value);
  if(url.protocol==='https:'&&!url.username&&!url.password)return url.origin+url.pathname;
 }catch{}
 return '';
}
function findBusinessContact({source,bio,publicProfile}) {
 const link=cleanURL(source);
 const fail=(status,reason)=>({status,reason,contacts:[]});
 if(publicProfile!==true)return fail('skip','公开状态未核实');
 if(!link||typeof bio!=='string')return fail('review','缺少有效来源或简介内容');
 if(/no (?:collabs?|business|partnerships?|dm[s]?)\b|do not contact|não aceito parcerias|不接合作|谢绝合作/i.test(bio))
  return fail('stop','达人已拒绝合作或限制联系');
 const contacts=new Set();
 for(const line of bio.split(/\r?\n/)){
  if(!/business|partnerships?|collabs?|sponsorships?|合作|商务|parcerias?|publicidade|comercial|booking|work with me/i.test(line))continue;
  if(/personal|private|support|私人|非商务|客服|not for|pessoal/i.test(line))continue;
  for(const e of line.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi)||[])contacts.add(e.toLowerCase());
 }
 if(contacts.size>1)return fail('review','多个商务邮箱，需核实负责方');
 if(!contacts.size)return fail('empty','未见明确的公开商务邮箱');
 return {status:'candidate',contacts:[...contacts],source:link,reason:'已标注商务用途'};
}
function resolveContact(read) {
 const trail=[],trees=new Set();
 let instagram='';
 const finish=(channel,reason,extra={})=>({channel,reason,trail,...extra});
 for (const platform of order) {
  const record=read(platform);
  const log=reason=>trail.push({platform,reason});
  if(!record||record.error){log('读取未完成');return finish('待复核','先补齐读取结果，不能把抓取失败记成无邮箱。')}
  if(record.absent===true&&platform!=='Instagram'){
    if(platform==='Linktree'&&trees.size){log('外链尚未核对');return finish('待复核','主页有 Linktree，需先核实该来源。')}
    log('无关联入口');continue;
  }
  const url=cleanURL(record.source);
  if(!url||record.sameCreator!==true||record.publicProfile!==true||
     (platform==='Linktree'&&!trees.has(url))){
   log('来源待核实');return finish('待复核','核对达人身份、公开状态和主页外链归属。');
  }
  if(platform==='Instagram')instagram=url;
  for(const href of record.links||[]){
   const link=cleanURL(href);
   if(link&&/^(www\.)?linktr\.ee$/i.test(new URL(link).hostname))trees.add(link);
  }
  const parts=[record.biography,record.bio,record.description];
  for(const entry of record.buttons||[]){
   if(/^mailto:/i.test(entry.href||''))parts.push(String(entry.title||'')+' '+entry.href.slice(7).split('?')[0]);
  }
  if(!parts.some(x=>typeof x==='string')){log('未读到可解析字段');return finish('待复核','检查 Actor 输出字段。')}
  const r=findBusinessContact({source:url,publicProfile:true,bio:parts.filter(x=>typeof x==='string').join('\n')});
  log(r.reason);
  if(r.status==='empty')continue;
  if(r.status==='stop')return finish('停止联系',r.reason);
  if(r.status!=='candidate')return finish('待复核',r.reason);
  return finish('Email','已找到公开商务邮箱，保留来源并停止后续查询。',{email:r.contacts[0],source:r.source,platform});
 }
 return finish('IG DM','已查完可用公开渠道，未找到商务邮箱。保留 Instagram 主页，加入私信待办。',{source:instagram});
}
// Accept normalized dataset rows in any order; each row must belong to the same creator.
function routeDataset(rows) {
 if(!Array.isArray(rows))throw new TypeError('Expected an array of records');
 return resolveContact(platform=>{
  const records=rows.filter(r=>r?.platform===platform);
  return records.length===1?records[0]:null;
 });
}
if(typeof module!=='undefined')module.exports={findBusinessContact,resolveContact,routeDataset};
