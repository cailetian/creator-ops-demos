# 海外达人运营 · 从评论选题到广告授权

**[体验 41 个业务情境](https://cailetian.github.io/creator-ops-demos/)**　/　[直接查看邮箱查找流程](https://cailetian.github.io/creator-ops-demos/#contact)　/　[下载离线版](https://github.com/cailetian/creator-ops-demos/archive/refs/heads/main.zip)

一款工具 App 准备在巴西投放。假设达人 Lia 适合拍摄，但简介没写邮箱。要继续找还是直接私信？她只报了 TikTok 的单价，能按双平台套餐提交吗？视频已经上线，什么时候可以交给投放同事？

我把日常运营里的判断拆成四步。这里用虚构人物和模拟数据展示每一步查什么、怎样处理例外，以及最后交付什么。

| 业务问题 | 我的处理方式 | 交付结果 |
| --- | --- | --- |
| [01 观众想看什么](https://cailetian.github.io/creator-ops-demos/#comments) | Apify 采集评论，去重、过滤噪声，归纳收费、兼容性与安装问题 | 脚本要点、待核实的产品问题 |
| [02 去哪里联系](https://cailetian.github.io/creator-ops-demos/#contact) | Instagram → TikTok → YouTube → 主页 Linktree，逐站核对公开商务邮箱 | 邮件名单或 IG DM 待办，附来源 |
| [03 报价能否提交](https://cailetian.github.io/creator-ops-demos/#bot) | WhatsApp 只接管私聊议价，核对报价与材料，重要变化才通知 | 套餐报价、受众材料、条款状态、下一步 |
| [04 广告能否交接](https://cailetian.github.io/creator-ops-demos/#ads) | 接管合作群 Ad Code 问题，按截图逐步排查，不在群内议价 | 可交接素材、待核验项和到期记录 |

## 01 · 从观众的问题写出拍摄要求

按视频用 Apify 读取评论，优先按评论 ID 去重，在没有 ID 时才比对规范化文本。剔除纯链接和无文字记录，允许一条评论同时提到几个问题。演示中的 12 条评论去掉 2 条重复和 2 条噪声，剩余 8 条。样本只用于演示。

| 观众问什么 | 拍摄前需要确认 | 交给达人的拍摄要求 |
| --- | --- | --- |
| 完整版收费吗 | 免费范围与当地价格 | 录屏展示免费功能和付费入口 |
| 安卓离线能用吗 | 设备、系统版本和网络要求 | 对照断网前后的操作画面 |
| 安装后闪退怎么办 | 下载渠道与复现条件 | 展示正确安装步骤，异常交产品团队排查 |

发布后结合平均观看时长、跳出率和 CPI 比较脚本表现，再决定下一轮保留什么内容。

## 02 · 找不到邮箱也保留优质达人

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

## 03 · WhatsApp 私聊怎样议价，哪些进展会上报？

我用 Codex Computer Use 操作已授权的 WhatsApp 桌面界面。Skill 先核对达人、项目、最新对话和人工处理记录。**议价只接管私聊。** 群里有人问价格，不收集报价、不自动还价。已有同事接手或达人明确拒绝时，停止自动跟进。

[体验私聊与汇报](https://cailetian.github.io/creator-ops-demos/#bot) · 点击「换成群聊询价」查看处理差异，或点击「查看完整汇总」对照新旧合作。

| Lia 的回复 | 下一步 | 汇报结论 |
| --- | --- | --- |
| 一条 TikTok 视频 800 | 只问币种及同一视频双平台发布的套餐总价 | 币种未知，单平台报价，未成交 |
| 两个平台合计 BRL 1,200，已发 TikTok 截图 | 补问 Instagram 受众地区和统计周期 | 报价齐全，材料待补 |
| 明早补发截图 | 保留承诺时间，届时先查最新消息 | 正常等待，不重复提醒 |
| 两个平台材料齐全 | 整理交付范围、周期、使用权和未决条款 | 交负责人决定是否还价及具体金额 |
| 预算已批准，双方接受条款 | 交接脚本、排期和授权范围 | 转制作执行 |

**主动通知**只报重要新回复、交接、异常和需要拍板的事项。普通等待、没有变化和重复阻碍不反复通知。**按需汇总**按最近处理时间倒序排列，分开列出新项目报价和旧项目执行。逐人附已核实的 TikTok、Instagram 主页和 WhatsApp 联系方式，缺失项标为待提供。以下示例均为虚构数据。

> **15:40 · Lia · 新合作 · 待决策**  
> BRL 1,200，覆盖同一视频双平台发布。两平台受众材料已核对，双方尚未确认条款。请负责人决定是否还价。本轮未发送。  
> **11:10 · Lia · 旧合作 · 正常等待**  
> 已交接执行同事，保留原约定。旧报价不带入新合作。

保存草稿后，核对收件人、实际发出的原文和发送状态。汇报区分仅草稿、已核验发送、回执未明、未检查范围。回执不明时先查记录，再次点击模拟发送会拦截重复操作。

![虚构的私聊报价和本轮汇报](preview.png)

## 04 · 达人在合作群说「生成不了 Ad Code」，我怎么接手？

**广告授权码流程接管已授权合作群中的技术沟通。** 先匹配达人、群、平台和原帖，确认已约定付费推广范围。群里同时问「码生成不了，能加钱吗」，只追问授权问题，费用另交商务负责人私下处理。

[从「生成不了」开始逐步排查](https://cailetian.github.io/creator-ops-demos/#ads) · 切换 Instagram 和 TikTok，按达人后续回复选择分支。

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

读取已有数据集时，将 DATASET_ID 替换为自己的数据集标识。默认最多分析前 100 条，只打印汇总。

```sh
node apify.cjs --dataset DATASET_ID
```

若需要启动采集，先根据选用的评论 Actor 在仓库外准备 JSON 输入，核对采集范围、权限与费用。以下命令**会启动外部任务，可能产生费用**。分析条数上限不限制 Actor 的采集费用。超时后请先检查原任务状态，避免重复启动。

```sh
node apify.cjs --run-actor ACTOR_ID ../actor-input.json
```

Actor 的输出应为每条评论一行的 JSON 数据集，文本字段支持 text、commentText、comment、content 或 message。不同 Actor 可能需要适配。测试用模拟响应覆盖启动、轮询与读取流程，未使用真实凭据做在线验证。
