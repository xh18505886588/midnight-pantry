# Kiroween 2026 规则核实备忘录

核实时间：2026-12-01 19:15（台北）。来源：官方规则全文 https://kiroween.devpost.com/rules （逐节读完）。

## 截止与时间线

- 注册 + 提交截止：**2026-12-04 14:00 PT = 12-05 06:00 台北**，无延期，逾期不收。
- 评审期：2026-12-16 至 2027-01-29；获奖公布约 2027-02-03。
- Kiro 额度：4,000 credits，须在 2026-12-01 12:00 PT（= 12-02 04:00 台北）前提交申请表，12-04 前兑换，审核约 48 个工作小时。（主线程处理中）

## 资格（中国居民可否参赛）

- 开放：成年个人、≤3 人团队、组织。
- 排除名单：Quebec、Argentina、Brazil、Italy、Philippines、Russia、Cuba、Iran、North Korea、Syria、Belarus、Crimea、DNR、LNR、UAE 及 OFAC 全面制裁国家。**中国不在排除名单，用户（上海）有资格参赛。**
- 注意条款：Kiro 的功能/模型可用性因地区而异，参赛者自行负责遵守区域限制，依赖本地区不可用功能的提交后果自负。实际风险点：Kiro 账号在大陆地区的可用性须主线程登录时实测；应用本身不依赖 Kiro 在线服务（纯前端），评审环节不受影响。
- 领奖：获奖后 10 个工作日内回传宣誓表；非美国居民填 W-8BEN；奖金在表格齐全后 60 天内发放（电汇/银行账户），税费自理。

## 项目要求

- 必须用 Kiro（IDE / CLI / Web / Kiro Crew）构建一个可运行的软件应用，四类别选一。**Kiro 使用不足可被评审取消资格**（评审全权裁量）。
- 新项目：须在提交期开始后（2026-10-30 09:00 PT 之后）新建；可用标准框架/库/模板，但预存代码须披露。Midnight Pantry 为 12-01 新建，合规。
- 必须能在目标平台成功安装并持续运行，功能与视频/文字描述一致。
- 类别：Resurrection（复活死技术）/ Frankenstein（拼不搭技术）/ Skeleton Crew（模板+两个应用，仓库须含 2 个独立文件夹）/ **Costume Contest（万圣节主题精致界面）** ← 本项目选这个。

## 提交物清单（缺一不可）

1. **可访问的应用 URL**（功能完整的在线应用；需登录的要在表单里给评审账号）。→ 计划：GitHub Pages 托管。
2. **文字说明**：功能与特性介绍（英文）。
3. **演示视频**：<3 分钟，展示应用实际运行，**公开上传 YouTube** 并在表单填链接；不得含未授权商标/版权音乐。
4. **公开 GitHub 仓库 URL**（只要 GitHub，不要 GitLab/Bitbucket）：含全部源码、资产、运行说明；**必须带开源协议文件且在仓库 About 区可见**（用 MIT）。
5. **仓库根目录必须有 `/.kiro` 目录**，展示 Kiro 使用痕迹（specs、hooks、steering）；**禁止把 .kiro 写进 .gitignore**，否则可能取消资格。
6. **"如何使用 Kiro"说明文**：评审要看懂你多有效地用了 Kiro。官方点名的维度：IDE/CLI/Web/Crew 的使用与区别、custom agents、agent hooks、spec-driven development、steering docs、MCP、property-based testing (PBT)、Kiro powers。
7. 标明类别与 bonus 类别。
8. 全部材料英文（或附英文翻译）。应用界面直接做英文。
9. 评审期结束前（2027-01-29）应用须免费可测；评审可只看视频/文字打分。

## 评判标准（两阶段）

- 第一阶段：pass/fail——是否切题、是否合理使用了指定工具（Kiro）。
- 第二阶段五项等权（各 20%）：
  - Potential Impact：真问题、真用户、是否真的有人用；
  - Technological Implementation：Kiro 用得是否深入扎实、是否有策略、是否用了多种 Kiro 工具、是否做过实验；
  - Design：完整连贯的产品体验、直观精致有意图；
  - Innovation/Idea：概念是否新颖独特；
  - Presentation：视频是否完整演示、叙事是否清楚好记。
- 总榜奖给全场最高分；类别奖给该类别最高分。

## 奖金结构

- 总榜：$30,000 / $20,000 / $10,000（各 1 名）
- 类别奖：Best Resurrection / Frankenstein / Skeleton Crew / Costume Contest，各 $5,000
- Bonus：Best Startup Project $10,000（须确认创始人身份 + LinkedIn + 创业网站）；Best Ghost of Kiroween Past $2,000（须 2025 注册过——不适用）；Best Kiro Crew App $1,000（须独立 Kiro Crew 应用仓库）；Best Student $1,500×4（不适用）；**Best Demo $1,000**（Presentation 最高且总分前 10%）；Blog Prize 2,000 credits×100（发一篇提到 Kiroween 2026 的公开博文——容易拿，但只是 credits）；Social Blitz 3 个月 Kiro Pro+×5（社交帖以 #KiroweenHackathon26 开头）。
- 一个项目可拿 1 个总榜或类别奖 + 任意多个 bonus。

## 对本项目的策略结论

- 类别选 **Costume Contest**：界面精致度是核心卖点，正对 Design 20% + 类别奖 $5,000。
- Technological Implementation 20% 是最大变量：.kiro 目录要做扎实——完整 spec（requirements/design/tasks）、steering 文档、agent hooks、属性测试（PBT 风格的逻辑测试），并在 Kiro 会话里真实地按 spec 推进实现（登录后由主线程补真实会话），说明文如实写。
- Best Demo $1,000 值得冲：视频脚本按 Presentation 标准打磨（问题→演示→收尾，3 分钟内）。
- Blog Prize 顺手拿：提交前在第三方平台发一篇英文博文提 Kiroween 2026（主线程决定发哪）。
- Best Startup $10,000：YiBei Studio 可算创业主体，但需要 LinkedIn + 创业网站，资格由主办方裁量，列为可选（主线程决定是否勾选）。
- 托管：GitHub Pages（公开、免费、无登录墙），应用纯前端 + localStorage，评审打开即用；另加 ?demo=1 演示模式方便评审和拍视频。
