// Public simulation. Input is a structured snapshot of the current conversation.
// No access to WhatsApp, Codex, contact lists, internal pricing or rate cards.
function decide(s) {
  const step = (state,title,why,reply="",zh="") => ({state,title,why,reply,zh});
  if(s.stop) return step("stop","结束跟进","对方明确拒绝后保留停止标记。重启任务也不重新邀约。");
  if(s.manual||s.group||!s.identity||!s.project) return step("human","暂停自动操作","群聊、身份未核实或同事已接手时，保留现有记录，交给负责人处理。");
  if(s.uncertain) return step("check","核对发送记录，暂不重发","回看当前对话，核对收件人、外发文本和消息状态。没有可靠回执时保留待核验标记。");
  if(s.money) return step("human","交给负责人确认","付款、合同和额外授权需要单独确认。整理当前约定与问题，不代替团队作出承诺。");
  if(s.promised||s.reminded) return step("wait","等达人回复","对方承诺的回复时间还没到，或本轮已经提醒过。保留待办，下次先查新消息。");
  if(!s.currency||!s.fullScope) return step("ask","先问清报价范围","单平台报价不能作为双平台总价。保留原始数字，只补问未确定的项目。",
    !s.currency&&!s.fullScope?"Em qual moeda? Quanto ficaria o pacote com TikTok e Reels?":!s.currency?"Em qual moeda está o valor?":"Quanto ficaria o pacote com TikTok e Reels?",
    !s.currency&&!s.fullScope?"请问币种是什么？TikTok 和 Reels 两个平台的套餐总价是多少？":!s.currency?"请问报价使用什么币种？":"请问双平台套餐总价是多少？");
  if(!s.insights) return step("ask","只补问 Instagram 材料","报价已注明币种和双平台范围，TikTok 截图已收。还缺 Instagram 受众地区和统计周期。无需重问报价。",
    "Obrigada! Pode enviar um print dos principais países do público do Instagram, com o período visível?",
    "谢谢！能发一张 Instagram 受众主要国家的截图，带上统计周期吗？");
  if(!s.approved||!s.accepted) return step("human","提交审核，暂不确认成交","报价和材料已经齐全。等待负责人确认预算及双方确认条款，再安排制作。");
  return step("handoff","交接内容制作","负责人已批准，达人已明确接受交付范围和条款。交接脚本要求、发布日期和授权范围。");
}
function verifySend({sameChat,sameText,sent}) {
  return sameChat&&sameText&&sent?"verified":"unverified";
}
function simulate(s,receipt,ledger) {
  const r=decide(s);
  if(!r.reply||!s.authorized)return 'draft_only';
  const key=JSON.stringify([s.project,s.identity,s.messageId]);
  if(!s.messageId||ledger.has(key))return 'blocked';
  ledger.set(key,'prepared');
  const result=verifySend(receipt);
  ledger.set(key,result);
  return result;
}
if(typeof module!=="undefined")module.exports={decide,verifySend,simulate};
