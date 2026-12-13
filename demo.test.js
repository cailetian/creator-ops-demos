const test=require('node:test'),assert=require('node:assert/strict');
const {analyzeComments}=require('./comments'),{decide,simulate,verifySend}=require('./followup'),{findBusinessContact}=require('./contact');
const sample=require('./comments.json');
const profile=(bio,publicProfile=true,source="https://example.org/demo?tracking=no")=>findBusinessContact({source,publicProfile,bio});
test('Counts all valid comments once and allows topic overlap',()=>{
 const r=analyzeComments(sample);
 assert.deepEqual([r.total,r.valid,r.noise,r.duplicate],[24,20,2,2]);
 assert.equal(r.counts['下载与使用'],4);
 assert.equal(r.items.find(i=>i.text.includes('trava')).labels.length,2);
});
test('Same text with different comment IDs is preserved',()=>{
 assert.equal(analyzeComments([{text:'hello',id:1},{text:'hello',id:2}]).valid,2);
});
test('Invalid and empty datasets',()=>{
 assert.throws(()=>analyzeComments({}),TypeError);
 assert.equal(analyzeComments([null,{}]).valid,0);
});
test('Public business email and source only',()=>{
 const r=profile('Business: Book@example.org\nPersonal: hi@example.org');
 assert.deepEqual(r.contacts,['book@example.org']);assert.equal(r.source,'https://example.org/demo');
});
test('No personal-only, ambiguous, opt-out or unverified contact',()=>{
 for(const t of ['Me: test@example.org','No collabs: hi@example.org','合作 a@example.org\n合作 b@example.org','Private business: me@example.org']){
  assert.deepEqual(profile(t).contacts,[]);
 }
 assert.equal(profile('Business: hi@example.org',false).status,'skip');
 assert.equal(profile('Business: hi@example.org',true,'bad URL').status,'review');
});
const {collect}=require('./apify.cjs');
test('Actor, polling and dataset path use a mock. No raw comments in output',async()=>{
 const calls=[],responses=[{data:{id:'mock_run',status:'RUNNING'}},{data:{status:'SUCCEEDED',defaultDatasetId:'mock_data'}},sample];
 const fetcher=async(url,opts)=>{calls.push(opts.method);return {ok:true,json:async()=>responses.shift()}};
 const summary=await collect({token:'demo',actor:'demo~comments',input:{limit:24},allowRun:true,delay:async()=>{},fetcher});
 assert.deepEqual(calls,['POST','GET','GET']);assert.equal(summary.valid,20);assert.ok(!('items' in summary));
});
test('No Actor run without opt-in or with a bad ID',async()=>{
 let calls=0;const args={token:'demo',actor:'demo',input:{},fetcher:async()=>{calls++}};
 await assert.rejects(collect(args)); await assert.rejects(collect({...args,dataset:'../bad'}));assert.equal(calls,0);
});
const {assessAdCode}=require('./ad-codes');
const example={platform:'instagram',scope:true,post:'POST-A',message:'Here [DEMO-IG-A]',matched:true,until:'2030-02-01',today:'2030-01-01'};
test('No request before scope confirmation',()=>assert.equal(assessAdCode({...example,scope:false,message:''}).state,'hold'));
test('Code receipt alone is not verification',()=>assert.equal(assessAdCode(example).state,'pending'));
test('Mismatched platform, ambiguous reply and wrong post are held',()=>{
 for (const message of ['[DEMO-TT-A]','[DEMO-IG-A] [DEMO-IG-B]','[DEMO-IG-B]','other'])assert.equal(assessAdCode({...example,message}).state,'review');
});
test('Expired and revoked permissions override verification',()=>{
 assert.equal(assessAdCode({...example,verified:true,until:'2029-12-31'}).state,'expired');
 assert.equal(assessAdCode({...example,verified:true,issue:'revoked'}).state,'revoked');
});
test('TikTok route, no raw code in result',()=>{
 const r=assessAdCode({...example,platform:'tiktok',message:'[DEMO-TT-A]',verified:true});
 assert.equal(r.state,'checked');assert.ok(!JSON.stringify(r).includes('DEMO-TT'));
});
test('Missing code and unavailable entry give distinct instructions',()=>{
 assert.equal(assessAdCode({...example,message:''}).state,'request');
 assert.equal(assessAdCode({...example,message:'',issue:'missing'}).state,'troubleshoot');
});
const lead={project:'A',identity:'studio',messageId:5,authorized:true,currency:'BRL',fullScope:true};
const receipt={sameChat:true,sameText:true,sent:true};
for(const [key,value,state] of [['stop',true,'stop'],['group',true,'human'],['manual',true,'human'],['identity','', 'human'],['project','', 'human'],['money',true,'human'],['promised',true,'wait'],['reminded',true,'wait'],['uncertain',true,'check']]){
 test('Guard: '+key,()=>{const r=decide({...lead,[key]:value});assert.equal(r.state,state);assert.equal(r.reply,'')});
}
test('Ask for missing information only',()=>{
 assert.match(decide({...lead,currency:null}).reply,/moeda/);
 assert.doesNotMatch(decide({...lead,fullScope:false}).reply,/moeda/);
 assert.match(decide(lead).reply,/Instagram/);
});
test('Approval and explicit acceptance are distinct',()=>{
 const complete={...lead,insights:true};
 for(const x of [{},{approved:true},{accepted:true}])assert.equal(decide({...complete,...x}).state,'human');
 assert.equal(decide({...complete,approved:true,accepted:true}).state,'handoff');
});
test('Uncertain delivery cannot be retried automatically',()=>{
 const ledger=new Map();assert.equal(simulate(lead,{...receipt,sent:false},ledger),'unverified');
 assert.equal(simulate(lead,receipt,ledger),'blocked');
 assert.equal(simulate({...lead,project:'B'},receipt,ledger),'verified');
});
test('Missing permission does not send',()=>assert.equal(simulate({...lead,authorized:false},receipt,new Map()),'draft_only'));
test('Outgoing content and identity must both match',()=>{
 assert.equal(verifySend({...receipt,sameChat:false}),'unverified');
 assert.equal(verifySend({...receipt,sameText:false}),'unverified');
});
const {routeDataset,resolveContact}=require('./contact');
const chain=['Instagram','TikTok','YouTube','Linktree'].map((platform,i)=>({
 platform,source:i===3?'https://linktr.ee/sample':'https://example.org/'+i,
 links:i===0?['https://linktr.ee/sample?from=ig']:[],publicProfile:true,sameCreator:true,bio:''
}));
const patchRow=(i,data)=>chain.map((r,j)=>i===j?{...r,...data}:r);
for(let i=0;i<4;i++)test('Stop at the first qualified contact on '+chain[i].platform,()=>{
 const rows=patchRow(i,{bio:'Business: demo@example.org'});let reads=0;
 const r=resolveContact(platform=>{reads++;return rows.find(x=>x.platform===platform)});
 assert.equal(reads,i+1);assert.equal(r.platform,chain[i].platform);assert.equal(r.channel,'Email');
});
test('Linktree mailto button retains source without tracking',()=>{
 const r=routeDataset(patchRow(3,{buttons:[{title:'Parcerias',href:'mailto:lia@example.org?x=1'}]}));
 assert.equal(r.email,'lia@example.org');assert.equal(r.source,'https://linktr.ee/sample');
});
test('Only a completed search without email falls back to IG DM',()=>{
 const r=routeDataset([...chain].reverse());assert.equal(r.channel,'IG DM');assert.equal(r.source,chain[0].source);
 assert.ok(!('email' in r));assert.equal(routeDataset(chain.slice(0,3)).channel,'待复核');
});
test('Unrelated Linktree and identity conflicts need review',()=>{
 assert.equal(routeDataset(patchRow(3,{source:'https://linktr.ee/unrelated'})).channel,'待复核');
 assert.equal(routeDataset(patchRow(1,{sameCreator:false})).channel,'待复核');
});
test('Private address excluded; conflicts are not treated as no email',()=>{
 assert.equal(routeDataset(patchRow(1,{bio:'Personal: a@example.org'})).channel,'IG DM');
 assert.equal(routeDataset(patchRow(1,{bio:'Business: a@example.org b@example.org'})).channel,'待复核');
});
test('Opt-out, failed scrape, and absent profile have different outcomes',()=>{
 assert.equal(routeDataset(patchRow(0,{bio:'No collabs'})).channel,'停止联系');
 assert.equal(routeDataset(patchRow(2,{error:true})).channel,'待复核');
 assert.equal(routeDataset(patchRow(2,{absent:true})).channel,'IG DM');
});
const {quoteReport,reportRows}=require('./followup');
const {groupRoute,adCases}=require('./ad-codes');
test('A group quote never produces an offer or an outbound reply',()=>{
 const group={...lead,group:true};
 assert.equal(simulate(group,receipt,new Map()),'draft_only');
 assert.equal(reportRows([quoteReport(group)]).length,0);
 assert.match(quoteReport(group).price,/不采集/);
});
test('Only the authorized technical portion of mixed group messages is handled',()=>{
 const known={authorized:true,matched:true};
 assert.equal(groupRoute({...known,topic:'mixed'}),'technical_only');
 assert.equal(groupRoute({...known,topic:'adcode'}),'technical');
 assert.equal(groupRoute({...known,topic:'price'}),'skip');
 for(const f of [{authorized:false},{matched:false},{manual:true}])
  assert.equal(groupRoute({...known,...f,topic:'adcode'}),'hold');
});
test('A full digest preserves separate projects in reverse order and marks gaps',()=>{
 const a={...quoteReport(lead),at:'10:50',event:'正常等待',project:'old',tt:''};
 const b={...quoteReport(lead),at:'11:25',project:'new'};
 assert.deepEqual(reportRows([a,b],true).map(x=>x.project),['new','old']);
 assert.equal(reportRows([a,b],true)[1].tt,'待提供');
 assert.deepEqual(reportRows([a,{...b,repeat:true}]),[]);
 assert.equal(reportRows([a,b]).length,1);
});
test('Pricing, proof and approval remain independent',()=>{
 const x=quoteReport({...lead,insights:true});
 assert.equal(x.event,'待决策');assert.equal(x.terms,'未确认');
 assert.match(quoteReport({...lead,currency:null,fullScope:false}).price,/币种待确认/);
 assert.match(quoteReport(lead,'unverified').sent,/未核实/);
 assert.match(quoteReport(lead,'verified').sent,/已核验/);
 assert.match(quoteReport(lead).sent,/草稿/);
});
for(const platform of ['instagram','tiktok'])test(platform+' evidence branches are connected and terminal checks have no group reply',()=>{
 const rows=adCases(platform);
 assert.equal(rows.length,20);
 for(const item of rows)for(const [to] of item[5]||[])assert.ok(rows[to]);
 for(const i of [7,9,18,19])assert.equal(rows[i][4],'');
 assert.match(rows[10][4],/截图/);
 assert.doesNotMatch(rows[10][4],/报价|加钱/);
 assert.match(rows[6][0],platform==='instagram'?/批准/:/期限/);
});
test('Product share counts overlaps once; story and creator praise stay separate',()=>{
 const r=analyzeComments(sample);
 assert.equal(r.product,11);assert.equal(r.productRate,.55);
 assert.deepEqual(r.counts,{'功能体验':6,'剧情与植入':7,'竞品与替代':3,'下载与使用':4,'付费与信任':3,'达人互动':3,'其他':0});
 assert.deepEqual(r.intentCounts,{'获取咨询或其他':2,'计划或正在下载':1,'自述已下载或使用':1});
 assert.equal(analyzeComments([{text:'plot twist'},{text:'Lia!'}]).productRate,0);
 assert.equal(analyzeComments([]).productRate,null);
});
test('No keyword match means no advice. No negative download counted as an install',()=>{
 assert.deepEqual(analyzeComments([{text:'hello'}]).suggestions,[]);
 assert.equal(analyzeComments([{text:'Não consigo baixar'}]).items[0].intent,'拒绝或受阻');
});
test('Video-specific evidence changes the recommendation, not just the count',()=>{
 const [a,b]=['A','B'].map(v=>analyzeComments(sample.filter(x=>x.videoId===v)));
 assert.deepEqual([a.productRate,b.productRate],[.3,.8]);
 assert.match(a.suggestions[0].title,/口播/);
 assert.match(b.suggestions[0].title,/故障/);
 assert.ok(!a.suggestions.find(x=>x.topic==='付费与信任'));
 assert.match(b.suggestions.find(x=>x.topic==='竞品与替代').action,/离线/);
 assert.ok(!a.suggestions.find(x=>x.topic==='竞品与替代').action.includes('离线'));
});
test('Custom competitor recognition and independent video identifiers',()=>{
 const r=analyzeComments([{videoId:1,text:'FooBar'},{videoId:2,text:'FooBar'}],{competitors:['foobar']});
 assert.equal(r.counts['竞品与替代'],2);
});
test('CLI outputs only aggregates and recommendations, never comment text',async()=>{
 const s=await collect({dataset:'fake',token:'demo',fetcher:async()=>({ok:true,json:async()=>sample})});
 assert.equal(s.suggestions.length,6);assert.ok(!JSON.stringify(s).includes('Amei a reviravolta'));
});
test('CLI per-video output separates posts but never publishes URLs or identifiers',async()=>{
 const input=[{platform:'IG',videoUrl:'https://example.invalid/lab-test',text:'Story',id:1},{videoId:'internal-id',text:'App B',id:1}];
 const s=await collect({dataset:'fake',token:'demo',fetcher:async()=>({ok:true,json:async()=>input})});
 assert.deepEqual(s.byVideo.map(x=>x.productRate),[0,1]);
 assert.doesNotMatch(JSON.stringify(s),/lab-test|internal-id|example.invalid/);
});
const {adGuide}=require('./ad-codes');
const {quoteFlow,exampleOutput,contactOutput,adTable}=require('./guide');
for(const platform of ['instagram','tiktok']){
 test(platform+' case guide covers all 20 situations and limits creator follow-ups',()=>{
  const rows=adGuide(platform);
  assert.equal(rows.length,20);
  for(const [i,r] of rows.entries()){
   assert.ok(r.label&&r.action&&r.ask);
   assert.equal(r.needsReply,[0,1,2,3,4,5,6,8,10,12,13].includes(i));
   assert.equal(r.needsReply,!!r.pt);
  }
  assert.match(rows[13].ask,/原帖链接/);
  assert.match(rows[17].action,/停用/);
  assert.match(rows[6].ask,platform==='instagram'?/邀请/:/期限/);
  assert.equal((adTable(platform,rows,6).match(/data-case=/g)||[]).length,20);
 });
}
test('A technical request never makes the quote workflow take a group chat',()=>{
 assert.match(quoteFlow(9),/aria-current="step"><b>合作群/);
 assert.match(quoteFlow(1,'unverified'),/aria-current="step"><b>暂停重发/);
 assert.match(quoteFlow(1,'verified'),/aria-current="step"><b>已发送/);
 assert.match(quoteFlow(8),/aria-current="step"><b>交接执行/);
});
test('Combined sample and contact handoffs use the appropriate evidence',()=>{
 const {dimensions,pct}=require('./comments');
 const output=exampleOutput(sample,analyzeComments,dimensions,pct);
 for(const phrase of ['3/10 · 30%','8/10 · 80%','11/20 · 55%','功能体验 + 竞品与替代'])assert.ok(output.includes(phrase));
 assert.match(contactOutput(4),/Linktree/);assert.match(contactOutput(5),/读取失败/);
});
const {playbooks,drawSheet}=require('./atlas');
for(const key of Object.keys(playbooks)){
 test(key+' has six reference cards, a decision flow and matching static assets',()=>{
  const book=playbooks[key];
  assert.equal(book.cards.length,6);assert.ok(book.cards.every(c=>c.length===7));
  assert.equal(book.notes.length,3);
  const flow=drawSheet(key,'flow');
  assert.ok((flow.match(/marker-end/g)||[]).length>=10);
  for(const mode of ['overview','flow'])assert.equal(drawSheet(key,mode),require('node:fs').readFileSync(require('node:path').join(__dirname,key+'-'+mode+'.svg'),'utf8'));
 });
}
