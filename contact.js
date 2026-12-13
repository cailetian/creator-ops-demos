// Inspect the text of one explicitly public creator profile supplied by the user.
function findBusinessContact({source,bio,publicProfile}) {
  if(publicProfile!==true) return {status:"skip",reason:"仅处理明确标记为公开的页面",contacts:[]};
  let url;
  try{url=new URL(source);}catch{}
  if(!url||url.protocol!=="https:"||url.username||url.password)
    return {status:"review",reason:"需要有效的公开来源链接",contacts:[]};
  const contacts = new Set();
  for (const line of String(bio||"").split(/\r?\n/)) {
    if(!/business|partnerships?|collabs?|sponsorships?|合作|商务|parcerias?|publicidade/i.test(line)) continue;
    if(/personal|private|support|私人|非商务|不接|拒绝|no (?:collab|business)|not for|do not contact/i.test(line))continue;
    const hits=line.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi)||[];
    if (hits.length!==1) continue;
    contacts.add(hits[0].toLowerCase());
  }
  if(contacts.size!==1) return {status:"review",reason:contacts.size?"多个候选人，需人工核实":"未找到明确标注的合作邮箱",contacts:[]};
  return {status:"candidate",reason:"页面明确标注商务合作，发送前仍需核验",source:url.origin+url.pathname,contacts:[...contacts]};
}
if(typeof module!=="undefined")module.exports={findBusinessContact};
