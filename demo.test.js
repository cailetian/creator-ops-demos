const test=require('node:test'),assert=require('node:assert/strict');
const {analyzeComments}=require('./comments'),{draftReply}=require('./followup'),{findBusinessContact}=require('./contact');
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
test('Opt out wins over other intents and persists',()=>{
 assert.equal(draftReply('STOP, my rate is $50').stage,'stopped');
 assert.equal(draftReply('Interested','stopped').draft,'');
});
test('Sensitive requests are escalated',()=>assert.equal(draftReply('Invoice $100').draft,''));
test('No automatic sends',()=>{
 for(const text of ['Brief please','Rate is $180','Draft attached','Posted','Hi','STOP']){
  assert.equal(draftReply(text).send,false);
 }
});
test('Quote, draft and publication have different next steps',()=>{
 assert.deepEqual(['报价','draft','published'].map(x=>draftReply(x).stage),['negotiation','draft','published']);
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
const {createBot}=require('./followup');
test('Bot auto-replies once per incoming message in its simulated outbox',()=>{
 const b=createBot(),event={id:'01',chat:'studio',text:'I am interested'};
 assert.equal(b.receive(event).autoReplied,true);
 assert.equal(b.receive(event).stage,'duplicate');
 assert.equal(b.outbox.length,1);
 assert.equal(b.receive({...event,id:'02',text:'My rate is $90'}).autoReplied,false);
 assert.equal(b.outbox.length,1);
});
test('Opt out locks only the requesting chat',()=>{
 const b=createBot();b.receive({id:'1',chat:'A',text:'STOP'});
 assert.equal(b.receive({id:'2',chat:'A',text:'draft attached'}).stage,'stopped');
 assert.equal(b.receive({id:'2',chat:'B',text:'draft attached'}).autoReplied,true);
 assert.equal(b.outbox.length,1);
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
