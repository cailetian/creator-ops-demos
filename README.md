# 海外达人运营 · 从评论选题到广告授权

**[体验 28 个业务情境](https://cailetian.github.io/creator-ops-demos/)**　/　[直接查看邮箱查找流程](https://cailetian.github.io/creator-ops-demos/#contact)　/　[下载离线版](https://github.com/cailetian/creator-ops-demos/archive/refs/heads/main.zip)

一款工具 App 准备在巴西投放。假设达人 Lia 适合拍摄，但简介没写邮箱。要继续找还是直接私信？她只报了 TikTok 的单价，能按双平台套餐提交吗？视频已经上线，什么时候可以交给投放同事？

我把日常运营里的判断拆成四步。这里用虚构人物和模拟数据展示每一步查什么、怎样处理例外，以及最后交付什么。

| 业务问题 | 我的处理方式 | 交付结果 |
| --- | --- | --- |
| [01 观众想看什么](https://cailetian.github.io/creator-ops-demos/#comments) | Apify 采集评论，去重、过滤噪声，归纳收费、兼容性与安装问题 | 脚本要点、待核实的产品问题 |
| [02 去哪里联系](https://cailetian.github.io/creator-ops-demos/#contact) | Instagram → TikTok → YouTube → 主页 Linktree，逐站核对公开商务邮箱 | 邮件名单或 IG DM 待办，附来源 |
| [03 报价能否提交](https://cailetian.github.io/creator-ops-demos/#bot) | 通过 Codex Computer Use 和 Skill 核对 WhatsApp 上下文，只追问缺失信息 | 套餐报价、受众材料、条款状态、下一步 |
| [04 广告能否交接](https://cailetian.github.io/creator-ops-demos/#ads) | 分平台确认使用权、视频与期限，排查授权异常 | 可交接素材、待核验项和到期记录 |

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

## 03 · WhatsApp 报价需要补问什么

实际工作中，我使用 Codex Computer Use 操作已授权的 WhatsApp 桌面界面。Skill 用当前项目规则核对联系人、最近消息与人工处理记录。分别记录报价是否完整、材料是否齐全以及条款是否已被双方接受。

![虚构达人的 WhatsApp 报价与处理建议](preview.png)

- **Lia 只说一条 TikTok 视频收 800。** 保留原报价，补问币种以及 TikTok 和 Reels 的套餐总价。
- **她补充双平台报价并发来 TikTok 截图。** 只补问带统计周期的 Instagram 受众地区截图，不重复询价。
- **材料收齐。** 交负责人确认预算和条款。双方明确接受后才交接制作。已被同事接管或明确拒绝的对话不再自动跟进。
- **发送后回执不明。** 先核对聊天对象、发送文本和状态。点击「模拟回执不明」再点「模拟发送并核对」，可以看到同一消息如何被拦截。

## 04 · 视频上线后按平台核对授权

先确认双方约定包含付费推广，再向达人索取指定帖子的授权码。达人提供代码后核对账号、原帖、使用范围和有效期。未核验的内容暂缓交接，到期或撤销时通知投放同事停止使用。

- **Instagram**　若找不到合作广告入口，先对比另一条 Reel，区分单条内容和账号资格问题。[Meta 合作广告说明](https://www.facebook.com/business/instagram/collaborate-with-creators)
- **TikTok**　请达人在对应视频的广告设置里确认期限，再通过约定渠道回传 Spark Ads 视频码。[TikTok 视频授权说明](https://ads.tiktok.com/resources/help/article/how-to-create-spark-ads-for-smart-campaigns-on-tiktok-ads-manager?lang=en)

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
