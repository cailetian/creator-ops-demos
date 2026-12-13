# 海外达人运营 · 从第一条评论到广告授权

**[打开交互案例](https://cailetian.github.io/creator-ops-demos/)**　/　[Download ZIP](https://github.com/cailetian/creator-ops-demos/archive/refs/heads/main.zip)

一位巴西达人回复「一条 TikTok 视频，800」。项目需要 TikTok 和 Instagram 双平台发布，现在能答应吗？先保留报价原文，核对币种和套餐范围。切换到第二个情境后，达人补齐了总价，系统就只问还缺的 Instagram 受众截图。

![WhatsApp 合作报价场景与处理建议](preview.png)

### 我在实际工作中如何使用 Codex

我把达人合作中的判断写成 Skill 和项目规则，使用 Codex Computer Use 在已授权的 WhatsApp 桌面会话中核对历史、准备回复和跟进。项目记录分别追踪报价、材料和条款，价格承诺和特殊情况由负责人决定。执行常规回复后，要回读聊天界面核对发出的内容和发送状态。

这里用虚构达人 Lia 的四段业务情境复现这套工作方法。网页通过本地规则展示决定及依据，聊天情境使用预设状态，不读取真实 WhatsApp，也不会连接 Codex、自动登录或调用语言模型。报价、邮箱、授权标记及示例日期均为虚构，代码为独立演示实现。

### 按业务问题体验

| 案例 | 业务判断 | 交给下一步的内容 |
| --- | --- | --- |
| [01 评论与脚本](https://cailetian.github.io/creator-ops-demos/#comments) | 过滤重复与噪声后，观众还在问什么？ | 可实拍的产品问题与待核实的功能 |
| [02 商务联系方式](https://cailetian.github.io/creator-ops-demos/#contact) | 公开邮箱是否明确用于商务？ | 候选地址、来源与人工复核状态 |
| [03 WhatsApp 对话](https://cailetian.github.io/creator-ops-demos/#bot) | 什么时候补问、等待或交给人？ | 报价范围、受众材料、条款确认及回执 |
| [04 双平台广告授权](https://cailetian.github.io/creator-ops-demos/#ads) | 收到的码是否与本次合作匹配？ | 分平台的核验、到期及撤销状态 |

### 复现一次发送状态不明的情况

1. 在 WhatsApp 场景选择「双平台报价已明确」。对照会话，确认系统不会重复询价。
2. 点击「模拟回执不明」，再点击「模拟发送并核对」。同一条来信已记录发送意图，重复操作被拦截。
3. 选择「材料齐全，待审批」。即使报价和截图齐全，仍要等预算和双方条款确认。切到最后一项，查看符合交接条件的情形。

### 示例代码

- [评论采集](apify.cjs) 与 [分类](comments.js)　从 [12 条示例评论](comments.json) 中排除 2 条重复与 2 条噪声。单条可匹配多个主题，不把样本比例当作市场调查结果。
- [商务联系 Skill](SKILL.md) 与 [规则示例](contact.js)　只使用给定的公开简介，保留来源，不预测私人地址。演示仅覆盖公开邮箱核验环节。
- [对话决策与回执](followup.js)　根据项目、联系人和消息标识防重。页面只在内存里保留状态，刷新后清空。每个情境独立，重置演示后可重复体验。
- [授权检查](ad-codes.js)　检查预设的帖子与授权状态，不使用真实授权码。

### Quick start

Open [the interactive case](https://cailetian.github.io/creator-ops-demos/) or extract the ZIP and open index.html. The walkthrough models a Brazilian creator partnership, including quote scope, missing audience evidence, escalation, delivery verification and ad permissions. Synthetic data only. Run `node --test demo.test.js` with Node.js 20+ for offline tests. No login or dependencies are required.

### 按平台获取授权

- **Instagram**　请创作者为指定 Reel 分享合作广告码。若没有入口，先对照另一条 Reel，区分账号资格与单条内容问题。参见 [Meta 合作广告说明](https://www.facebook.com/business/instagram/collaborate-with-creators)。
- **TikTok**　请创作者在指定视频的广告设置中确认授权期限，生成并私下分享 Spark Ads 视频码。参见 [TikTok 视频授权说明](https://ads.tiktok.com/resources/help/article/how-to-create-spark-ads-for-smart-campaigns-on-tiktok-ads-manager?lang=en)。
- **核验与交接**　回传后核对达人、原帖、权限范围及有效期。合作期限来自双方约定，示例日期只用于测试。未核验、已过期或已撤销的记录不进入交接。演示不访问真实广告账户，不获取、保存或展示真实码。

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
