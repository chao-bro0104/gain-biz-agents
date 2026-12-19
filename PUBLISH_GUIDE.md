# 3 分钟发布上线指南（GitHub 开源 + Pages + Release）

> 本仓库已完成本地脱敏扫描、离线单文件打包、截图实拍与本地 Git 初始化（作者已锁定为 `chao-bro0104 <chao-bro0104@users.noreply.github.com>`），**尚未推送到任何远端**。审阅无误后，按下面 4 步即可 3 分钟公开上线。

---

## 第一步：确认本地最终构建与脱敏扫描全绿（30 秒）

在仓库目录运行以下两条命令：

```bash
python3 scripts/build_release.py
python3 scripts/audit_sanitize.py
```

确认输出：
- `dist/超哥AI企业服务-8个经营智能体-离线单文件版.html` 已生成并同步到 `../分享版/超哥AI企业服务-8个经营智能体.html`
- `dist/超哥AI企业服务-8个经营智能体-离线版.zip` 与 `dist/GAIN-企业经营Skill套件.zip` 已生成
- `audit_sanitize.py` 返回 `0` 报错（零真名、零真实客户名、零 Tier-A 禁用词、零断链、零外网 CDN）

---

## 第二步：在 GitHub 创建公开仓库并一键推送（60 秒）

1. 使用账号 **`chao-bro0104`**（如使用其他账号名，请先全局把 `README.md` 中的 `chao-bro0104` 替换为你的实际账号名再提交）新建公开仓库 **`gain-biz-agents`**（**不要**勾选 Add README / LICENSE，保持空仓库）。
2. 在本仓库目录执行推送：

```bash
git remote add origin https://github.com/chao-bro0104/gain-biz-agents.git
git branch -M main
git push -u origin main
```

3. 填入仓库元数据（Settings → About 齿轮图标）：
   - **Description**：
     `超哥 GAIN 企业经营 AI 智能体矩阵｜中小企业轻量 BI / CRM 平替：广告投流止损、销售复盘、老客回访、商品真毛利、多店体检、产能接单、合同扫雷与应收回款（3MB 纯离线单文件 · 零数据上传 · 开源免费）`
   - **Website**：`https://chao-bro0104.github.io/gain-biz-agents/`
   - **Topics**（16 个）：
     `enterprise-ai`, `sme-management`, `lightweight-bi`, `crm-alternative`, `business-intelligence`, `profit-analysis`, `cashflow-forecast`, `sales-coaching`, `contract-review`, `offline-first`, `single-file-html`, `ai-agents`, `claude-code-skills`, `workbuddy`, `gain-framework`, `fde`

---

## 第三步：开启 GitHub Pages（30 秒）

1. 打开仓库 **Settings → Pages**；
2. Source 选择 **`Deploy from a branch`**，Branch 选择 **`main` / `/ (root)`**，点击 Save；
3. 等待 1 分钟，访问 `https://chao-bro0104.github.io/gain-biz-agents/` 即可 1 秒直开经营决策室。

---

## 第四步：发布首个 GitHub Release（`v2.0.0` · 60 秒）

1. 打开仓库右侧 **Releases → Create a new release**；
2. Tag 填 **`v2.0.0`**，Title 填 **`超哥 GAIN 经营智能体 v2.0.0｜8 大离线算账智能体 + 企业实装样板间 + 12 个业务 Skill`**；
3. 上传以下 2 个位于本机 `dist/` 目录的附件（`dist/` 已加入 `.gitignore`，不占仓库源码体积）：
   - `dist/超哥AI企业服务-8个经营智能体-离线版.zip`
   - `dist/GAIN-企业经营Skill套件.zip`
4. Release Notes 直接粘贴以下标准化转化模板：

```markdown
## 超哥 GAIN 经营智能体 v2.0.0 ｜ 首发：8 大离线算账智能体 + 3 款快筛体检 + 12 个即装即用 Skill

**免登录 · 无需装 Docker/Python · 3.2MB 纯离线单文件 · 拔网线也能算自家账**

- 🌐 **1 秒在线试玩（免下载）**：https://chao-bro0104.github.io/gain-biz-agents/
- 📦 **离线单文件版**：下载下方附件 `超哥AI企业服务-8个经营智能体-离线版.zip`，解压后双击 `.html` 即用
- 🧩 **AI 客户端 Skill 包**：下载下方附件 `GAIN-企业经营Skill套件.zip`，支持 WorkBuddy / Claude Code / Codex / Cursor

### 本次发布亮点
- **8 大经营智能体按赚钱链路分组**：涵盖广告投流止损、销售话术 10 分制复盘、沉睡老客回访、商品真毛利与砍尾换现金、多门店体检、产能瓶颈接单、大客合同扫雷与应收回款追责；
- **新增「企业实装版（I→N）」4 大样板间抽屉与单表异常红灯提示条**：直观对比单机试算与企业级多表日更/飞书轻中台落差；
- **12 个即装即用 AI 业务 Skill**：`qc-bizkit`（6 件套经营诊断）+ `daily-boss-skills`（6 件日常高频工具），均内置脱敏演示数据。

---

### 界面实拍

| 老板经营决策室（首屏试算） | 八大经营智能体（按赚钱链路分组） |
| :---: | :---: |
| ![首屏](https://raw.githubusercontent.com/chao-bro0104/gain-biz-agents/main/docs/screenshots/01-portal-home.png) | ![八大智能体](https://raw.githubusercontent.com/chao-bro0104/gain-biz-agents/main/docs/screenshots/02-eight-agents.png) |

| 销售跟进排班与 10 分制对话复盘 | 企业实装版（I→N 深度能力预览） |
| :---: | :---: |
| ![销售复盘](https://raw.githubusercontent.com/chao-bro0104/gain-biz-agents/main/docs/screenshots/03-sales-review.png) | ![企业实装版](https://raw.githubusercontent.com/chao-bro0104/gain-biz-agents/main/docs/screenshots/04-enterprise-drawer.png) |

---

### 从单机试算到全公司真实跑起来（联系超哥）

单机开源版帮你 3 分钟看清钱漏在哪（G+A）；如需**核对自有表口径**、报名**广东 6–8 人《一号位 AI 破冰小班》**或咨询 **30 人+ 企业 GAIN 诊断落地**，扫码加微信 **`acg0401`**（按需备注暗号 **`体检复核` / `广州小班` / `企业落地`** 优先通过）：

<img src="https://raw.githubusercontent.com/chao-bro0104/gain-biz-agents/main/docs/screenshots/wechat-qr.png" width="200" alt="超哥个人微信 acg0401" />
```

---

## 上线后 3 项无痕验收检查

用浏览器无痕窗口同时打开以下 3 个页面：
1. **仓库首页 `README.md`**：确认 Logo、4 张实拍截图、双二维码图片 100% 加载无裂图；
2. **GitHub Pages 在线体验站**：拖动首屏 4 个滑杆、点开 02.5 样板间抽屉、测试底部三暗号切换与复制沟通卡；
3. **`/releases/latest`**：下载离线版 `.zip`，断网解压后用 Chrome/Edge 双击打开 `.html`，核对全部 12 个页面与抽屉交互均正常。
