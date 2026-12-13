// Original, portable SVG diagrams. These are synthetic examples, not live project settings.
const playbooks={
 bot:{
 title:'WhatsApp 博主合作',sub:'双平台合作 · 私聊议价与团队交接',alert:'私聊核对报价与材料，合作群只接管广告授权问题',
 strip:'TikTok 视频 × 1　｜　Instagram Reel × 1　｜　同一条素材　｜　受众材料　｜　使用权与授权期限',
 cards:[
 ['完整交付范围','tt TikTok 发布一条合作视频','ig Instagram Reels 同步同一素材','story 核实是否包含 Story 转发','link 确认主页挂链位置与起止日','file 列明视频使用平台和地区','code 广告码期限与使用权分别核对'],
 ['材料与资格','user 核对两个平台的账号和主页','chart 分平台收集受众地区截图','clock 标明统计周期和数据口径','phone 确认演示设备与功能适用性','warn 截图不清或数据冲突交人工','check 已核实的材料不重复索取'],
 ['报价与决策','tag 由达人先报总价、币种和周期','cash 单平台报价不能当作套餐总价','list 对照交付范围，确认是否含授权','history 新项目不直接沿用旧报价','user 负责人决定还价金额与例外','check 预算获批后仍需双方确认条款'],
 ['跟进与发送','chat 先读近期消息与人工处理记录','clock 对方承诺稍后补交时先等待','send 只补问当前缺项，避免连续催促','file 发送前保存草稿并核对收件人','check 发出后回读原文和发送状态','warn 回执不明先查记录，不重复发送'],
 ['汇报与交接','bell 重要新回复、异常和交接才通知','sort 按处理时间倒序汇总新进展','link 附核实的主页与联系方式','list 分列报价、缺项和待决策事项','folder 新报价与旧项目执行分开记录','user 双方确认后移交制作与排期'],
 ['接管边界','lock 议价只处理已授权的私聊','group 合作群仅排查 Ad Code 问题','ban 达人明确拒绝时停止跟进','pause 同事接手后保留人工处理状态','cash 合同和实际付款由团队执行','help 未核实的条件标为待确认']],
 notes:[['tag','报价规则','先确认同一视频的双平台总价。','不在群内还价或承诺预算。'],['check','发送核验','对照收件人、外发原文和回执。','无法核实时暂停重发。'],['bell','汇报规则','重要变化主动通知，按需倒序汇总。','报价、材料和条款分别记录。']],
 foot:'私聊跟进使用 Codex Computer Use 与 Skill。公开案例只模拟判断，不连接真实会话。'
 },
 comments:{
 title:'Apify 评论分析',sub:'巴西工具类 App · 剧情版与功能实测版',alert:'先区分观众在聊剧情还是产品，再把评论证据写进拍摄建议',
 strip:'两条视频　｜　原始 24 条　｜　重复 2 条　｜　噪声 2 条　｜　有效 20 条　｜　产品相关 11 条',
 cards:[
 ['功能体验 · 6 条','phone 识别设备、离线和锁屏问题','chat 观众询问安卓能否离线使用','warn 有人反馈应用打开后卡死','list 先确认机型、版本和复现步骤','video 同一设备实拍断网前后操作','chart 复盘演示段留存和故障反馈'],
 ['剧情与植入 · 7 条','video 标注人物冲突、反转和植入','chat 有人喜欢结尾，也有人嫌广告生硬','chart 剧情版 6 条评论在聊情节','target 其中仅 1 条同时涉及产品','edit 在角色遇到断网时展示操作','split 只改变植入时点做对照测试'],
 ['竞品与替代 · 3 条','search 找出竞品名称和用户原有习惯','chat 为什么要从应用 B 换过来？','list 分清功能比较、价格和迁移成本','split 同一设备上对照离线操作步骤','warn 提及竞品不能直接判定偏好','check 只把已核实的差异写进台词'],
 ['下载与使用 · 4 条','link 2 条询问如何获取应用','download 1 条表示计划下载','phone 1 条自述已下载并遇到卡顿','video 结尾展示官方入口和首次打开','pin 置顶下载说明，明确入口位置','chart 用归因数据核对实际安装和 CPI'],
 ['付费与信任 · 3 条','cash 识别免费范围与收费疑问','lock 区分权限、隐私和来源顾虑','search 向产品团队核实当地收费规则','video 录屏展示免费功能与付费入口','warn 未核实前不承诺永久免费','chart 观察同类疑问和落地页流失'],
 ['达人互动 · 3 条','user 识别粉丝对达人的直接回应','chat 夸赞穿搭或风格单独归类','group 区分粉丝互动与产品讨论','edit 保留达人的自然表达方式','help 用一个具体使用问题收尾','target 看讨论是否转向产品和下载']],
 notes:[['chart','分母与去重','每条可跨维度，产品讨论取并集。','两条视频各有 10 条有效评论。'],['video','拍摄建议','地铁断网后立即接入功能展示。','保留原人物、时长和反转结尾。'],['target','验证建议','对比植入段留存与产品讨论占比。','再核对归因安装和 CPI。']],
 foot:'虚构葡语样本 · 分类和比例用于展示分析方法，不能据此推断实际投放效果。'
 },
 contact:{
 title:'达人商务邮箱查找',sub:'Apify 公开资料 · 跨平台身份核实与联系分流',alert:'找到唯一商务邮箱就停止查找，所有渠道查完仍无邮箱才转 IG DM',
 strip:'Instagram　→　TikTok　→　YouTube　→　主页 Linktree　｜　邮件邀约　·　IG DM　·　人工复核',
 cards:[
 ['Instagram 起点','ig 记录目标达人的原始主页','user 核对账号、内容和品牌归属','search 查阅简介与公开商务字段','link 保存主页关联的其他账号','tree 记下 Linktree，留待最后核实','mail 商务邮箱明确则保留来源'],
 ['TikTok 补查','tt 优先从公开关联链接进入','user 核对是否属于同一位达人','warn 不能仅凭昵称相同合并账号','search 查看简介中的合作说明','tag 识别 Business、Parcerias 等词','pause 读取失败记录断点，稍后补查'],
 ['YouTube 频道','yt 确认频道与目标账号相互关联','file 核对公开简介和合作说明','mail 只提取明确标注的商务邮箱','ban 排除客服、私人及无关地址','group 多位经纪人并存时先复核','link 记录可回溯的频道来源'],
 ['主页 Linktree','tree 回到达人自己挂出的聚合页','link 核实链接与原主页的关联','search 查找合作、商务或经纪入口','mail 解析合作按钮中的 mailto 地址','lock 不能确认所属时暂停联系','check 明确合作用途后再入邮件名单'],
 ['名单输出','mail 找到邮箱，记录地址与来源','ig 均未找到，保留 IG 主页','chat 邮箱留空，标记 IG DM 待办','list 未查完时保留待复核状态','history 联系前检查历史与负责人','send 同一达人只保留一个首选渠道'],
 ['异常与停止','warn 读取失败与无邮箱分别处理','help 同名账号或邮箱冲突交人工','lock 公开状态不明时不采纳地址','ban 明确拒绝后不换平台继续邀约','pause 人工已接手时保留处理记录','check 待办和实际发送分开记录']],
 notes:[['user','先核实身份','使用公开关联关系交叉核对。','同名本身不能证明是同一人。'],['mail','有邮箱就停止','记录公开商务邮箱、用途与来源。','先查历史，避免多渠道重复邀约。'],['ig','无邮箱转私信','全部查完才进入 IG DM 名单。','读取失败留在待复核名单。']],
 foot:'公开资料示例 · 只整理可用的商务联系方式，不猜测私人邮箱，不实际发送邀约。'
 },
 ads:{
 title:'广告授权码排查',sub:'Instagram 合作广告 · TikTok Spark Ads · 合作群技术支持',alert:'先看原帖和已有证据，每次只补一个缺项，核验通过才交投放',
 strip:'合作群与原帖　｜　使用权范围　｜　截图与报错　｜　品牌审批　｜　授权期限　｜　核验交接',
 cards:[
 ['达人说生成不了','group 核对已授权合作群和发帖账号','link 匹配约定平台与原视频链接','file 确认付费推广范围和使用期限','image 请达人截取卡住的那一步','lock 隐去完整码及无关个人信息','cash 群里同时问价格时另交商务'],
 ['入口缺失','split 补同账号另一条视频的菜单图','video 仅本帖异常，补内容限制提示','ig 多条 Reel 异常，查账号类型','user 公开状态与专项资格分开核实','tt TikTok 核对发帖账号授权状态','ban 不用其他帖子替换合作原帖'],
 ['按钮灰色或报错','image 灰色按钮，补旁边的提示文字','clock 点击报错，补原文和出现时间','history 先查是否已有生成记录','video 单张图不足时再补短录屏','phone 核对版本和重开结果，不重复试','warn 仍未解决，附排查记录交接'],
 ['Instagram 品牌审批','ig 先核实是否真的有待批请求','image 请补原 Reel 的邀请状态截图','tag 保留品牌账号与提示原文','help 空列表不能证明必须先发邀请','user 明确待审批后交品牌后台核对','check 审批结果与授权可用性分开查'],
 ['TikTok 授权期限','tt 回到对应视频查看授权设置','clock 补当前可选期限列表截图','split 逐项对照已约定的时长','warn 无匹配期限，交商务重新确认','image 选错期限，补实际起止日期','pause 未核对前暂停使用该授权'],
 ['回传和交接','lock 完整码仅通过约定私密渠道回传','link 错帖先补原链接，再核对正确码','check 查账号、素材、范围和到期日','file 核验后登记并移交投放团队','ban 撤销或到期，通知投放立即停用','history 已有充分证据时不重复催问']],
 notes:[['image','找达人补什么','先看卡住的页面，只补缺失证据。','报错保留原文和发生时间。'],['group','什么时候转团队','明确需要后台操作或仍无法解决。','附原帖、已试步骤和待核实事项。'],['lock','什么时候可交接','核对账号、原帖、使用范围和期限。','仅收到授权码不能确认可用。']],
 foot:'合作群只接管授权技术问题 · 群里不议价，不索取登录验证码，不公开完整广告码。'
 }
};

