# dsh-skill-runner · 项目描述

> 各场景文稿汇总。按用途取用，别混着贴。

---

## 一句话（10 字以内）

**点一下就真的跑起来。**

英文：**Click a skill, it actually runs.**

---

## 短描述（50 字，市场卡片 / npm subtitle）

浏览全部已装技能，按分类分组，点卡片直接投递到当前会话 —— 不是只填进输入框，是真的发出去。

英文：
Browse every installed skill by category; clicking a card delivers the task to the current session — not just fills the composer.

---

## 中描述（150 字，GitHub About / npm description）

DeepSeek Harness 的技能启动面板。把你装的所有 skill 按「安全狩猎 / 工程流程 / 代码开发 / 写作教学」四类排开，带搜索框和 70 条中文说明，点任意一张卡片就能把它用起来 —— 走宿主的 `agent.followup` 投一条真实用户消息，模型自己载入技能并开始干活。

不用记名字，不用手打 `/skill`，也不用再按一次回车。

英文：
A skill launcher panel for DeepSeek Harness. Every installed skill, grouped into four categories, with a search box and 70 built-in Chinese descriptions. Click a card and it runs — the plugin posts a real user message through the host's `agent.followup`, so the model loads the skill and starts working.

No names to memorise, no `/skill` to type, no second Enter to press.

---

## 长描述（完整介绍，README 开头 / 市场详情页）

### 问题

DSH 里装了 70 个 skill，但你不会都记得住。想用某一个，得先想起它的名字，再手打 `/skill <名字>`。名字长一点就得翻目录。

已有的同类插件能做到「浏览」和「把命令填进输入框」，但最后那一步——**发送**——还得你自己按回车。

### 做法

`dsh-skill-runner` 补上最后那一步。

侧边栏一行「⚡ Skill Launcher」，点开是整页面板：

- **70 个技能按四类分组** —— 安全狩猎 28 / 工程流程 22 / 代码开发 12 / 写作教学 5
- **顶部搜索框** —— 打字实时过滤名称和说明
- **70 条中文说明** —— 每个技能一句话讲清干什么，不认识的也能挑
- **颜色区分** —— 绿色是模型可自动调用的，蓝色带「(手动)」是必须显式触发的
- **点卡片 → 填任务 → 运行** —— 投递到当前会话，模型立刻开工

背后走的是宿主原生通道：

```
点卡片
  → remote.commands.execute(sessionId, "/run hunt-idor 审计这个接口", [])
    → /run 命令 handler
      → agent.followup({ role: "user", content: [...] })
        → 会话里出现一条普通用户消息
          → 模型自己载入技能
```

不碰 composer，不直连模型，和手打完全一致 —— 只是省了输入。

### 与同名包的区别

npm 上有个 `dsh-skill-launcher`（V1.0.1，作者 zhuyu1992），描述里明确写着 `without sending it`。

| | dsh-skill-launcher | **dsh-skill-runner** |
|---|---|---|
| 浏览 / 分类 / 搜索 | ✅ | ✅ |
| 中文说明 | ✅ | ✅（70 条内置） |
| 把指令填进输入框 | ✅ | ❌ |
| **真正投递到会话** | ❌ | ✅ |
| 带任务描述一起发 | ❌ | ✅ |
| 手动命令 | — | `/run <skill> [task]` |

### 权限

**不读文件、不联网、不起进程。**

只做两件事：读技能列表（走 `dsh-skill-mcp-panel` 的远程服务）、往当前会话投一条文本消息。

可选依赖：`dsh-skill-mcp-panel` 提供技能列表；不装则面板空白，但 `/run` 命令照常可用。

---

## 市场索引用（index.json 的 description 字段）

**zh**：
> 按分类浏览全部已装技能，点卡片直接投递到当前会话（走 `agent.followup`），不是只把指令填进输入框。内置 70 条中文说明、搜索框、四类分组。

**en**：
> Browse every installed skill by category and run it in one click — the panel actually submits the task to the current session via `agent.followup`, not just fills the composer. 70 built-in descriptions, search, four categories.

---

## GitHub Release 说明（v0.1.0）

```
首次发布。

按分类浏览 DSH 里装的全部技能，点卡片直接投递到当前会话。
内置 70 条中文说明，带搜索框，四类分组。

不需要记住技能名，不需要手打 /skill，也不需要再按一次回车。

安装：
dsh plugin --profile desktop add dsh-skill-runner

或从本 Release 的 tarball 安装：
dsh plugin --profile desktop add <本页 tarball 链接>
```

---

## 关键词（npm keywords / 搜索命中）

`dsh-plugin` `dsh` `deepseek-harness` `skill` `skill-runner` `skill-launcher` `skill-panel` `agent` `panel` `workflow` `one-click`

---

## 三条自检

写文案时反复问自己：

1. **能不能一句话说清它比同名包多做了什么？** —— 能：它真的发出去。
2. **有没有用「强大」「极致」「革命性」这类空词？** —— 没有。
3. **不说 DSH 的人能看懂第一段吗？** —— 「技能」可能不懂，但「点一下就真的跑起来」懂。
