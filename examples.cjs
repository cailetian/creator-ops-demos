// Run with node examples.cjs. Deterministic examples, no external services.
const {analyzeComments}=require('./comments');
const {routeDataset}=require('./contact');
const {decide,quoteReport,reportRows}=require('./followup');
const {groupRoute,adCases,assessAdCode}=require('./ad-codes');

// 1. What changes when the same creator posts two different concepts?
const sample=require('./comments.json');
for(const videoId of ['A','B']){
 const rows=sample.filter(r=>r.videoId===videoId);
 const {counts,productRate,intentCounts,suggestions}=analyzeComments(rows);
 console.log(videoId,{counts,productRate,intentCounts,suggestions});
}

// 2. No business email vs. data fetch failure vs. a confirmed Linktree contact.
const profiles=['Instagram','TikTok','YouTube','Linktree'].map((platform,i)=>({
 platform,sameCreator:true,publicProfile:true,bio:'Vídeos sobre apps',
 source:i===3?'https://linktr.ee/demo':'https://example.org/'+platform,
 links:i===0?['https://linktr.ee/demo']:[]
}));
console.log(routeDataset(profiles).channel); // IG DM
profiles[1].error=true;
console.log(routeDataset(profiles).channel); // 待复核
profiles[1].error=false;
profiles[3].buttons=[{title:'Parcerias',href:'mailto:studio@example.org'}];
console.log(routeDataset(profiles).channel); // Email

// 3. Only a private chat can receive a quote follow-up.
const quote={project:'demo',identity:'lia',fullScope:true,currency:'BRL'};
console.log(decide(quote).zh); // Only request missing Instagram evidence.
console.log(decide({...quote,group:true}).reply); // Empty
const digest=[quoteReport(quote,'unverified'),{...quoteReport({...quote,promised:true}),at:'11:10',name:'Demo B'}];
console.log(reportRows(digest).length,reportRows(digest,true).length); // 1, 2

// 4. Handle only the technical part of a mixed group message.
const route=groupRoute({topic:'mixed',authorized:true,matched:true});
if(route==='technical_only'){
 const steps=adCases('instagram');
 console.log(steps[0][4],steps[0][5]); // First question and choices
 console.log(steps[6][4],steps[7][3]); // Claimed vs. confirmed pending approval
}
console.log(assessAdCode({platform:'tiktok',post:'POST-A',scope:true,
 message:'[DEMO-TT-A]',matched:true,verified:false,
 today:'2030-01-01',until:'2030-02-01'}).state); // pending
