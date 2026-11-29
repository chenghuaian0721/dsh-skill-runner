# 发布清单 · dsh-skill-runner

> 这份文件不随 npm 包发布（已在 .npmignore 之外，属项目文档）。
> 每一步给出**预期输出**，对不上就停下来看差在哪。

产物目录：`dsh-skill-runner/`
当前状态：**doctor 通过、测试通过、npm pack 7 个文件 13.7 KB**

---

## 第 0 步：登录（你手动，我无法代做）

### 0.1 GitHub

```powershell
gh auth login
```

选：`GitHub.com` → `HTTPS` → `Login with a web browser` → 浏览器里输入一次性码。

**预期**：
```
✓ Logged in to github.com account <你的用户名>
```

验证：
```powershell
gh auth status
```

### 0.2 npm

```powershell
npm adduser
```

或（已有账号）：
```powershell
npm login
```

**预期**：
```
Logged in as <你的 npm 用户名> on https://registry.npmjs.org/.
```

验证：
```powershell
npm whoami
```

---

## 第 1 步：建 GitHub 仓库并推代码

```powershell
cd "C:\Users\GREEN\Documents\deepseek-harness\default-workspace\dsh-skill-runner"

# 1) 初始化并首次提交
git init
git add .
git commit -m "feat: initial release — browse and run DSH skills in one click"

# 2) 建远端仓库（public，不要加 README/LICENSE，本地已有）
gh repo create dsh-skill-runner --public --source=. --remote=origin --push
```

**预期**：
```
✓ Created repository <你的用户名>/dsh-skill-runner on GitHub
✓ Pushed commits to https://github.com/<你的用户名>/dsh-skill-runner
```

> ⚠️ 如果 `gh repo create` 提示仓库名已被占，换成 `dsh-skill-runner` 加前缀，比如 `<你的用户名>-skill-runner`，同时要改 `package.json` 里的 `name`。

---

## 第 2 步：补 repository 字段

npm 页面需要它才能显示仓库链接。**把 `YOUR_GITHUB` 换成你的用户名**：

```powershell
cd "C:\Users\GREEN\Documents\deepseek-harness\default-workspace\dsh-skill-runner"
node -e "const fs=require('fs');const p=JSON.parse(fs.readFileSync('package.json','utf8'));p.repository={type:'git',url:'git+https://github.com/YOUR_GITHUB/dsh-skill-runner.git'};p.homepage='https://github.com/YOUR_GITHUB/dsh-skill-runner#readme';p.bugs={url:'https://github.com/YOUR_GITHUB/dsh-skill-runner/issues'};fs.writeFileSync('package.json',JSON.stringify(p,null,2)+'\n');console.log('ok')"
```

**预期**：`ok`

然后提交这个改动：

```powershell
git add package.json
git commit -m "chore: add repository metadata"
git push
```

---

## 第 3 步：发布到 npm

```powershell
cd "C:\Users\GREEN\Documents\deepseek-harness\default-workspace\dsh-skill-runner"
npm publish
```

**预期**：
```
+ dsh-skill-runner@0.1.0
```

验证（等 30 秒）：

```powershell
npm view dsh-skill-runner version
```

**预期**：`0.1.0`

> 如果报 `403 Forbidden` 或 `You must be logged in`，回第 0.2 步。
> 如果报 `name already exists`，说明被人抢先，回第 1 步换名并重跑第 2、3 步。

---

## 第 4 步：打 Release（给不用 npm 的人）

```powershell
cd "C:\Users\GREEN\Documents\deepseek-harness\default-workspace\dsh-skill-runner"
npm pack
gh release create v0.1.0 ./dsh-skill-runner-0.1.0.tgz --title "v0.1.0" --notes "首次发布：按分类浏览技能，点卡片直接投递到会话。"
```

**预期**：
```
https://github.com/<你的用户名>/dsh-skill-runner/releases/tag/v0.1.0
```

---

## 第 5 步：提 PR 进插件市场索引

市场索引在 [dsh-market/dsh-market](https://github.com/dsh-market/dsh-market)，
目录文件是 `index.json`（格式 1）。**不要手改索引**——正确做法是提 PR 加一条插件条目。

```powershell
gh repo fork dsh-market/dsh-market --clone
cd dsh-market
```

用编辑器打开 `index.json`，在 `plugins` 数组里加一条：

```json
{
  "name": "dsh-skill-runner",
  "title": "YOUR_GITHUB/dsh-skill-runner",
  "description": {
    "en": "Browse every installed skill by category and run it in one click — the panel actually submits the task to the current session via agent.followup, not just fills the composer.",
    "zh": "按分类浏览全部已装技能，点卡片直接投递到当前会话（走 agent.followup），不是只把指令填进输入框。"
  },
  "homepage": "https://github.com/YOUR_GITHUB/dsh-skill-runner",
  "repository": { "url": "https://github.com/YOUR_GITHUB/dsh-skill-runner" },
  "metadata": { "category": "tools", "keywords": ["skill", "launcher", "panel"], "labels": [], "sortKeys": {} },
  "versions": [
    { "version": "0.1.0", "publishTimestamp": 0, "source": { "type": "npm" }, "engines": { "dsh": ">=0.2.2-rc.1 <0.3.0-0" } }
  ]
}
```

⚠️ 两点必须改：
- `YOUR_GITHUB` → 你的用户名
- `publishTimestamp` → 真实的 Unix 秒。取法：
  ```powershell
  [int][double]::Parse((Get-Date -UFormat %s))
  ```

然后：

```powershell
git checkout -b add-dsh-skill-runner
git add index.json
git commit -m "feat: add dsh-skill-runner"
git push -u origin add-dsh-skill-runner
gh pr create --title "feat: add dsh-skill-runner" --body "按分类浏览技能并一键投递到当前会话。"
```

**预期**：`gh` 输出一个 PR 链接。

---

## 第 6 步：验证装得上

在一台干净机器（或先卸载再装）上：

```powershell
dsh plugin --profile desktop add dsh-skill-runner
```

重启 DSH，侧边栏应出现 **Skill Launcher**。

---

## 我可以帮你做的部分

**已完成**（都在 `dsh-skill-runner/` 里）：

| 文件 | 状态 |
|---|---|
| `package.json` | 改名、engines、keywords、repository 占位 |
| `index.js` | `/run` 命令（改了名前缀） |
| `client.js` | 面板 + 70 条中文说明，id 全部改为 runner |
| `cordis.patch.yml` | 挂载行改名 |
| `README.md` / `README.en.md` | 中英双语，含与撞名包的对比表 |
| `LICENSE` | MIT |
| `.npmignore` | 排除 test / node_modules |
| `test/panel.test.mjs` | 渲染测试，通过 |
| `PUBLISH.md` | 本文件 |

**已验证**：

```
doctor:  ok  dsh-skill-runner@0.1.0 (host >=0.2.2-rc.1 <0.3.0-0)
test:    pass 1  fail 0
pack:    7 files, 13.7 kB → 29.5 kB unpacked
改名残留: dsh-skill-launcher 出现 0 次
命令残留: /launch 出现 0 次
```

**需要你的**：第 0 步的三个登录（GitHub、npm），其余命令照抄即可。
