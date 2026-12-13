// CLI: run a configured Apify Actor (opt in) or read an existing dataset.
// Use a server-side token only. No datasets or comment text are written to disk.
const {analyzeComments}=require('./comments');
const valid = s=>typeof s==="string" && /^[A-Za-z0-9_-]+(?:~[A-Za-z0-9_-]+)?$/.test(s);
async function collect({actor,input,dataset,token,allowRun=false,limit=100,competitors=[],fetcher=globalThis.fetch,delay=ms=>new Promise(r=>setTimeout(r,ms))}){
 if(!token)throw Error('Missing APIFY_TOKEN');
 if(!Number.isInteger(limit)||limit<1||limit>1000)throw Error('Limit must be 1 to 1000');
 async function request(path,data){
  const res=await fetcher('https://api.apify.com/v2/'+path,{
   method:data?'POST':'GET', redirect:'error',signal:AbortSignal.timeout(40000),
   headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
   body:data?JSON.stringify(data):undefined
  });
  if(!res.ok)throw Error('Apify HTTP '+res.status);
  return res.json();
 }
 if(!dataset){
  if(!allowRun||!valid(actor)||!input||typeof input!=='object'||Array.isArray(input))
    throw Error('Actor run requires explicit opt-in, an actor ID and a JSON input object');
  let {data:run}=await request('acts/'+actor+'/runs',input);
  for(let i=0;i<60&&['READY','RUNNING'].includes(run.status);i++){
   if(!valid(run.id))throw Error('Invalid run ID');
   await delay(5000);run=(await request('actor-runs/'+run.id)).data;
  }
  if(run.status!=='SUCCEEDED')throw Error('Actor did not finish successfully. Check the run before retrying.');
  dataset=run.defaultDatasetId;
 }
 if(!valid(dataset))throw Error('Invalid dataset ID');
 let rows=[];
 while(rows.length<limit){
  const size=Math.min(100,limit-rows.length);
  const batch=await request('datasets/'+dataset+'/items?format=json&offset='+rows.length+'&limit='+size);
  if(!Array.isArray(batch))throw Error('Expected an array of dataset items');
  rows.push(...batch.slice(0,size));if(batch.length<size)break;
 }
 const summarize=batch=>{
  const {items,...summary}=analyzeComments(batch,{competitors});
  return summary;
 };
 // Keep raw video identifiers, URLs and text out of the CLI output.
 const clips=new Map();
 for(const row of rows){
  const id=row?.videoId??row?.postId??row?.awemeId??row?.videoUrl;
  if(id==null||!String(id).trim())continue;
  const key=JSON.stringify([row.platform||'',String(id)]);
  if(!clips.has(key))clips.set(key,[]);
  clips.get(key).push(row);
 }
 const byVideo=Array.from(clips.values(),(batch,i)=>({sample:i+1,...summarize(batch)}));
 return {...summarize(rows),byVideo};
}
module.exports={collect};
if(require.main===module){
 const [mode,id,path]=process.argv.slice(2);
 (async()=>{
  if(!['--dataset','--run-actor'].includes(mode))throw Error('Use --dataset ID or --run-actor ACTOR_ID INPUT_FILE');
  const cfg=mode==='--dataset'?{dataset:id}:{actor:id,allowRun:true,input:JSON.parse(require('node:fs').readFileSync(path,'utf8'))};
  console.log(JSON.stringify(await collect({...cfg,token:process.env.APIFY_TOKEN}),null,2));
 })().catch(e=>{console.error(e instanceof SyntaxError?'Invalid JSON':e.message);process.exitCode=1});
}
