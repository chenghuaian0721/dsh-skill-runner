# npm 发布修复 · dsh-skill-runner

GitHub 侧已全部完成，只剩 npm 这一关。

## 当前状态

| 项 | 状态 |
|---|---|
| GitHub 仓库 | ✅ https://github.com/chenghuaian0721/dsh-skill-runner |
| 代码推送 | ✅ master 分支，2 个 commit |
| Release v0.1.0 | ✅ https://github.com/chenghuaian0721/dsh-skill-runner/releases/tag/v0.1.0 |
| Tarball 下载 | ✅ HTTP 200，13673 字节 |
| npm 发布 | ❌ E403 |

## npm 为什么失败

```
npm error code E403
npm error 403 Forbidden - PUT https://registry.npmjs.org/dsh-skill-runner
npm error Two-factor authentication or granular access token with bypass 2fa enabled is required
```

**这不是 2FA 没开的问题**（你的 profile 显示 `tfa: false`）。
npm 从 2025 年起要求：**发布新包必须用 Granular Access Token，且勾选「bypass 2FA」**。
你现在 `.npmrc` 里那个 token 不满足这个条件。

## 修复步骤

### 1. 生成新 token

打开：https://www.npmjs.com/settings/huaian0721/tokens

点 **Generate New Token** → 选 **Granular Access Token**

填写：

| 字段 | 值 |
|---|---|
| Token name | `dsh-skill-runner-publish` |
| Expiration | 30 days |
| **Allow this token to bypass 2FA** | ✅ **必须勾选** |
| Permissions | **Read and write** |
| Packages and scopes | All packages（或选 `dsh-skill-runner`） |

点 **Generate Token**，复制那串 `npm_...`（只显示一次）。

### 2. 写入 npmrc

在 PowerShell 里（把 `YOUR_NEW_TOKEN` 换成刚复制的）：

```powershell
npm config set //registry.npmjs.org/:_authToken YOUR_NEW_TOKEN
```

验证：

```powershell
npm whoami
```
应输出 `huaian0721`。

### 3. 重新发布

```powershell
cd C:\Users\GREEN\Documents\deepseek-harness\default-workspace\dsh-skill-runner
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

---

## 但你现在就能用（不需要 npm）

GitHub Release 里的 tarball 已经可以直接安装：

```powershell
dsh plugin --profile desktop add https://github.com/chenghuaian0721/dsh-skill-runner/releases/download/v0.1.0/dsh-skill-runner-0.1.0.tgz
```

重启 DSH 后，侧边栏会出现 **Skill Launcher**（⚡）。

**npm 只是多一条分发渠道，不是必需品。**

---

## 安全提醒

你的 `~/.npmrc` 里那个 token（`npm_6ANY...`）在本次排查中被读取过，
如果这段日志曾外传，建议在 https://www.npmjs.com/settings/huaian0721/tokens
把它 revoke 掉，用上面生成的新 token 替换。
