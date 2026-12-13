// Transparent multi-label rules. Samples are synthetic. Confirm meaning in context.
const dimensions=['功能体验','剧情与植入','竞品与替代','下载与使用','付费与信任','达人互动'];
const norm=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const rules=[
 /功能|支持|兼容|离线|锁屏|后台播放|闪退|卡死|报错|\b(android|iphone|ios|offline|funciona|compatible|background play|tela bloqueada|screen off|trava|travou|crash|crashes|bug|error|nao abre)\b/,
 /剧情|反转|结局|植入|下一集|演技|剧本|\b(cena|final|historia|reviravolta|roteiro|parte 2|plot|story|scene|ending|part 2|product placement|propaganda forcada)\b/,
 /竞品|平替|替代|换成|为什么要换|相比|对比|\b(alternativa|alternative|instead of|compared to|melhor que|better than|por que trocar|app [bc]|vs)\b/,
 /下载|安装|正在用|已在用|\b(download|downloading|downloaded|install|installed|link|baixar|baixei|baixando|instalei|instalar|onde encontro|ja uso esse app)\b/,
 /价格|收费|多少钱|免费|安全|隐私|订阅|权限|\b(price|cost|free|subscription|preco|gratis|pago|paga|quanto custa|seguro|safe|privacy|privacidade|permissoes|assinatura|limite)\b/,
 /博主|穿搭|喜欢你|关注你|粉丝|\b(lia|criadora|criador|seu canal|sua camiseta|seu look|your outfit|your channel|big fan)\b/
];
function getIntent(t){
 if(/不想下载|不会下载|无法下载|下载不了|nao (vou|consigo|quero) baixar|can.t download|won.t download/.test(t))return '拒绝或受阻';
 if(/已下载|下载好|正在用|已在用|\b(baixei|instalei|downloaded|installed|ja uso esse app)\b/.test(t))return '自述已下载或使用';
 if(/想下载|准备下载|打算下载|\b(vou baixar|baixando|will download|downloading)\b/.test(t))return '计划或正在下载';
 return '获取咨询或其他';
}
function analyzeComments(rows,{competitors=[]}={}){
 if(!Array.isArray(rows))throw new TypeError('Expected a dataset array');
 const aliases=competitors.filter(x=>typeof x==='string'&&x.trim()).map(x=>norm(x.trim()));
 const seen=new Set(),items=[],counts=Object.fromEntries([...dimensions,'其他'].map(k=>[k,0]));
 const intentCounts={};let duplicate=0,noise=0,product=0;
 for(const row of rows){
  const raw=['text','commentText','comment','content','message'].map(k=>row?.[k]).find(s=>typeof s==='string'&&s.trim());
  const text=raw?.normalize('NFKC').trim().replace(/\s+/g,' ')||'';
  if(!/[\p{L}\p{N}]/u.test(text)||/^https?:\/\/\S+$/i.test(text)){noise++;continue}
  const id=String(row.id??'').trim()||String(row.commentId??'').trim();
  const video=String(row.videoId??row.postId??row.awemeId??row.videoUrl??'');
  const key=JSON.stringify([row.platform||'',video,id?'id':'text',id||text.toLowerCase()]);
  if(seen.has(key)){duplicate++;continue}
  seen.add(key);
  const t=norm(text);
  const labels=dimensions.filter((_,i)=>rules[i].test(t)||(i===2&&aliases.some(a=>t.includes(a))));
  if(!labels.length)labels.push('其他');
  labels.forEach(k=>counts[k]++);
  const related=[0,2,3,4].some(k=>labels.includes(dimensions[k]));
  if(related)product++;
  const intent=labels.includes(dimensions[3])?getIntent(t):null;
  if(intent)intentCounts[intent]=(intentCounts[intent]||0)+1;
  items.push({text,labels,related,intent,video,zh:row.zh||''});
 }
 const valid=items.length,productRate=valid?product/valid:null;
 const analysis={total:rows.length,valid,duplicate,noise,counts,product,productRate,intentCounts,items};
 analysis.suggestions=recommendComments(analysis);
 return analysis;
}
function recommendComments({items,counts,valid,product}){
 const includes=(i,pattern)=>items.some(x=>x.labels.includes(dimensions[i])&&pattern.test(norm(x.text)));
 const fault=includes(0,/闪退|报错|卡死|\b(trava|travou|crash|crashes|bug|error|nao abre)\b/);
 const forced=includes(1,/生硬|尴尬|forcad|awkward/);
 const risk=includes(4,/安全|隐私|权限|seguro|safe|privacy|privacidade|permissoes/);
 const offline=includes(0,/离线|offline/);
 const versus=items.filter(x=>x.labels.includes(dimensions[0])&&x.labels.includes(dimensions[2]));
 const compareOffline=versus.some(x=>/离线|offline/.test(norm(x.text)));
 const onlyStory=items.filter(x=>x.labels.includes(dimensions[1])&&!x.related).length;
 const rulesForBrief=[
  [fault?'先复现使用故障，再拍功能实测':'把功能疑问拍成可复现的操作',fault?'产品同事先收集机型、版本和复现步骤，排查异常。':'先核实功能边界和支持设备。',offline?'达人录屏展示断网前后同一操作，标清设备和版本。':'达人用实机展示被问到的功能和适用条件。','同类故障反馈占比、演示段留存'],
  [forced?'保留冲突，改掉突然插入的口播':onlyStory>product?'让剧情自然引出产品':'试拍两种植入时点','回看剧情评论对应的镜头，区分喜欢情节和关注产品。','保留人物和反转，把产品操作放到角色遇到问题时。对照版保留原植入时点。','产品相关评论占比、植入段留存'],
  [compareOffline?'回应「离线模式有什么区别」':'找出用户换用产品的理由','先确认对方在比较哪款产品和哪项条件，不能将提及当作偏好。',compareOffline?'用同设备、同网络条件对照两款应用的离线步骤，尚未验证的差异不写进脚本。':'按被提及的使用场景设计对照实测，未核实差异前避免优劣承诺。','同类比较疑问占比、落地页点击率'],
  ['区分找入口、想下载和已使用','下载咨询与用户自述分开计数。','在结尾演示官方入口与首次打开，置顶操作说明。核对归因数据后再判断转化。','入口点击率、归因安装量、CPI'],
  [risk?'先说明来源与权限，再解释收费':'把免费范围讲具体','向产品方核实当地收费规则'+(risk?'、官方渠道和权限用途。':'。'),risk?'录屏展示官方来源和实际权限提示，注明免费范围与付费条件。':'实拍免费功能边界、付费入口和当地价格，不承诺永久免费。','收费或安全疑虑占比、落地页流失率'],
  ['区分喜欢达人和关注产品','将夸赞达人、穿搭和粉丝互动与产品讨论分开。','保留达人擅长的表达方式，用一个具体使用问题收尾，再看评论是否转向产品。','产品相关评论占比、下载咨询占比']
 ];
 const list=dimensions.map((topic,i)=>{
  const [title,check,action,metric]=rulesForBrief[i];
  return {topic,count:counts[topic],share:valid?counts[topic]/valid:null,title,check,action,metric,
   priority:(i===0&&fault)||(i===4&&risk)?0:i===1&&(forced||onlyStory>product)?1:2};
 }).filter(s=>s.count);
 return list.sort((a,b)=>a.priority-b.priority||b.count-a.count);
}
if(typeof module!=='undefined')module.exports={analyzeComments,dimensions};

