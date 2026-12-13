// The user interface only calls these templates with the bundled fictional fixtures.
const rationale={
 comments:['找出下一条视频值得改的镜头','先分辨观众是在夸达人、追剧情，还是在问产品。把能复现的问题交产品团队，把能拍出来的改法写进达人 Brief。'],
 contact:['给每位达人留一个可靠的联系入口','先确认跨平台账号属于同一人，再选择一个首选渠道。缺邮箱仍可跟进，查询失败需要补查，避免重复邀约。'],
 bot:['让负责人知道哪一单需要决策','私聊先核对项目与最新回复，报价齐全、材料齐全、双方接受分别记录。群里谈价格不接管，广告码问题另走授权流程。'],
 ads:['确认这条视频是否能按约定交给投放','先核对合作群、账号、帖子和推广约定，再区分达人端问题与品牌后台操作。已有证据直接复用，每轮只问当前缺项。']
};
function explainWorkflow(key,steps){
 const [title,why]=rationale[key];
 return '<section class="reason"><div><small>业务逻辑</small><h3>'+title+'</h3><p>'+why+'</p></div><div><small>处理逻辑</small>'+
 [0,2,4].map((j,k)=>'<div class="reasonstep"><i>0'+(k+1)+'</i><div><b>'+steps[j]+'</b><p>'+steps[j+1]+'</p></div></div>').join('')+'</div></section>';
}
function contactOutput(i){
 const channel=['IG DM','Instagram','TikTok','YouTube','Linktree','TikTok','YouTube'][i];
 const outcome=i===0?'保留 Instagram 主页，邮箱留空。核对历史后准备首次私信。':i===5?'TikTok 读取失败。补查后再判断，不提前列入私信名单。':i===6?'YouTube 留了两个合作邮箱。先核实本项目的联系人，暂不联系。':'在 '+channel+' 核实公开商务邮箱后，保留来源并停止继续检索。';
 return '<section class="guide"><small>输出范例　/　联系名单</small><h3>Lia · '+(i===0?'IG DM 待办':i>4?'人工复核':'邮件待办')+'</h3><p>'+outcome+'</p><div class="guideRows">'+
 [['有唯一商务邮箱','登记邮箱、来源和平台。核对历史后只走邮件。'],['查完仍无邮箱','保留 IG 主页进入私信名单，不猜地址。'],['读取失败或来源冲突','保留已查结果，标记断点，交人工补查。'],['拒绝合作','停止联系，不从另一平台绕回邀约。']].map(([a,b],k)=>'<div class="'+(k===(i===0?1:i>4?2:0)?'picked':'')+'"><b>'+a+'</b><span>'+b+'</span></div>').join('')+'</div></section>';
}
function quoteFlow(i,delivery,summary){
 const active=delivery==='unverified'?'check':delivery==='verified'?'wait':['ask','ask','review','wait','check','manual','review','manual','done','group'][i];
 const node=(id,title,desc)=>'<div class="node '+(id===active?'picked':'')+'" '+(id===active?'aria-current="step"':'')+'><b>'+title+'</b><span>'+desc+'</span></div>';
 const update=summary?[summary.price,summary.docs,summary.sent,summary.next].join('　/　'):'核对报价范围、材料和回执，记录下一步。';
 const arrow='<div class="down" aria-hidden="true">↓</div>';
 return '<section class="guide" id="waMap"><small>WhatsApp　/　合作流程图</small><h3>从达人来信到团队交接</h3><p class="sub">橙色标出当前情境的处理位置。模拟发送后，按核验结果更新。</p>'+
 '<div class="diagram"><div class="rootNode">收到消息 · 核对联系人、项目和最新记录</div>'+arrow+
 '<div class="fork">'+node('group','合作群','不接管议价。已授权的 Ad Code 问题转技术排查。')+
 node('private','可跟进的私聊','核对币种、双平台交付、周期、使用权及受众材料。')+
 node('manual','拒绝或人工接手','保留停止或交接标记，不再自动跟进。')+'</div>'+
 '<div class="down">↓　仅私聊继续</div><div class="rootNode gate">报价与材料是否齐全？</div>'+arrow+
 '<div class="fork">'+node('ask','缺项 → 针对性补问','保存草稿，发送后核对收件人、外发原文及回执。')+
 node('wait','已发送或约好回复','等待新消息，再回到资料核对。无变化不重复提醒。')+
 node('review','齐全或涉及例外','提交负责人审批。还价、付款与合同由人工决定。')+'</div>'+
 '<div class="connect"><span>↓ 回执不明</span><span>↺ 收到补充后复核</span><span>↓ 获批且对方接受</span></div>'+
 '<div class="fork finalRow">'+node('check','暂停重发','先查记录，仍不明确就标为待核验并汇报异常。')+
 node('report','记录与汇报','重要变化主动通知。按需分项目倒序列出缺项和下一步。')+
 node('done','交接执行','确认双方条款后，交接脚本、排期和授权范围。')+'</div></div>'+
 '<div class="tip">当前处理记录　Lia · 新合作　/　'+update+'</div></section>';
}
function exampleOutput(sample,analyze,dimensions,pct){
 const all=analyze(sample),a=analyze(sample.filter(x=>x.videoId==='A')),b=analyze(sample.filter(x=>x.videoId==='B'));
 const intent=Object.entries(all.intentCounts).map(([name,n])=>name+' '+n+' 条').join('，');
 const product=r=>r.product+'/'+r.valid+' · '+pct(r.productRate);
 const mention=(r,d)=>r.counts[d]+'/'+r.valid;
 const titles=['实测断网前后同一操作，故障先复现。','让角色在地铁断网时自然用到产品。','同一设备和网络下比较离线操作步骤。','演示官方入口，置顶下载说明。','展示权限用途、免费范围与付费条件。','保留达人风格，用场景问题引导评论。'];
 const evidence=all.items.find(x=>x.video==='B'&&x.labels.includes(dimensions[2])&&x.labels.includes(dimensions[0]));
 return '<section class="guide" id="commentOutput"><div class="line"><small>输出范例　/　两条视频合并复盘</small><span class="marker">虚构数据 · 示意</span></div>'+
 '<h3>剧情吸引了讨论，产品卖点还需要实拍</h3><p>Apify 原始记录 '+all.total+' 条，剔除 '+all.duplicate+' 条重复和 '+all.noise+' 条噪声，保留 '+all.valid+' 条。'+
 '剧情版的产品讨论占比低于实测版。样本较小，下一轮只测试植入时点。</p>'+
 '<div class="scoreline">'+[[a,'A · 地铁剧情版'],[b,'B · 功能实测版'],[all,'合计 · 产品相关']].map(([r,n])=>'<div><small>'+n+'</small><b>'+product(r)+'</b></div>').join('')+'</div>'+
 '<h4>一条评论如何进入报告</h4><div class="quoteEx"><span lang="pt-BR">'+evidence.text+'</span><br>'+evidence.zh+'<div class="sub">视频 B　→　'+evidence.labels.join(' + ')+'　→　两个维度各记 1 次，产品讨论只记 1 条。</div></div>'+
 '<div class="matrix"><div class="matrixHead"><strong>分析维度</strong><b>剧情 A</b><b>实测 B</b><b>给团队的建议</b></div>'+
 dimensions.map((d,k)=>'<div><strong>'+d+'</strong><span>'+mention(a,d)+'</span><span>'+mention(b,d)+'</span><span>'+titles[k]+'</span></div>').join('')+'</div>'+
 '<div class="sub">分母为各视频的有效评论。功能、竞品、下载、付费与信任四类取并集。' + all.counts[dimensions[3]] + ' 条下载相关评论中，'+intent+'。用户自述不作为归因安装量。</div>'+
 '<div class="tip"><b>下一条怎么拍</b>　开场保留朋友在地铁里遇到断网的冲突，紧接手机录屏，最后再接原来的反转。先由产品同事验证设备和功能边界，再拍实际操作。对照版仅改变植入位置，复盘植入段留存、产品讨论占比和 CPI。</div></section>';
}
function adTable(platform,rows,current){
 const name=platform==='tiktok'?'TikTok Spark Ads':'Instagram 合作广告';
 const groups=[['生成与账号排查',[0,1,2,3,4,5,6,7,8,9]],['回传、核验和到期',[11,12,13,14,15,16,17]],['混合消息与其他例外',[10,18,19]]];
 return '<section class="guide" id="adTable"><small>对照表　/　达人需要补什么</small><h3>'+name+' · 20 种情况</h3><p>点击情况查看对应演示和回复草稿。只补当前缺少的证据。截图遮住无关信息和代码，完整授权码通过约定的私密渠道回传。</p>'+
 '<div class="filters">'+['instagram','tiktok'].map(k=>'<button data-switch="'+k+'" class="'+(platform===k?'':'secondary')+'">'+(k==='instagram'?'Instagram':'TikTok')+'</button>').join('')+'</div>'+
 groups.map(([title,ids])=>'<details class="adGroup" '+(ids.includes(current)?'open':'')+'><summary>'+title+' · '+ids.length+' 项</summary><div class="adHead"><b>当前情况</b><b>请达人补充</b><b>运营处理方案</b></div>'+
 ids.map(k=>{const r=rows[k];return '<div class="adRow '+(current===k?'picked':'')+'"><button data-case="'+k+'">'+r.label+' ↗</button><span>'+r.ask+'</span><span>'+r.action+'</span></div>'}).join('')+'</details>').join('')+'</section>';
}
if(typeof module!=='undefined')module.exports={quoteFlow,exampleOutput,contactOutput,adTable};
