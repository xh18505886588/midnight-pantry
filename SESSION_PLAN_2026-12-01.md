# Midnight Pantry — Kiroween 提交冲刺单（2026-12-01 晚备）

截止：**2026-12-04 14:00 PT = 2026-12-05 06:00 台北**，无延期（Devpost 官方规则页核实）。
现状：Devpost 注册成功（20:01，Costume Contest，solo）；4,000 credits 申请已提交，待 Didit 身份验证邮件；应用已完成，`node tests/logic.test.js` 本晚复跑 **37 passed, 0 failed**；`.gitignore` 已确认不排除 `.kiro/`（规则要求 `/.kiro` 在仓库根目录，误加 gitignore 可取消资格）。

## 今晚只差你的两下（各约 3–5 分钟）

### 1. Didit 身份验证（邮件到后做，盯梢任务每 6 小时查 Gmail）
- 备好：护照（只需资料页）或身份证（正反面都要拍）；用手机打开验证链接做人脸活体，手机比电脑顺。
- 证件姓名须与账号一致（HAO XU）；证件未过期。
- 拍照防反光：平放、关闪光、四角入框；自拍摘眼镜帽子、面朝窗光、匀速按提示动。
- 常见拒因是照片质量不是资格；被拒就换光线重拍，不要换证件乱试。

### 2. Kiro CLI 登录批准卡（点完我跑真实会话）
真实会话任务单（全部是真活，跑完把结果如实写进 SUBMISSION.md 的 FINALIZE 段，禁止编造）：
- 任务 A（扩菜谱）：让 Kiro 读 `.kiro/specs` + steering 后新增 6 道菜谱到 `recipes.js`，每道标注 rescued 食材与耗时；跑测试确认 37 项仍全过。
- 任务 B（补属性测试）：让 Kiro 为「shopping-merge 幂等性」补一条随机属性测试（同一菜谱 pin 两次结果不变），纳入 `tests/logic.test.js`。
- 任务 C（界面打磨）：让 Kiro 按 steering 的「design must encode urgency」检查 `styles.css`，修一处具体问题（候选：Resting 档在移动端对比度），改前改后各留截图。
- 每项记录：用了哪个 Kiro 入口（CLI/Web）、Kiro 实际改了什么、hook 是否触发重跑测试、测试数变化。记录存 `SESSION_LOG.md`，SUBMISSION/BLOG 的 FINALIZE 段只写发生过的事。

## AWS 限制风险预案（19:31 邮件：Kiro 使用可能受限，须验证账号）
- 注册在邮件之后仍成功（20:01），说明 Devpost 侧未挡；CLI 登录若被挡，先走 Kiro 设置页 support 表单（邮件内链接），草稿：
  > Subject: Kiro account validation — Kiroween 2026 participant
  > Hello, I registered for Kiroween 2026 on Devpost and requested participant credits. My Kiro account (AWS Builder ID, same email as this message) received a notice that Kiro use may be restricted pending account validation. Please let me know what verification you need from me to restore Kiro access before the December 4 submission deadline. Thank you.
- 若 CLI 一时用不了：改用 Kiro Web 入口完成同一份会话任务单并如实记录入口；应用与评审不依赖 Kiro 在线服务，仓库 `.kiro` 内容与文案一致即可。不要为了凑会话编造使用记录——「Insufficient use of Kiro」与虚假声明都可取消资格，如实写清实际用了什么最稳。

## 12-02 → 12-05 排期（我执行，你只点批准卡）
- 12-02：建 GitHub 公开仓库 `midnight-pantry` 并推送（确认 `.kiro/` 在根目录、MIT 可见）；开 Pages，冷启动验证 `?demo=1`。
- 12-03：按 DEMO_SCRIPT.md 录 2:30 演示（无版权音乐、英文字幕烧录），传 YouTube 公开；BLOG_POST.md 发 dev.to/Medium（须提 Kiroween 2026），URL 回填。
- 12-04 白天：Devpost 表单填完先存草稿，逐项对照规则（类别 Costume Contest、仓库 URL、应用 URL、视频 <3 分钟、Kiro 使用说明定稿版）；**台北时间 12-04 22:00 前提交**，留 8 小时缓冲，不压 06:00 死线。
- 提交后至 2027-01-29 评审期：仓库与应用保持公开；获奖须 10 个工作日内回宣誓表 + W-8BEN。

## Codegeist（并行慢线）
截止 2026-12-23 04:00 台北。Decision Radar 骨架已验证（单测 9/9）。下一步只差你登录 Atlassian 账号（免费注册即可），登录后我部署；不急，排在 Kiroween 提交之后再喊你，避免两张登录卡混淆。
