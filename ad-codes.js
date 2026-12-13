// Pure workflow demo. Accepts fictional markers only, never real authorization codes.
// "verified" and "matched" are manual checks supplied by the demo, not API results.
function assessAdCode({platform,post,scope=false,message="",matched=false,verified=false,until="",today,issue=""}){
 const tt=platform==="tiktok";
 const name=tt?"TikTok Spark Ads":"Instagram Partnership Ads";
 const finish=(state,next,extra={})=>({state,next,...extra});
 const validDay=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
 if(!["instagram","tiktok"].includes(platform)||!/^POST-[A-Z]$/.test(post))return finish("incomplete","先确认平台与合作帖。");
 if(!scope)return finish("hold","尚未确认付费推广范围。先确认品牌、帖子、使用权和期限，不发起索码。");
 if(issue==="revoked")return finish("revoked","达人已撤销许可，停止使用并通知投放负责人。");
 if(issue==="missing")return finish("troubleshoot",tt?
 "请达人确认打开的是本次合作视频的广告设置，检查是否可开启视频授权。仍无入口则交由平台支持核实。":
 "先核对本条 Reel 的合作广告入口，再对照另一条 Reel。若均无入口，请达人核查账号资格；仅一条异常时核查该内容的适用性。");
 if(!validDay(today)||until&&!validDay(until))return finish("review","核对授权到期日。");
 if(until&&until<today)return finish("expired","授权已到期，暂停使用。需要续期时重新征得同意。");
 if(!message.trim())return finish("request",tt?
 "请达人打开约定视频的广告设置，按约定选择授权期限，生成并通过合作渠道回传视频码。":
 "请达人在约定的 Reel 中检查合作广告权限，向指定品牌提供该帖的合作广告码。",{
 draft:"For "+post+", could you share the "+name+" code through our agreed private channel and confirm the authorization period?"
 });
 const markers=message.match(/\[DEMO-(IG|TT)-[A-Z]\]/g)||[];
 if(markers.length!==1||markers[0]!=="[DEMO-"+(tt?"TT":"IG")+"-"+post.slice(-1)+"]"||!matched)
  return finish("review","回传内容与指定平台或帖子尚未匹配。请人工核对达人、原帖和授权范围。");
 if(!until)return finish("dates","尚缺授权期限。请先核对约定日期。");
 if(!verified)return finish("pending","已收到模拟码。需要在平台核验对应的账号、素材、使用权限及有效期。");
 return finish("checked","模拟核验完成，授权记录可交接。不会创建或启动广告。",{platform,post,until});
}
if(typeof module!=="undefined")module.exports={assessAdCode};
// Each row models the next decision after receiving one piece of evidence.
// [label, creator's statement, evidence, next step, optional reply, branches]
function adCases(platform){
 const tt=platform==='tiktok', clip=tt?'视频 A':'Reel A', entry=tt?'视频授权':'合作广告';
 return [
 ['达人说「生成不了」','我试了几次，还是生成不了码。','只有口述，原因未知。已核对合作帖和推广范围。','先看历史截图。没有可用证据时，只问卡在哪一步。收到回复后，选择下方对应分支。','方便发一张'+clip+' 上卡住那一步的截图吗？请遮住无关信息和授权码。',[[1,'找不到入口'],[4,'按钮灰色'],[5,'点击报错'],[6,tt?'期限选不了':'说要品牌批准'],[19,'等待截图']]],
 ['找不到授权入口','菜单里没有这个选项。',clip+' 菜单截图未显示'+entry+'入口。','先确认是约定账号和原帖，再比较同账号另一条视频，区分单帖和账号问题。','可以发一下同一账号另一条视频的菜单截图吗？请遮住授权码。',[[2,'另一条有入口'],[3,'其他视频也没有']]],
 ['仅当前视频异常','另一条可以，就这条不行。','同账号其他视频有入口。','优先查看合作帖的内容限制或不可用提示。不要用另一条视频的码替代，也不要求删帖重发。','这条合作视频有没有显示具体限制原因？',[[18,'提示不符合要求'],[9,'排查后仍无解']]],
 ['多条视频都无入口','我看了几条，都没有。','已比对两条视频，尚未核实账号资格。',tt?'确认登录的是发帖账号，查看该账号的视频授权状态与可用性。':'先核对是否为公开专业账号，再查合作广告资格。已有截图能确认的步骤直接跳过。',tt?'请确认登录的是发帖账号，方便发一下视频授权状态截图吗？':'能发一下账号类型和公开状态的截图吗？',tt?[[12,'恢复入口'],[18,'发现限制'],[9,'账号正确，仍无入口']]:[[8,'账号类型和状态已核对'],[18,'发现限制']]],
 ['按钮是灰色的','能看到按钮，但没法点。','已看到灰色按钮，尚无具体原因。','入口存在，优先看按钮旁的提示。根据原文区分资格、内容或前置设置问题。','灰色按钮旁边写了什么？可以把那行文字发来吗？',[[18,'明确限制'],[6,tt?'期限不可选':'提示审批'],[9,'已排查仍无解']]],
 ['点击后出现报错','点了生成就弹出错误。','按钮可点。尚未确认错误原文、时间及是否已生成。','先核对原始报错和时间，检查已有授权记录。若仍不明，再索取短录屏或核对应用版本，避免反复生成。','能发一下错误原文和出现时间吗？',[[14,'查到记录并已回传'],[9,'复查仍报错']]],
 tt?['无法选择约定期限','这里只能选其他天数。','尚未核实可选期限。','先对照合作约定和当前页面的可选时长，不自行缩短或延长。','可以截一下这条视频可选的授权期限吗？',[[7,'没有约定期限'],[8,'已选错期限'],[12,'可以选择约定期限']]]:
 ['达人说品牌要批准','是不是你们先邀请我才行？','目前只有达人判断，没有待批证据。','核对被邀请品牌、对应 Reel 和页面原文。空白的请求列表无法证明必须先邀请。','请发这条 Reel 的邀请状态截图，保留品牌账号和提示文字。',[[7,'确认品牌待批'],[3,'无待批，核对账号状态']]],
 tt?['期限与约定冲突','截图里的确没有约定时长。','已对照原约定和平台可选期限。','列明差异交商务负责人决定是否调整约定。未确认前不要求达人改选。','',[[12,'新期限已获双方确认']]]:
 ['确有品牌待审批','显示等待指定品牌确认。','已对照品牌账号、对应 Reel 和待审批提示。','交品牌后台负责人核查对应请求，回传处理结果。不要再让达人检查无关设置。审批完成后仍需核实授权范围。','',[[14,'已获回传，待核验']]],
 tt?['选错了授权期限','码有了，但时间和约定不同。','授权期限不匹配。','暂停使用，核对当前记录及可调整方式。请达人按确认后的期限处理，再查生效和到期日。','能截一下这条视频的授权起止日期吗？请遮住代码。',[[14,'已更正，待核验'],[7,'无法调整']]]:
 ['账号全绿，仍然没入口','我是专业账号，状态也都正常。','账号类型和状态已核实，专项资格未知。','查看合作广告或品牌内容的资格提示。普通账号状态正常不足以确认专项资格。','可以发一下专业面板中合作广告资格提示的截图吗？',[[18,'明确不符合'],[9,'资格正常，仍报错']]],
 ['排查后仍不能生成','核对过账号和视频，更新重开也试过了。','模拟记录 · 15:20，原帖持续提示功能不可用，已排除选错帖子。','汇总账号、原帖、提示与时间、已做检查和待核实项。请投放同事查品牌侧权限或协助联系平台支持，保留原交付要求。','',[[14,'问题解决，收到码']]],
 ['群里同时问价格和码','生成不了码，另外能加钱吗？','合作群内出现两个独立需求。','仅接管授权码排查。费用另交商务负责人私下确认，不在群里还价或承诺。','方便发一下对应视频卡住那一步的截图吗？',[[1,'入口缺失'],[5,'报错'],[19,'等待回答']]],
 ['尚未约定推广范围'],['等待回传授权码'],['回传与原帖不符'],['收到码，尚未核验'],['核验通过，交接投放'],['授权已到期'],['授权已撤销'],
 ['资格或内容受限','页面写明了限制。','已确认限制提示，记录对象及原文。','若是内容限制，记录对应视频。若是账号限制，记录资格提示。向负责人说明影响，按平台支持路径复核，不自行豁免交付。','',[[14,'限制解除，收到码']]],
 ['等待截图，暂无更新','我晚点发截图。','已请求当前步骤的截图。','保留当前步骤。未到承诺时间不再催问，无新信息不重复通知。收到新证据后继续原分支。','',[[1,'发来菜单截图'],[4,'发来灰色按钮'],[5,'发来报错']]]
 ];
}
function groupRoute({topic,authorized,matched,manual=false}){
 if(!authorized||!matched||manual)return 'hold';
 if(topic==='mixed')return 'technical_only';
 return topic==='adcode'?'technical':'skip';
}
if(typeof module!=="undefined")Object.assign(module.exports,{adCases,groupRoute});

