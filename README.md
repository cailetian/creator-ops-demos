# 海外达人运营工具箱

**[打开视频分析后台](https://cailetian.github.io/creator-ops-demos/video.html)**　/　[交叉对比](https://cailetian.github.io/creator-ops-demos/video.html#compare)　/　[项目总览](https://cailetian.github.io/creator-ops-demos/video.html#dashboard)　/　[评分和博主反馈代码](video.js)　/　[后台接口](video-server.cjs)　/　[页面源码](video.html)　/　[测试](video.test.cjs)

## 视频分析后台

同一位博主的两条视频，Instagram 播放量为 18.42 万，TikTok 只有 9.63 万。前者的产品露出留存却低了 31 个百分点。我会先看比较对象，再决定该改哪个镜头。

[![达人视频分析处理流程图](video-flow.svg)](https://cailetian.github.io/creator-ops-demos/video.html)

[![达人视频分析知识库总览](video-overview.svg)](https://cailetian.github.io/creator-ops-demos/video.html)

### 怎样判断一条视频的好坏

在同一平台内按片长分为不超过 15 秒、15 至 30 秒、30 至 60 秒和超过 60 秒四组，边界值归前一组。植入点留存还要按首次露出在片长的前三分之一、中间或后三分之一再分组。每项排除自身后至少需要 10 条有效参照。

百分位 =（比本条低的数量 ＋ 持平数量 × 0.5）÷ 参照数 × 100。V001 的 3 秒留存为 81%，29 条参照中有 21 条更低、1 条持平，所以是 P74.14。百分位代表相对位置。

| V001 的指标 | 原值 | 同组百分位 | 权重 | 贡献 |
| --- | ---: | ---: | ---: | ---: |
| 3 秒留存 | 81% | 74.14 | 25% | 18.53 |
| 植入点留存 | 21% | 0 | 40% | 0 |
| 观看占比 | 9.5 ÷ 30 ≈ 31.7% | 17.24 | 20% | 3.45 |
| 完播率 | 12% | 29.63 | 15% | 4.44 |

按未舍入值相加约为 26.43，最终取整为 **26 分，待优化**。植入点的 P0 表示 14 条参照的留存都高于它，仍有 21% 的观众看到这里。开场和植入必须可评，另两项至少有一项可评。缺一项时按其余权重之和折算。

| 分档 | 判断条件 | 运营动作 |
| --- | --- | --- |
| 待评估 | 缺少必要指标或有效参照不足 | 补数据或积累样本，暂不要求改片 |
| 待优化 | 总分低于 40 或植入留存低于 P25 | 露出低于 P25 时优先回看铺垫，否则看最低百分位 |
| 优秀 | 总分至少 70 且植入留存至少 P50 | 保留结构，换一个场景复测 |
| 稳定 | 其余可评分视频 | 一次只改一个薄弱环节 |

### 怎么交叉对比

[切换四种对比，查看原始样本和单条诊断](https://cailetian.github.io/creator-ops-demos/video.html#compare)。以下使用 120 条模拟记录，筛选展示不改变单条评分。

| 换哪个因素 | 保持哪些条件一致 | 用 V001 复盘 |
| --- | --- | --- |
| 卖点 | 同频道、片长段和露出区间 | 比较离线播放、锁屏收听和歌单整理，验证哪个需求更容易讲清楚 |
| 频道 | 同卖点、片长段和露出区间 | IG 的植入留存均值 44.8%，TT 为 36.8%，各 5 条 |
| 同一博主的不同频道 | 同博主、同日、同卖点，双端各一条 | C01 的 IG 为 21%，TT 为 52%。先核对是否同一剪辑及同一统计周期 |
| 同一频道的不同博主 | 同频道、同卖点、同片长段及露出区间 | C01 为 43.3%（3 条），C02 为 47%（2 条）。C01 的 3 秒留存高出 9.7 个百分点，露出时反而落后，先看中间的铺垫 |

全库 IG 平均植入留存约 42.7%，TT 约 38.9%。固定卖点和时长等条件后 IG 仍然领先，具体到这组博主候选却反过来。优先核对受众、版本、流量来源、采集时间和缺失项，避免把个例直接推广到整个频道。

### 如何给博主改稿

V001 的开头留住了观众，但平均观看 9.5 秒，产品到第 12 秒才出现。21% ÷ 81% ≈ 25.9%，表示看到第 3 秒的观众中约四分之一到达了露出时点。具体流失原因仍要回看留存曲线和原片。

> 开场和结尾先保留。能把断网后仍能播放音乐的镜头从第 12 秒移到第 8 秒吗？把演示和铺垫交换位置，片长不变。

两版都看第 12 秒留存和完播率，同时记录各自露出时的触达。开场偏弱先展示冲突，中段观看浅就减少重复口播，完播偏低则前移使用结果。网页提供六个案例及每条视频的中葡双语建议下载。

**复投另看转化。** CPM 使用同批有费用且播放大于零的视频汇总。评分权重属于演示假设，未经转化校准。没有点击、归因安装或订单时，不直接下复投结论。

[![视频后台交叉对比](video-cross.png)](https://cailetian.github.io/creator-ops-demos/video.html#compare)
[![视频分析后台项目总览](video.png)](https://cailetian.github.io/creator-ops-demos/video.html#dashboard)

### 在本地运行视频后台

GitHub Pages 在浏览器内计算。下列本地版使用同一套评分代码，并提供可运行的 Node.js 24 和 SQLite 接口。仅监听本机，使用单一演示身份及内存数据库，重启即重置。不要用于真实业务数据或公网部署。

```sh
node --test video.test.cjs
node video-server.cjs
```

浏览器打开 `http://127.0.0.1:4173/video.html`，看到「本地 API · 模拟库」即为接口数据。可在另一个终端用下面的模拟记录测试导入。

```sh
node -e "const row={...require('./video.js').sample()[0],ref:'NEW01'}; fetch('http://127.0.0.1:4173/api/videos',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({rows:[row]})}).then(r=>r.json()).then(console.log)"
```

- `GET /api/videos` 返回视频、评分、参照数和汇总。页面刷新后可见新增记录。
- `POST /api/videos` 每批 1 到 100 条。校验失败或同平台编号重复时整批回滚。
- `PATCH /api/videos` 传入完整 `row` 和当前 `revision`。按平台和编号定位，版本过期返回 409，防止覆盖新修改。

## 达人合作的四个环节

**[打开 WhatsApp 流程图](https://cailetian.github.io/creator-ops-demos/#bot)**　/　**[体验 44 个业务情境](https://cailetian.github.io/creator-ops-demos/)**　/　[直接查看邮箱查找流程](https://cailetian.github.io/creator-ops-demos/#contact)　/　[下载离线版](https://github.com/cailetian/creator-ops-demos/archive/refs/heads/main.zip)

一款工具 App 准备在巴西投放。假设达人 Lia 适合拍摄，但简介没写邮箱。要继续找还是直接私信？她只报了 TikTok 的单价，能按双平台套餐提交吗？视频已经上线，什么时候可以交给投放同事？

我把日常运营里的判断拆成四步。这里用虚构人物和模拟数据展示每一步查什么、怎样处理例外，以及最后交付什么。

| 业务问题 | 我的处理方式 | 交付结果 |
| --- | --- | --- |
| [01 观众想看什么](https://cailetian.github.io/creator-ops-demos/#comments) | Apify 采集评论，去重、过滤噪声，对比功能、剧情、竞品、下载、信任与达人互动 | 拍摄建议、产品核查清单与验证指标 |
| [02 去哪里联系](https://cailetian.github.io/creator-ops-demos/#contact) | Instagram → TikTok → YouTube → 主页 Linktree，逐站核对公开商务邮箱 | 邮件名单或 IG DM 待办，附来源 |
| [03 报价能否提交](https://cailetian.github.io/creator-ops-demos/#bot) | WhatsApp 只接管私聊议价，核对报价与材料，重要变化才通知 | 套餐报价、受众材料、条款状态、下一步 |
| [04 广告能否交接](https://cailetian.github.io/creator-ops-demos/#ads) | 接管合作群 Ad Code 问题，按截图逐步排查，不在群内议价 | 可交接素材、待核验项和到期记录 |

每个演示先展示 **处理流程图**，下方是 **知识库总览**。点图放大，也可以直接从图下的情境按钮进入案例，查看处理步骤、输出范例和代码。

[查看十张图的绘制代码](atlas.js) · 可直接查看[评论复盘样例](comment-report.md)、[WhatsApp 决策流程图](bot-flow.svg)和[双平台授权排查与葡语话术](ad-guide.md)。

在每个演示下方展开 **查看实现**，可读到该页面实际使用的 JavaScript 函数。也可在项目目录运行 `node examples.cjs`，查看[四个场景的可执行示例](examples.cjs)。

## 01 · 评论区里，观众在聊剧情还是产品？

[交互演示](https://cailetian.github.io/creator-ops-demos/#comments)　/　[知识库总览](comments-overview.svg)　/　[处理流程图](comments-flow.svg)

![Apify评论分析 · 处理流程图](comments-flow.svg)

![Apify评论分析 · 知识库总览](comments-overview.svg)

[打开交互分析与建议简报](https://cailetian.github.io/creator-ops-demos/#comments) · 选择剧情版或实测版，点击任一维度查看葡语原话与中文译文。可下载当前样本的建议、证据和复盘指标。

[查看完整输出范例](comment-report.md) · 样本核对、六维占比、20 条葡语原文与译文、行动建议和下一轮拍摄 Brief。

**模拟结果**　同一位达人拍两条视频。剧情版 10 条有效评论中有 6 条聊情节，仅 1 条同时聊产品。实测版有 5 条提到功能，其中有人反馈打开后卡死。先让产品同事核实异常，再测试植入时点。

| 维度 | 剧情版 A | 实测版 B | 下一步建议 | 验证指标 |
| --- | --- | --- | --- | --- |
| 功能体验 | 1/10 | 5/10 | 先复现卡死问题，再录屏对照联网和断网时的操作 | 故障反馈占比、演示段留存 |
| 剧情与植入 | 6/10 | 1/10 | 保留地铁断网的冲突，把功能操作放到角色遇到问题的时刻 | 植入段留存、产品讨论占比 |
| 竞品与替代 | 1/10 | 2/10 | 针对「和应用 B 有什么不同」，同设备、同网络实测离线步骤 | 比较类疑问占比、落地页点击率 |
| 下载与使用 | 1/10 | 3/10 | 区分找入口、计划下载、自述使用，置顶官方入口 | 点击率、归因安装量、CPI |
| 付费与信任 | 0/10 | 3/10 | 核实免费边界和权限用途，展示实际价格和官方来源 | 疑虑占比、落地页流失率 |
| 达人互动 | 2/10 | 1/10 | 区分粉丝夸赞与产品兴趣，试用具体场景提问收尾 | 产品讨论占比、下载咨询占比 |

**统计口径**　Apify 读取公开评论，按视频和评论 ID 去重。没有 ID 时，在同一视频内按规范化文本去重。24 条模拟记录去掉 2 条重复和 2 条噪声，保留 20 条。每条可有多个标签，分母为本组有效评论。功能、竞品、下载、付费与信任的并集计为产品相关，合计 11/20，剧情版 3/10，实测版 8/10。

**下轮试拍**　保持达人、剧情、结尾和投放条件一致，只改变产品演示出现的时点。先比较植入段留存与产品讨论占比，再结合实际归因安装和 CPI 决定是否继续。两条样本无法证明因果关系。规则匹配仅供初筛，反讽、对比对象和用户真实意图需要复核。

![剧情与植入的评论证据和试拍建议](comment-detail.png)

**代码**　[采集与分视频汇总](apify.cjs) → [多标签分类、意向与建议生成](comments.js) → [模拟数据](comments.json)

```js
const { analyzeComments } = require('./comments')
const rows = require('./comments.json').filter(x => x.videoId === 'A')
const a = analyzeComments(rows)
console.log(a.productRate, a.suggestions[0].topic) // 0.3  剧情与植入
```

## 02 · 找不到邮箱也保留优质达人

[交互演示](https://cailetian.github.io/creator-ops-demos/#contact)　/　[知识库总览](contact-overview.svg)　/　[处理流程图](contact-flow.svg)

![达人商务邮箱查找 · 处理流程图](contact-flow.svg)

![达人商务邮箱查找 · 知识库总览](contact-overview.svg)

从确认过的 Instagram 主页出发，用 Apify 收集公开简介和外链，用 Skill 核对账号归属、地址用途和来源。找到唯一明确的商务邮箱就停止查找，避免同一位达人被多个渠道重复邀约。

1. **Instagram**　看简介和公开商务字段，先留存主页关联的 Linktree 链接。
2. **TikTok**　核对同一达人的关联账号，查看简介里的 Business、Parcerias 等合作信息。
3. **YouTube**　检查频道简介及明确公开的商务合作说明。
4. **Linktree**　回到主页挂出的链接，核对合作按钮及 mailto 地址。

**四处都没有公开商务邮箱时**，邮箱列留空，联系渠道写 IG DM，保留 Instagram 主页，进入私信跟进名单。抓取失败、同名账号或多个候选邮箱交人工复核。明确拒绝合作的达人停止跟进。

![公开渠道未找到邮箱时的 IG DM 分流案例](contact-preview.png)

| 场景 | 商务邮箱 | 首选渠道 | 下一步 |
| --- | --- | --- | --- |
| Linktree 有明确合作按钮 | studio@example.org | Email | 记录来源，核实后发邮件 |
| 四处均无邮箱 | 留空 | IG DM | 在 IG 主页核对历史，准备首次私信 |
| TikTok 读取失败 | 留空 | 待复核 | 补查 TikTok，避免误判为无邮箱 |

**代码**　[联系方式 Skill](SKILL.md) → [routeDataset、resolveContact 与邮箱筛选](contact.js) · 使用已规范化的公开资料演示。

```js
const { routeDataset } = require('./contact')
const profiles = ['Instagram','TikTok','YouTube','Linktree'].map((platform, i) =>
  i ? {platform, absent:true} : {platform, sameCreator:true, publicProfile:true,
    source:'https://example.org/lia', bio:'Vídeos sobre apps'})
console.log(routeDataset(profiles).channel) // IG DM
profiles[1] = {platform:'TikTok', error:true}
console.log(routeDataset(profiles).channel) // 待复核
```

## 03 · WhatsApp 私聊怎样议价，哪些进展会上报？

[交互演示](https://cailetian.github.io/creator-ops-demos/#bot)　/　[知识库总览](bot-overview.svg)　/　[处理流程图](bot-flow.svg)

![WhatsApp博主合作 · 处理流程图](whatsapp-flow.png)

[查看高清原图](whatsapp-flow.png) · [试跑群聊询价、补材料、提交审批与双方确认](https://cailetian.github.io/creator-ops-demos/#bot)

![WhatsApp博主合作 · 知识库总览](bot-overview.svg)

我用 Codex Computer Use 操作已授权的 WhatsApp 桌面界面。Skill 先核对达人、项目、最新对话和人工处理记录。**议价只接管私聊。** 群里有人问价格，不收集报价、不自动还价。已有同事接手或达人明确拒绝时，停止自动跟进。

[体验私聊与汇报](https://cailetian.github.io/creator-ops-demos/#bot) · 点击「换成群聊询价」查看处理差异，或点击「查看完整汇总」对照新旧合作。

| Lia 的回复 | 下一步 | 汇报结论 |
| --- | --- | --- |
| 一条 TikTok 视频 800 | 只问币种及同一视频双平台发布的套餐总价 | 币种未知，单平台报价，未成交 |
| 两个平台合计 BRL 1,200，已发 TikTok 截图 | 补问 Instagram 受众地区和统计周期 | 报价齐全，材料待补 |
| 明早补发截图 | 保留承诺时间，届时先查最新消息 | 正常等待，不重复提醒 |
| 两个平台材料齐全 | 整理交付范围、周期、使用权和未决条款 | 交负责人决定是否还价及具体金额 |
| 预算已批准，双方接受条款 | 交接脚本、排期和授权范围 | 转制作执行 |



切换情境后，演示下方的进度图会标出当前步骤。模拟回执不明时，可看到为什么需要暂停重发。

**主动通知**只报重要新回复、交接、异常和需要拍板的事项。普通等待、没有变化和重复阻碍不反复通知。**按需汇总**按最近处理时间倒序排列，分开列出新项目报价和旧项目执行。逐人附已核实的 TikTok、Instagram 主页和 WhatsApp 联系方式，缺失项标为待提供。以下示例均为虚构数据。

> **15:40 · Lia · 新合作 · 待决策**  
> BRL 1,200，覆盖同一视频双平台发布。两平台受众材料已核对，双方尚未确认条款。请负责人决定是否还价。本轮未发送。  
> **11:10 · Lia · 旧合作 · 正常等待**  
> 已交接执行同事，保留原约定。旧报价不带入新合作。

保存草稿后，核对收件人、实际发出的原文和发送状态。汇报区分仅草稿、已核验发送、回执未明、未检查范围。回执不明时先查记录，再次点击模拟发送会拦截重复操作。

![虚构的私聊报价和本轮汇报](preview.png)

**代码**　[私聊判断、发送核验、汇报排序](followup.js) · 公开版展示结构化记录的处理方式，实际桌面会话没有接入仓库。

```js
const {decide, quoteReport, reportRows} = require('./followup')
const q = {project:'demo', identity:'lia', currency:'BRL', fullScope:true}
console.log(decide(q).zh) // 只补问 Instagram 材料
console.log(decide({...q, group:true}).reply) // 空，不在群内议价
console.log(reportRows([quoteReport(q, 'unverified')])[0].event) // 异常
```

## 04 · 达人在合作群说「生成不了 Ad Code」，我怎么接手？

[交互演示](https://cailetian.github.io/creator-ops-demos/#ads)　/　[知识库总览](ads-overview.svg)　/　[处理流程图](ads-flow.svg)

![广告授权码排查 · 处理流程图](ads-flow.svg)

![广告授权码排查 · 知识库总览](ads-overview.svg)

**广告授权码流程接管已授权合作群中的技术沟通。** 先匹配达人、群、平台和原帖，确认已约定付费推广范围。群里同时问「码生成不了，能加钱吗」，只追问授权问题，费用另交商务负责人私下处理。

[从「生成不了」开始逐步排查](https://cailetian.github.io/creator-ops-demos/#ads) · 切换 Instagram 和 TikTok，按达人后续回复选择分支。

[逐项对照处理表](ad-guide.md) · 两个平台各列出 20 个情境，说明要达人补什么、团队接下来做什么、该不该继续追问，并提供可用的葡语草稿。

先看聊天里的截图或录屏，分清对方自述和已核实内容。证据不足时只问当前一步，例如「方便发一下这条视频卡住那一步的截图吗？请遮住无关信息和授权码。」等回复时保留进度，不连续催问。

| 达人反馈 | 下一步只核实什么 | 根据证据如何处理 |
| --- | --- | --- |
| IG 没有入口 | 同账号另一条 Reel 是否有入口 | 只有本帖异常就查内容提示。多条都缺入口，先核对是否为公开专业账号，再查合作广告资格 |
| 账号全绿 | 专业面板中的专项资格提示 | 普通账号状态无法单独证明合作广告资格 |
| 按钮灰色 | 按钮旁的限制原文 | 区分账号、内容或前置条件，避免要求删帖重发 |
| 点击生成时报错 | 错误原文、出现时间及已有授权记录 | 需要时再看短录屏，核对应用版本及重开结果，避免重复生成 |
| 对方说品牌必须批准 | 对应 Reel、准确品牌账号与实际待批提示 | 已确认待审批才交品牌后台核查。没有请求记录时不预判原因 |
| TikTok 不能选约定期限 | 原视频的授权设置、可选期限和现有记录 | 与约定不符先暂停，差异交负责人确认，不擅改期限 |
| 已收到码 | 原帖、账号、平台、范围和有效期 | 核验后才交投放，错帖退回核实，到期或撤销立即停用 |

**什么时候交给投放？** 已证实需要品牌后台操作、出现明确限制，或按现有证据排查仍无解。交接时附达人账号、帖子链接、提示原文和时间、账号及资格证据、其他视频对照、已试动作和结果、未知项，以及需要同事执行的具体操作。技术协助与可投放确认分开记录。

![合作群中按反馈逐步排查广告授权码](ad-preview.png)

[Meta 合作广告说明](https://www.facebook.com/business/instagram/collaborate-with-creators) · [TikTok 视频授权说明](https://ads.tiktok.com/resources/help/article/how-to-create-spark-ads-for-smart-campaigns-on-tiktok-ads-manager?lang=en)

**代码**　[合作群接管、排查分支与授权核验](ad-codes.js) · 模拟码只用于验证判断过程。

```js
const {groupRoute, adCases, assessAdCode} = require('./ad-codes')
console.log(groupRoute({topic:'mixed', authorized:true, matched:true})) // technical_only
console.log(adCases('instagram')[0][4]) // 首次索取当前步骤的截图
console.log(assessAdCode({platform:'tiktok', post:'POST-A', scope:true,
  message:'[DEMO-TT-A]', matched:true, today:'2030-01-01', until:'2030-02-01'
}).state) // pending，尚需核验
```

## 演示与源代码

网页使用本地规则和虚构资料，展示和实际工作相同的业务判断。不会连接真实 WhatsApp、广告账户或大模型，不发送邮件或私信。演示的资料读取使用预设的 Apify 输出样例，未发布内部脚本和真实记录。未确认关联的账号不能仅凭同名合并。

[评论采集](apify.cjs) · [评论分类](comments.js) · [查找邮箱 Skill](SKILL.md) · [多平台分流](contact.js) · [对话决策](followup.js) · [广告授权](ad-codes.js)

### Quick start

Open [the interactive case](https://cailetian.github.io/creator-ops-demos/) or extract the ZIP and open index.html. The walkthrough models a Brazilian creator partnership, including quote scope, missing audience evidence, escalation, delivery verification and ad permissions. Synthetic data only. Run `node --test demo.test.js` with Node.js 20+ for offline tests. No login or dependencies are required.

## 可选的 Apify 命令行适配器

下面的操作独立于网页，需要 Node.js 20+ 和用户自行设置的环境变量 `APIFY_TOKEN`。在已获授权的个人环境运行，勿把令牌、真实输入文件或数据集提交到仓库。只需测试逻辑时直接运行下方的离线测试。

```sh
node --test demo.test.js
```

读取已有数据集时，将 DATASET_ID 替换为自己的数据集标识。默认最多分析前 100 条。输出整体与逐视频分类、建议和验证指标，不打印原始评论和视频标识。以 videoId、postId、awemeId 或 videoUrl 区分视频，缺失标识的记录只参与整体分析。

```sh
node apify.cjs --dataset DATASET_ID
```

若需要启动采集，先根据选用的评论 Actor 在仓库外准备 JSON 输入，核对采集范围、权限与费用。以下命令**会启动外部任务，可能产生费用**。分析条数上限不限制 Actor 的采集费用。超时后请先检查原任务状态，避免重复启动。

```sh
node apify.cjs --run-actor ACTOR_ID ../actor-input.json
```

Actor 的输出应为每条评论一行的 JSON 数据集，文本字段支持 text、commentText、comment、content 或 message。不同 Actor 可能需要适配。测试用模拟响应覆盖启动、轮询与读取流程，未使用真实凭据做在线验证。