const glyphs={
 tt:'M14 3v12a5 5 0 1 1-5-5 M14 3q1 6 7 6',
 ig:'M7 3h10q4 0 4 4v10q0 4-4 4H7q-4 0-4-4V7q0-4 4-4 M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M17 7h.5',
 yt:'M6 5h12q4 0 4 4v6q0 4-4 4H6q-4 0-4-4V9q0-4 4-4 M10 9l5 3-5 3z',
 story:'M21 12a9 9 0 1 1-9-9 M16 3l1 1 M20 7l1 1 M12 8v8 M8 12h8',
 tree:'M12 3v12 M4 9h16 M6 3l12 12 M6 15L18 3 M12 18v4',
 link:'M10 14l4-4 M7 11l-3 3a4.5 4.5 0 0 0 6.5 6l4-4 M17 13l3-3a4.5 4.5 0 0 0-6.5-6l-4 4',
 file:'M5 2h9l5 5v15H5z M14 2v6h5 M9 12h6 M9 16h5',
 code:'M7 6l-5 6 5 6 M17 6l5 6-5 6 M14 3l-4 18',
 user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21v-2q0-5 8-5t8 5v2z',
 group:'M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M2 21v-2q0-5 7-5t7 5v2 M16 4q6 3 0 8 M18 15q4 1 4 6',
 chart:'M3 21h18 M5 17v-5h2v5z M11 17V8h2v9z M17 17V3h2v14z',
 phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2 M10 5h4 M11 19h2',
 warn:'M12 3L2 21h20z M12 10v4 M12 17v.3',
 check:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0 M7 12l3 3 7-7',
 tag:'M3 3h10l9 9-10 10-9-9z M9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
 cash:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0 M15 8H10a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H9 M12 6v12',
 list:'M3 5l1 1 3-3 M10 5h11 M3 12l1 1 3-3 M10 12h11 M3 19l1 1 3-3 M10 19h11',
 history:'M3 10a9 9 0 1 1 1 7 M3 4v6h6 M12 7v6l4 2',
 chat:'M4 3h16q2 0 2 3v10q0 2-3 2H9l-6 4V6q0-3 1-3 M7 9h.4 M12 9h.4 M17 9h.4',
 clock:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0 M12 6v7l4 2',
 send:'M2 10l20-8-8 20-3-9z M11 13L22 2',
 bell:'M3 17h18l-2-4V9a7 7 0 1 0-14 0v4z M10 20q2 3 4 0',
 sort:'M4 5h11 M4 11h8 M4 17h5 M18 5v15 M14 16l4 4 4-4',
 folder:'M2 5h8l2 3h10v12H2z M3 11h18',
 lock:'M5 10h14v12H5z M8 10V7a4 4 0 1 1 8 0v3 M12 15v2',
 ban:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0 M5 5l14 14',
 pause:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0 M9 8v8 M15 8v8',
 help:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4 3l-1 2 M12 17h.2',
 video:'M3 5h13v14H3z M16 10l6-4v12l-6-4',
 target:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0 M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 12h.3',
 edit:'M3 21l2-7L17 2l5 5-12 12z M14 5l5 5 M5 14l5 5',
 split:'M12 21v-7L4 6 M4 11V5h6 M12 14l8-8 M14 5h6v6',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6',
 download:'M12 3v12 M7 10l5 5 5-5 M3 16v5h18v-5',
 pin:'M6 3h12l-2 9 4 4H4l4-4z M12 16v6',
 mail:'M2 5h20v14H2z M2 6l10 8L22 6',
 image:'M3 3h18v18H3z M3 17l5-5 4 4 4-6 5 6 M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
 speaker:'M3 9h6l8-5v16l-8-5H3z M6 15l2 6h4l-2-6 M20 8q4 4 0 8'
};
function drawSheet(key,kind){
 const d=playbooks[key],isMap=kind==='flow',ink='#0c2547',muted='#365171';
 if(!d||!['overview','flow'].includes(kind))throw new TypeError('Unknown diagram');
 const clean=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const prefix=key+kind;
 const ten=(text,size)=>Array.from(text).reduce((n,c)=>n+(/[ -~]/.test(c)?(/[il. 1]/.test(c)?.34:/[WM@]/.test(c)?.93:.61):1),0)*size;
 const label=(x,y,s,size=21,weight=500,pos='middle',color=ink,max=1390)=>{
  const f=Math.min(size,Math.floor(size*max/ten(s,size)*10)/10);
  return '<text x="'+x+'" y="'+y+'" text-anchor="'+pos+'" fill="'+color+'" font-size="'+f+'" font-weight="'+weight+'">'+clean(s)+'</text>';
 };
 const box=(x,y,w,h,fill,stroke='none',r=12,bw=1.5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+bw+'"/>';
 const icon=(name,x,y,size=25,tone)=>{
  if(!glyphs[name])throw Error('Unknown icon '+name);
  const color=tone||({warn:'#d47c00',ban:'#bf3548',check:'#007e75',yt:'#dd2935',ig:'#b83277',tt:'#111b32',tree:'#048474',send:'#0e73a7',target:'#00887f'})[name]||'#3c5271';
  return '<path d="'+glyphs[name]+'" transform="translate('+x+' '+y+') scale('+size/24+')" fill="none" stroke="'+color+'" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>';
 };
 const grad=(n,a,b)=>'<linearGradient id="'+prefix+n+'" x2="0%" y2="100%"><stop stop-color="'+a+'"/><stop offset="100%" stop-color="'+b+'"/></linearGradient>';
 const fill=n=>'url(#'+prefix+n+')';
 const title=d.title+'｜'+(isMap?'当前流程逻辑':'知识库总览');
 let body='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" width="1440" height="900" role="img" aria-label="'+title+'" font-family="PingFang SC, Microsoft YaHei, Noto Sans CJK SC, Arial, sans-serif"><title>'+title+'</title><defs>'+
 grad('a','#21b4a3','#008c84')+grad('mint','#abf2e8','#7ee2d5')+grad('gold','#ffe294','#ffca4a')+grad('wait','#f2f5f9','#d6dfeb')+
 '<marker id="'+prefix+'arrow" markerWidth="10" markerHeight="10" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0L8 4L0 8Z" fill="'+ink+'"/></marker></defs>'+box(0,0,1440,900,'white','none',0)+label(720,65,title,53,800)+label(720,110,d.sub,26,550,'middle',muted);
 if(!isMap){
  body+=box(25,130,1390,53,'#ffda70')+icon('speaker',720-ten(d.alert,25)/2-36,139,33,'#ab5109')+label(738,166,d.alert,25,700);
  d.cards.forEach(([name,...rows],i)=>{
   const x=25+(i%3)*468,y=198+Math.floor(i/3)*343;
   body+=box(x,y,454,330,'#fff','#d9e6eb',15)+box(x+1,y+1,452,64,'#e5f5f4','none',14)+box(x+1,y+43,452,22,'#e5f5f4','none',0)+box(x+11,y+9,65,48,fill('a'),'none',12)+label(x+43,y+43,'0'+(i+1),29,750,'middle','white')+label(x+91,y+43,name,28,740,'start',ink,351);
   rows.forEach((line,j)=>{
    const n=line.indexOf(' '),g=line.slice(0,n),value=line.slice(n+1),yy=y+98+j*41.5;
    body+=icon(g,x+20,yy-21,25)+label(x+59,yy,value,20.5,430,'start','#172e4c',381);
   });
  });
  body+=label(720,892,d.foot,16.5,500,'middle',muted);
 }else{
  body+=box(25,130,1390,52,'#eaf3fc','#6782a1',10)+label(720,165,d.strip,24,650,'middle',ink,1355);
  const parts=[],edges=[];
  function lines(x,y,s,w,font=22){
   const a=s.split('/');return a.map((v,j)=>label(x,y+font*.34+(j-(a.length-1)/2)*(font+7),v,font,680,'middle',ink,w)).join('');
  }
  function step(x,y,w,s,t='mint',h=94){
   parts.push(box(x-w/2,y-h/2,w,h,fill(t),{mint:'#176e6b',gold:'#975609',wait:'#596d86'}[t],12,2)+lines(x,y,s,w-16));
  }
  function ask(x,y,s,w=166,h=132){
   parts.push('<path d="M'+x+' '+(y-h/2)+'l'+w/2+' '+h/2+' -'+w/2+' '+h/2+' -'+w/2+' -'+h/2+'Z" fill="'+fill('gold')+'" stroke="#995e0c" stroke-width="2"/>'+lines(x,y,s,w*.68,20));
  }
  function arrow(path,word,x,y){
   edges.push('<path d="M'+path+'" stroke="'+ink+'" stroke-width="2.6" fill="none" stroke-linejoin="round" marker-end="'+fill('arrow')+'"/>');
   if(word)parts.push(label(x,y,word,18.5,650));
  }
  buildRoute(key,step,ask,arrow);
  body+=edges.join('')+parts.join('')+'<path d="M25 730H1415" stroke="#92a8bd" stroke-dasharray="5 6"/>';
  d.notes.forEach(([g,name,a,b],i)=>{
   const x=25+i*468;
   body+=box(x,746,454,105,'#e9f4fc')+icon(g,x+16,761,39,'#123962')+label(x+69,780,name,22,720,'start')+label(x+69,809,a,18.5,500,'start',ink,374)+label(x+69,835,b,18.5,500,'start',ink,374);
  });
  body+=box(25,863,1390,31,'#edf1f6','none',8)+label(720,885,d.foot,17.5,550);
 }
 return body+'</svg>';
}

function buildRoute(key,S,Q,A){
 // Fixed grid with orthogonal connectors and explicit return paths.
 function finish(labels,types=['mint','gold','mint','gold']){
  const xs=[174,538,902,1266];
  labels.forEach((t,j)=>{S(xs[j],653,282,t,types[j],98);if(j)A((xs[j-1]+141)+' 653H'+(xs[j]-142))});
 }
 if(key==='bot'){
  S(118,292,186,'①  收到达人/合作咨询');
  S(352,292,196,'②  核对身份/项目和最新记录');
  Q(566,292,'私聊可/接管？');
  S(787,292,194,'③  明确交付/邀请达人报价');
  S(1026,292,206,'④  收集报价/币种和受众材料');
  Q(1250,292,'资料是否/齐全？');
  A('211 292H253');A('450 292H482');A('649 292H689','是',669,279);A('884 292H922');A('1129 292H1166');
  A('1333 292H1397V196H1026V244','否 · 只补问缺项',1194,220);
  S(566,467,296,'保留停止或人工状态/群聊仅处理授权问题','wait',104);
  A('566 358V414','否',590,394);
  Q(1250,467,'资格和条件/符合？',192);
  A('1250 358V400','是',1274,385);
  S(927,467,234,'待定，交人工复核/暂不承诺成交','gold');
  A('1154 467H1045','有疑点',1100,454);
  A('1250 533V566H174V603','通过',1291,559);
  finish(['⑤  整理报价与缺项/提交负责人','⑥  负责人决定/价格与合作条件','⑦  按批准方案沟通/核对双方接受的条款','⑧  双方确认后交接/合同、审核、发布与付款']);
 }else if(key==='comments'){
  S(136,292,218,'①  确认合作视频/区分剧情版与实测版');
  S(410,292,218,'②  Apify 采集/保留原文和视频标识');
  Q(672,292,'有效且/不重复？',178);
  S(936,292,230,'③  按六个维度标注/保留原话和译文');
  Q(1218,292,'涉及产品/讨论？',178);
  A('245 292H300');A('519 292H582');A('761 292H820','是',791,279);A('1051 292H1128');
  S(672,463,226,'排除重复及噪声/记录清洗数量','wait');
  A('672 358V415','否',695,391);
  S(938,463,218,'④  产品相关/每条只计一次');
  S(1218,463,236,'⑤  保留剧情或互动/不计入产品讨论','wait');
  A('1218 358V385H938V415','是',1091,373);
  A('1307 292H1380V463H1337','否',1344,278);
  A('938 510V555H174V603');A('1218 510V555H939','均纳入有效样本',1112,543);
  finish(['⑥  分视频计算占比/检查多标签重叠','⑦  结合评论核实/故障、顾虑与竞品差异','⑧  输出拍摄建议/调整植入与演示镜头','⑨  对照两版表现/复盘留存、安装与 CPI']);
 }else if(key==='contact'){
  S(133,292,210,'①  从 IG 主页出发/保留关联外链');
  Q(391,292,'身份与来源/可核实？',190);
  S(664,292,236,'②  读取当前平台/公开简介和商务按钮');
  Q(936,292,'唯一明确的/商务邮箱？',202);
  S(1241,292,294,'③  登记邮箱和来源/停止后续查询');
  A('238 292H295');A('486 292H545','是',515,279);A('782 292H834');A('1037 292H1093','是',1065,279);
  S(391,464,246,'资料冲突或读取失败/先复核，不发私信','wait');
  A('391 358V416','否',415,390);
  Q(936,464,'还有渠道/未核对？',184);
  A('936 358V397','未找到',980,386);
  S(664,464,196,'切换下一平台/继续核对来源');
  A('844 464H763','是',803,451);
  A('664 417V340');
  S(1241,464,258,'④  转入 IG DM/保留主页，邮箱留空');
  A('1028 464H1111','否',1070,451);
  A('1388 292H1406V555H174V603');A('1241 511V554');
  S(174,653,282,'⑤  合并同一达人/复核历史联系记录');
  Q(521,653,'可以继续/联系？',186,122);
  A('315 653H427');
  S(883,653,282,'⑥  仅用首选渠道/准备邮件或私信草稿');
  A('614 653H741','是',677,641);
  S(1260,653,288,'⑦  登记负责人/待办与实际发送分开','gold');
  A('1024 653H1115');
  S(152,464,206,'停止联系/保留拒绝记录','wait');
  A('521 714V719H16V464H48','否 · 停止',402,703);
 }else if(key==='ads'){
  S(125,291,196,'①  合作群来信/无法生成授权码');
  Q(378,291,'原帖和授权/范围明确？',192);
  S(660,291,246,'②  查看已有证据/只补卡住那一步的图');
  Q(940,291,'卡在哪个/环节？',184);
  A('223 291H281');A('474 291H536','是',505,278);A('783 291H847');
  S(170,468,278,'交商务核对原约定/未确认前不索码','wait');
  A('378 357V389H170V420','否',399,382);
  S(513,468,274,'③  补其他视频菜单/区分原帖和账号问题');
  S(860,468,280,'④  补原始提示与时间/先查已有授权记录');
  S(1230,468,310,'⑤  IG 补品牌邀请状态/TT 补可选期限列表');
  A('940 357V388H513V420','无入口',604,378);
  A('860 388V420','灰色或报错',791,378);
  A('1032 291H1230V420','品牌审批或期限',1230,278);
  A('513 515V558H174V590');A('860 515V558H514');A('1230 515V558H861');
  Q(174,653,'可按约定/获取码？',188,124);
  S(539,653,288,'⑥  通过私密渠道回传/核对账号、原帖和期限');
  A('268 653H394','是',333,641);
  Q(872,653,'核验通过？',178,122);
  A('683 653H782');
  S(1236,653,306,'⑦  交接投放并登记期限/撤销或到期立即停用','gold');
  A('961 653H1082','是',1020,641);
  S(1230,218,336,'待核实，暂缓使用','wait',48);
  A('80 653H13V218H1061','否 · 交人工',80,584);
  A('872 714V722H1422V218H1399','否 · 复核',1003,707);
 }
}
if(typeof module!=='undefined')module.exports={playbooks,drawSheet};
