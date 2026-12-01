# Midnight Pantry — Kiroween 2026 交接清单（给主线程）

截止：**2026-12-04 14:00 PT = 12-05 06:00 台北**，无延期。本目录即 GitHub 仓库根目录，整体推送即可。

## 已完成并验证

- 规则核实：`VERIFICATION_MEMO.md`（中国居民可参赛；中国不在排除名单；Kiro 区域可用性须登录时实测）
- Kiro spec：`.kiro/specs/midnight-pantry/`（requirements / design / tasks，tasks 1–6 已勾选完成，7–8 待办）
- Steering：`.kiro/steering/`（product / tech / structure）；Hook：`.kiro/hooks/run-tests-on-save.json`
- 应用：`index.html` + `styles.css` + `app.js` + `logic.js` + `recipes.js`（24 道菜谱），纯前端零依赖
- 测试：`node tests/logic.test.js` → **37 passed, 0 failed**（含 7 条正确性属性的随机检查）
- E2E：真实浏览器全流程 15 项检查全过（demo 种子、四档齐全、pin→购物→勾选、cook→souls+4 且货架 9→5、表单校验、时间过滤、刷新持久化、无 JS 错误）
- 截图验证：桌面 1440px 与移动 420px 均正常（见 `demo-screenshot.png`）
- 文案：`SUBMISSION.md`（Devpost 全字段草稿）、`DEMO_SCRIPT.md`（2:30 视频脚本）、`BLOG_POST.md`（Blog Prize 博文草稿）、`README.md`、`LICENSE`（MIT）

## 还差什么（按顺序）

1. **Kiro 登录 + 额度**（主线程浏览器）：Kiro 账号登录；4,000 credits 申请表截止 12-02 04:00 台北，须填 Kiro user ID / AWS account ID。
2. **Kiro 真实会话**（tasks.md 第 7 项）：在 Kiro 里打开本项目，让 Kiro 读 spec+steering 后做扩展（加菜谱、补属性测试、界面打磨），启用 save-hook 验证触发。完成后把 `SUBMISSION.md` 与 `BLOG_POST.md` 里标了 FINALIZE 的段落按真实会话改写——**不要提交没发生过的 Kiro 使用声明**；"Insufficient use of Kiro" 可取消资格，这一步是 Technological Implementation 20% 的核心。
3. **GitHub 仓库**：公开库（建议名 `midnight-pantry`），推送本目录全部文件（确认 `.kiro/` 在根目录且未被 gitignore）；About 区确认 MIT 协议可见。
4. **托管**：开启 GitHub Pages（main 分支根目录），验证 `https://<user>.github.io/midnight-pantry/?demo=1` 冷启动正常。应用 URL 填这个。
5. **演示视频**：按 `DEMO_SCRIPT.md` 录 ≤3 分钟，公开传 YouTube，标题 "Midnight Pantry — Kiroween 2026 (Costume Contest) Demo"，描述附应用与仓库链接。
6. **Devpost 提交**：Join Hackathon → Enter a Submission。类别选 **Costume Contest**；文案用 `SUBMISSION.md`；填应用 URL、YouTube 链接、GitHub 仓库 URL、Kiro 使用说明（定稿版）。
7. **Bonus**：Blog Prize——把 `BLOG_POST.md` 发到 dev.to/Medium 等第三方平台（须提 Kiroween 2026），URL 填回表单；Best Demo 自动参评；Social Blitz 可选（帖子须以 #KiroweenHackathon26 开头，奖品只是订阅）；Best Startup $10,000 可选（须 LinkedIn + 创业网站，YiBei Studio 是否算 startup 由主办方裁量，主线程决定）。
8. **提交后**：评审期至 2027-01-29，应用与仓库保持公开可用；获奖公布约 2027-02-03，领奖须 10 个工作日内回宣誓表 + W-8BEN。

## 风险提示

- Kiro 在大陆地区的账号可用性未实测（规则要求参赛者自负区域限制）。若 Kiro Web/CLI 登录受限，备选：用可用的 Kiro 入口完成至少一次真实会话并如实记录；应用本身不依赖 Kiro 在线服务，评审不受影响。
- 视频不得含未授权音乐/商标——脚本已按无版权音乐设计。
- Devpost 表单的 Kiro 使用说明与仓库 .kiro 内容必须一致，评审会对照。