function pct(n){return n==null?'—':(100*n).toFixed(1).replace(/\.0$/,'')+'%'}
function sampleBrief(r,name,comparison){
 const out=['达人评论复盘与拍摄建议　/　'+name,'模拟数据 · 葡语评论与译文均为虚构示例','',
  '原始 '+r.total+' 条，重复 '+r.duplicate+' 条，噪声 '+r.noise+' 条，有效 '+r.valid+' 条。',
  '产品相关 '+r.product+' / '+r.valid+'（'+pct(r.productRate)+'）。功能、竞品、下载、付费与信任取并集。',
  '各维度以有效评论为分母，一条可跨维度。下载表述不等于归因安装。','',
  '两条视频对照（仅用于提出假设）',comparison,
  '下轮建议　同一达人、相同投放条件，保留地铁断网的剧情与结尾，只改变演示出现时点。对比植入段留存和产品讨论占比，再核对归因安装与 CPI。','',
  '行动清单　先核实故障和信任问题，再测试脚本。'];
 r.suggestions.forEach((x,i)=>{
  out.push('',(i+1)+'　'+x.topic+'　'+x.count+'/'+r.valid+'（'+pct(x.share)+'）　'+x.title,
    '核实　'+x.check,'建议　'+x.action,'复盘　'+x.metric);
  if(x.topic===dimensions[3])out.push('意向分布　'+Object.entries(r.intentCounts).map(([k,n])=>k+' '+n+' 条').join('，'));
  r.items.filter(z=>z.labels.includes(x.topic)).forEach(a=>out.push('  ['+a.video+'] '+a.text+'　'+a.zh));
 });
 for(const key of dimensions)if(!r.counts[key])out.push('',key+'　样本中未识别到相关讨论，暂不下结论。');
 out.push('','规则匹配只提供线索，语境、反讽、竞品指代和实际功能需人工核实。');
 return out.join('\n');
}
if(typeof module!=='undefined')Object.assign(module.exports,{sampleBrief,pct});
