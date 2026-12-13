# Creator Ops Demos · 海外达人运营工具箱

Four small, runnable examples for creator operations. Analyze multilingual comments, identify a creator’s explicitly listed business email, simulate WhatsApp replies, and track creator ad permissions. The examples use synthetic data, explicit rules and a local outbox.

[下载完整演示 / Download ZIP](https://github.com/cailetian/creator-ops-demos/archive/refs/heads/main.zip)　·　[评论分析](comments.js)　·　[商务联系 Skill](SKILL.md)　·　[自动回复](followup.js)　·　[双平台广告授权](ad-codes.js)

**Quick start** — Download the repository, extract it and open [index.html](index.html) in a browser. No install, login or API key is needed for the interactive demo. Run `node --test demo.test.js` with Node.js 20+ to check the logic. The optional Apify command-line adapter is separate from the offline page.

![Interactive demo of an audience comment analysis using fictional data](preview.png)

## 三分钟体验

下载并解压，保留文件在同一目录，用浏览器打开 [index.html](index.html)。模拟数据来自虚构场景，不代表真实投放结果。以下是为作品展示重新实现的独立示例，未包含企业代码、生产配置、真实聊天或达人名单。

| 模块 | 试一试 | 应当看到 |
| --- | --- | --- |
| [Apify 评论](comments.js) | 复制一条带 ID 的评论再分析 | 重复数增加，有效评论数量不变 |
| [公开商务邮箱 Skill](SKILL.md) | 取消勾选公开状态 | 跳过查询，不输出邮箱 |
| [WhatsApp 自动回复](followup.js) | 依次模拟合作意向、报价、STOP，再发合作意向 | 自动回复、人工审核、停止跟进、保持停止 |
| [双平台广告授权](ad-codes.js) | 切换平台和回传进度 | 查看不同索码话术、异常排查及人工核验条件 |

### 01　从公开视频评论提取产品反馈

[采集适配器](apify.cjs) 支持读取指定 Dataset 或用外部提供的参数启动 Actor。网页直接使用 [12 条虚构样本](comments.json)。同一批数据先按评论 ID 去重，没有 ID 时比较规范化文本，再按中、英、葡语关键词分组。示例中过滤了 2 条噪声、2 条重复，剩余 8 条。3 条涉及价格，3 条涉及兼容性，可以优先考虑在脚本里讲清楚收费方式和适配设备。

一条评论可命中多个主题。相同短句可能来自不同的人，缺少 ID 时存在误合并的可能。关键词结果适合人工复核，不用于推断真实用户画像。

### 02　核验公开商务联系方式

[Skill](SKILL.md) 描述操作范围、核验步骤和输出格式。[本地示例](contact.js) 接收公开主页地址、公开状态和简介文字，仅提取明确标记为商务合作的邮箱。遇到多个候选、用途不明或来源未确认时，留给人工判断。页面使用固定的虚构来源。此示例不访问外部主页或查询私人资料。

### 03　模拟 WhatsApp 自动回复

[机器人](followup.js) 按会话 ID 维护状态，按消息 ID 防重。合作兴趣、初稿和发布通知触发英文模板回复，报价只出审核草稿，合同和付款转人工。STOP 可停止当前会话。回复写入本地模拟收件箱，重置或刷新后清空。没有登录 WhatsApp，也不会向任何人发消息。示例使用关键词规则，不能覆盖所有自然语言表达。

### 04　Instagram 与 TikTok 广告授权码

[授权状态逻辑](ad-codes.js) 根据已确认的合作范围、平台和帖子生成索码话术。示例只接受形如 `[DEMO-IG-A]` 和 `[DEMO-TT-A]` 的虚构标记。切换“原帖不符”“待平台核验”“已到期”等场景，比较下一步建议。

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
