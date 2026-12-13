// Turn one incoming message into a suggested response. No transport layer.
function draftReply(text,previous="new") {
  const s=String(text||"").trim();
  const make=(stage,action,draft="",needsReview=true)=>({stage,action,draft,needsReview,send:false});
  if (previous==="stopped" || /\bstop\b|unsubscribe|do not contact|don't contact|别联系|退订|não me contate|pare de enviar/i.test(s))
    return make("stopped","停止跟进，不生成回复","",false);
  if (!s) return make("review","消息为空，等待人工查看");
  if (/contract|pay(?:ment)?\b|bank|invoice|transfer|legal|合同|转账|收款|付款|发票|pagamento|contrato/i.test(s))
    return make("review","合同或款项需人工处理");
  if (/\d|price|rate\b|fee\b|budget|报价|预算|preço|valor/i.test(s))
    return make("negotiation","核对交付范围与报价，暂不承诺预算",
      "Thanks for the details. Could you confirm the deliverables and usage rights included in your quote?");
  if (/published|live now|posted|已发|上线|publiquei/i.test(s))
    return make("published","核对发布链接","Thanks for the update. Could you share the live post link?");
  if (/draft|preview|roteiro|初稿|脚本|预览/i.test(s))
    return make("draft","等待内容审核","Thanks for the draft. We’ll review it and follow up with feedback.");
  if (/interested|brief|有兴趣|合作要求|interesse/i.test(s))
    return make("brief","确认合作形式","Thanks for your interest! Which format works best for your audience?");
  return make("review","无法可靠判断意图，请人工查看");
}
if(typeof module!=="undefined") module.exports={draftReply};

// The outbox is a local array. It never calls a messaging service.
function createBot() {
  const seen=new Set(),states=new Map(),outbox=[];
  function receive({id,chat,text}) {
    if (!id||!chat||typeof text!=="string") throw new TypeError("Missing id, chat or text");
    const key=JSON.stringify([chat,id]);
    if(seen.has(key)) return {stage:"duplicate",action:"重复消息已忽略",autoReplied:false};
    seen.add(key);
    const r=draftReply(text,states.get(chat));
    states.set(chat,r.stage);
    const autoReplied=["brief","draft","published"].includes(r.stage);
    if(autoReplied) outbox.push({chat,inReplyTo:id,body:r.draft});
    return {stage:r.stage,action:r.action,autoReplied,
      response:autoReplied?r.draft:"",reviewDraft:autoReplied?"":r.draft};
  }
  return {receive,outbox};
}
if(typeof module!=="undefined")module.exports.createBot=createBot;