// Each entry is the next evidence request, not a checklist to send in bulk.
// Keep the handoff with the team when the creator has already supplied enough.
function adGuide(platform){
 if(!['instagram','tiktok'].includes(platform))throw new TypeError('Select a platform');
 const tt=platform==='tiktok',clip=tt?'原视频':'原 Reel';
 const data=[
 ['卡住那一步的截图，保留页面提示，遮住完整码和无关信息。','核对是否为合作原帖，按无入口、按钮灰色、报错或待处理提示继续。','Pode enviar um print da tela em que travou, ocultando o código e os dados pessoais?'],
 ['同账号另一条视频的菜单截图，只需能看清是否有授权入口。','另一条有入口就回查原帖限制。两条都没有则转账号排查。','Pode mostrar o menu de outro vídeo da mesma conta, sem expor o código?'],
 [clip+'的内容限制提示原文或截图。','核对限制具体指向。其他帖子仅用于对照，不换帖索码，不要求删帖。','Qual aviso aparece no vídeo da parceria? Pode enviar só o texto?'],
 tt?['确认当前登录的是发帖账号，并提供该账号的视频授权状态截图。','账号不符先回到发帖账号。账号正确仍没有入口，核对可用性并记录排查结果。','Pode confirmar a conta que publicou o vídeo e mostrar a tela de autorização?']:
 ['账号类型和公开状态页截图，已确认则跳过。','先核对公开状态与账号类型，再查看合作广告专项资格。','Pode mostrar o tipo de conta e se o perfil está público?'],
 ['灰色按钮旁的说明文字或局部截图。','按原文区分内容限制、账号条件、审批或设置问题，不反复点击。','Qual texto aparece ao lado do botão desativado?'],
 ['错误原文和发生时间。截图无法说明时，再补从打开原帖到报错的短录屏。','先查是否已有生成记录。没有记录再核对应用版本和重开结果，同样的报错不重复生成。','Pode enviar o texto do erro e dizer a que horas apareceu?'],
 tt?['原视频当前可选授权期限列表截图。','逐项对照已约定时长。无法匹配交商务确认，不自行选择相近期限。','Pode mostrar as opções de prazo de autorização desse vídeo?']:
 ['该 Reel 的邀请状态截图，保留被邀请品牌账号和提示原文。原帖链接缺失时再补。','对照品牌账号和帖子。只有明确待批才交品牌后台。无待批记录时继续核对资格。','Pode mostrar o status do convite desse Reel, com o perfil da marca e o aviso?'],
 tt?['无需再补截图。已有期限列表和原约定。','商务负责人评估差异。双方重新确认期限后再请达人操作。','']:
 ['无需补充。已核对品牌账号、原帖和待审批提示。','请品牌后台负责人检查指定请求并回传结果。审批后仍须独立核验广告授权。',''],
 tt?['当前授权的起止日期截图，遮住代码。','暂停使用，核对调整方式。经双方确认后再查实际生效和到期日。','Pode mostrar as datas de início e fim da autorização, ocultando o código?']:
 ['合作广告或品牌内容的资格提示截图。','账号状态正常不能单独证明有合作广告资格。按专项提示处理，仍无解再交接。','Pode mostrar o que aparece na seção de elegibilidade para anúncios em parceria?'],
 ['无需重复提供已有资料。如交接缺证据，只补缺失的一项。','提交账号、帖子、原始报错与时间、资格和对照结果、已试步骤及待查问题，请投放协查。',''],
 [clip+'卡住步骤的截图。群里不问价格或合同。','技术问题留在合作群。加价请求交商务负责人私下确认。','Pode mostrar em qual etapa a autorização do vídeo travou? Oculte o código, por favor.'],
 ['暂不索码。先由商务确认是否已约定付费使用权。','按双方已确认的品牌、平台、原帖和期限执行。需变更条款时重新确认。',''],
 [clip+'的授权码和实际授权期限，仅通过双方约定的私密渠道回传。','核对回传的平台、账号和素材。收到码后标记待核验。','Pode enviar o código e o prazo do vídeo combinado pelo canal privado que combinamos?'],
 ['本次合作的原帖链接。核对无误后，再通过私密渠道补正确的码。','停止使用错帖码，逐一核对账号、平台与原帖后重新核验。','Pode confirmar o link da publicação da parceria? Não envie o código no grupo.'],
 ['无需重复回传。仅在缺日期时补授权起止时间。','由投放同事独立核对账号、素材、范围和期限，未完成前不交付使用。',''],
 ['无需补充。','记录核验结果、允许使用的素材和到期日，交接投放团队。',''],
 ['暂不索取新码。若决定续期，再请达人明确是否同意新期限。','先停用并通知投放。双方确认续期后，重新核验授权记录。',''],
 ['无需补充，也不要求恢复或再发码。','立即通知投放停用，记录撤销时间、平台和受影响素材。',''],
 ['无需重复提交已确认的限制提示。','分清账号限制与单帖限制，交负责人评估影响，按平台支持渠道复核，不自动免除交付。',''],
 ['等待已约好的截图，不新增要求。','保留当前排查步骤和承诺时间。收到新证据再继续，没有变化不反复提醒。','']
 ];
 return adCases(platform).map(([label],i)=>{
  const [ask,action,pt]=data[i];
  return {label,ask,action,pt,needsReply:Boolean(pt)};
 });
}
if(typeof module!=='undefined')Object.assign(module.exports,{adGuide});
