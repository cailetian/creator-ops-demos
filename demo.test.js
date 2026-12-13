const test=require('node:test'),assert=require('node:assert/strict');
const {analyzeComments}=require('./comments'),{decide,simulate,verifySend}=require('./followup'),{findBusinessContact}=require('./contact');
const sample=require('./comments.json');
const profile=(bio,publicProfile=true,source="https://example.org/demo?tracking=no")=>findBusinessContact({source,publicProfile,bio});
test('Counts all valid comments once and allows topic overlap',()=>{
 const r=analyzeComments(sample);
 assert.deepEqual([r.total,r.valid,r.noise,r.duplicate],[12,8,2,2]);
 assert.equal(r.counts['获取与安装'],3);
 assert.equal(r.items.find(i=>i.text.includes('闪退')).labels.length,2);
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
 const summary=await collect({token:'demo',actor:'demo~comments',input:{limit:12},allowRun:true,delay:async()=>{},fetcher});
 assert.deepEqual(calls,['POST','GET','GET']);assert.equal(summary.valid,8);assert.ok(!('items' in summary));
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
