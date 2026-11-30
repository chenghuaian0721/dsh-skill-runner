window.__ModuleLoader__.load({
  id: 'dsh-skill-runner',
  factory: (require) => {
    const React = require('react');
    const { useState, useEffect, useMemo } = React;
    const h = React.createElement;
    const NS = 'dsh-skill-runner';
    const PANEL_ID = 'dsh-skill-runner';

    /** 技能名 → 简体中文说明。缺失时回退 SKILL.md 原文。 */
    const SKILL_ZH = {
  "apk-redteam-pipeline": "安卓 APK 红队全流程：自动获取安装包、jadx 反编译、扫描密钥/URL/JWT/Firebase、提取证书钉、枚举导出组件、Frida 注入模板",
  "ask-matt": "不知道该用哪个技能时问它。整个技能库的路由器，给你指路到正确的流程",
  "bb-methodology": "漏洞赏金总纲。开工前、切换目标、或不知下一步时先看；五阶段非线性工作流 + 开发者心理 + 异常发现",
  "bug-bounty": "漏洞赏金全流程：侦察、Scope 核对、指纹识别、已披露报告研究、Web/API 漏洞、LLM 安全、利用链、CVSS 与提交",
  "chief-of-staff": "在单个会话里带一堆子智能体追一个长期目标，像总参谋长统筹排期与分工",
  "chinese-official-writing": "中文公文写作：申请、请示、报告、通知、纪要、通报、总结、讲话等 40+ 文种，含降 AI 味与 Word 排版",
  "claude-handoff": "把当前对话交给一个新的后台智能体，让它立刻接着干",
  "code-review": "代码评审：从某个提交/分支起算，双轴检查——是否符合仓库规范、是否符合原始需求",
  "codebase-design": "深模块设计词汇表。设计或改进模块接口、找加深机会、决定接缝位置时用",
  "diagnosing-bugs": "疑难 Bug 与性能回归的诊断循环。说「诊断」「debug 一下」时用",
  "domain-modeling": "建立并打磨项目的领域模型。讨论术语、写 GLOSSARY.md、记录 ADR 时用",
  "easy-search": "无需 API Key 的网页搜索：18 个引擎并行聚合、去重、按相关性重排，操作符参与排序",
  "evidence-hygiene": "漏洞赏金证据脱敏：Cookie 打码规范、他人 PII 遮挡标准、HAR 清洗、Burp 截图卫生",
  "git-guardrails-claude-code": "给 Claude Code 装 Git 安全钩子，拦住 push、reset --hard、clean、branch -D 等危险命令",
  "grill-me": "对你的计划或设计做不留情面的追问，直到它经得起推敲",
  "grill-with-docs": "同上追问，但边问边产出文档（ADR 与术语表）",
  "grilling": "就一个计划、决策或想法反复盘问你。想压力测试自己的思路时用",
  "handoff": "把当前对话压缩成一份交接文档，供另一个智能体接手",
  "hunt-auth-bypass": "认证绕过狩猎：SAML 签名剥离与解析差异、JWT 算法混淆、控制字符绕过域名校验、跨 IdP 断言复用",
  "hunt-business-logic": "业务逻辑漏洞狩猎：优惠券叠加与竞态、负数下单、价格精度溢出、客户端金额信任、购物车 TOCTOU",
  "hunt-cicd": "CI/CD 流水线漏洞：GitHub Actions 工作流注入、自托管 runner 投毒、OIDC 信任滥用、Jenkins 控制台 RCE",
  "hunt-file-upload": "文件上传漏洞：webshell、SVG/HTML 型 XSS、DOCX 里的 XXE、文件名路径穿越，含 10 张绕过表",
  "hunt-graphql": "GraphQL 漏洞：node()/GID 型 IDOR、mutation 越权、跨租户、参数 SSRF、批量查询 DoS、缺失字段级鉴权",
  "hunt-idor": "越权访问（IDOR）：靠对象 ID 跨租户读写，以及六条高价值利用链（接管账号、提权、批量赋值）",
  "hunt-jwt-crypto": "JWT 加密缺陷：alg:none 签名剥离、RS256→HS256 密钥混淆、kid/jku 头注入，可伪造任意身份令牌",
  "hunt-llm-ai": "LLM/AI 功能漏洞：提示词注入、间接注入、工具调用外带数据、ASCII 走私、智能体安全（OWASP ASI01-ASI10）",
  "hunt-race-condition": "竞态漏洞：优惠券重复核销、礼品卡双花、OTP 校验竞态、注册竞态、HTTP/2 单包攻击",
  "hunt-rce": "远程命令执行：命令注入、参数注入、模板注入（SSTI）、反序列化，以及利用后的载荷构造",
  "hunt-sqli": "SQL 注入：现代 NoSQL 注入、ORM 原始片段注入、二阶注入、GraphQL 解析器里的延时盲注",
  "hunt-ssrf": "SSRF：云元数据（AWS/GCP/Azure）、DNS 重绑定、gopher 打 Redis 拿 RCE、链接预览型 SSRF",
  "hunt-subdomain": "子域名接管：Azure DevOps 区域池重发、Zendesk 接管→邮件拦截→重置密码、Vercel/S3 悬挂记录",
  "hunt-xss": "XSS 狩猎：174 份公开赏金报告沉淀的注入点、绕过与利用链",
  "implement": "按规格或工单完成一块工作",
  "implement-spec": "把 /to-spec 与 /to-tickets 的产出落成代码",
  "improve-codebase-architecture": "扫描代码库找「加深模块」的机会，出一份可视化 HTML 报告，再逐条盘问你想先做哪个",
  "loop-me": "就你想搭的工作流，反复盘问规格，直到能落地",
  "migrate-to-shoehorn": "把测试里的 `as` 类型断言迁移到 @total-typescript/shoehorn",
  "offensive-osint": "外网红队/赏金侦察兵器谱：子域枚举、GraphQL/Swagger 发现、身份体系深度探测、云桶枚举、CDN 绕行、48 种密钥特征",
  "openclaw-security-toolkit": "OpenClaw 安全自查：配置审计、密钥泄露扫描、令牌强度与轮换、设备与频道权限、安全加固报告",
  "osint-methodology": "OSINT 方法学：种子发现、资产扩张与富化、暴露分析、API/移动端/云面、CVE 优先级、溯源与图像取证",
  "pr": "撰写 Pull Request 正文",
  "prototype": "做个一次性原型来回答设计问题——状态模型顺不顺、界面该长什么样",
  "recon-scope-triage": "侦察结果归属甄别：把目标真资产与同名撞车噪音分开，避免把别家的东西当成自己的在测",
  "redteam-mindset": "红队心态校准：把保守默认值纠回来，避免漏报与误撤。开局与卡壳时读",
  "redteam-report-template": "面向客户的红队交付格式：Subject/Observations/Description/Impact/Recommendation/PoC 六段式",
  "report-writing": "赏金报告撰写：H1/Bugcrowd/Intigriti/Immunefi 模板、人话口吻、影响优先、CVSS 3.1 打分与降级反驳",
  "research": "针对一个问题查高可信一手资料，把结论写成仓库里的 Markdown 文件",
  "retro": "对一次编码会话做复盘",
  "scaffold-exercises": "生成练习目录结构：分节、题目、答案与讲解，并通过 lint",
  "security-arsenal": "安全弹药库：XSS/SSRF/SQLi/XXE/命令注入/SSTI/越权/路径穿越的载荷与绕过表，以及「必被拒」清单",
  "setup-matt-pocock-skills": "为当前仓库配置工程技能底座：issue tracker、triage 标签词表、领域文档结构",
  "setup-pre-commit": "配 Husky 提交前钩子：lint-staged（Prettier）、类型检查、测试",
  "setup-ts-deep-modules": "把 dependency-cruiser 接进 TypeScript 仓库，让每个包都成为实现藏在内里的深模块",
  "software-factory": "「软件工厂」的共同语言：它跑哪些任务、接哪些服务",
  "supply-chain-attack-recon": "软件供应链攻击面侦察：包名抢注候选、依赖混淆、Actions 注入缺口、镜像仓库暴露、SBOM 挖掘",
  "tdd": "测试驱动开发：先写失败的测试，再写最小实现，然后重构。说「红绿重构」时用",
  "teach": "在工作区里教你一个新技能或概念，跨会话累积课程与参考资料",
  "to-questionnaire": "把你自己答不全的决策，变成一份交给别人填的问卷",
  "to-spec": "把当前对话直接整理成一份规格并发布到项目的 issue tracker（不追问，只整理）",
  "to-tickets": "把计划/规格/对话拆成一组「曳光弹」工单，每张声明自己的阻塞关系",
  "triage": "issue 与外部 PR 的分诊状态机：分类、核实、必要时追问，然后推进到下一步",
  "triage-validation": "写报告前的漏洞验证：7 问闸门、4 道提交前关卡、必被拒清单、CVSS 速查、标题公式",
  "wait-what": "叫停。上一条消息没听懂，重讲一遍",
  "wayfinder": "把一个单会话装不下的大工程，规划成 issue tracker 上的决策工单地图，逐张解开直到路径清晰",
  "web2-recon": "Web2 侦察流水线：子域枚举、存活探测、URL 爬取、目录爆破、JS 分析、持续监控",
  "wizard": "生成一个交互式 bash 向导，带你走完只有人能做的步骤（配凭据、第三方后台、一次性迁移）",
  "writing-beats": "写作（输出向）：把素材编成一段段有节奏的旅程，每个术语先讲清再让段落依赖它",
  "writing-for-agents": "写给人不写、专给智能体读的文档：技能、AGENTS.md、CLAUDE.md",
  "writing-fragments": "写作（探索向）：先把零散片段挖出来，不急着搭结构",
  "writing-shape": "写作（输出向）：把素材逐段塑形成一篇文章"
};


    const COPY = {
      en: {
        nav: 'Skill Launcher',
        title: 'Skill Launcher',
        hint: '点卡片选中，再点「运行」投递到当前会话',
        search: '搜索技能名或说明…',
        empty: '没有匹配的技能',
        loading: '正在载入技能列表…',
        failed: '读取技能列表失败',
        task: '可选：填任务描述；留空就只载入技能',
        run: '运行',
        sent: '已投递',
        noSession: '请先打开一个会话',
        pick: '已选中',
        total: '个技能',
      },
    };

    const CATS = [
      { label: '安全狩猎', color: '#f85149', re: /^hunt-|^bb-|^bug-bounty|^recon-|^web2-|^offensive-|^osint-|^supply-chain|^apk-redteam|^security-|^redteam-|^evidence-|^triage-validation|^report-writing|^openclaw-security/ },
      { label: '工程流程', color: '#58a6ff', re: /^grill|^to-|^implement|^wayfinder|^ask-matt|^chief-of-staff|^loop-me|^software-factory|^handoff|^claude-handoff|^retro|^triage$|^wait-what|^improve-codebase|^setup-/ },
      { label: '代码开发', color: '#3fb950', re: /^code-review|^codebase-design|^domain-modeling|^tdd|^diagnosing-bugs|^migrate-to|^git-guardrails|^pr$|^prototype$|^wizard|^scaffold-exercises/ },
      { label: '写作表达', color: '#bc8cff', re: /^writing-|^teach|^chinese-official/ },
      { label: '检索研究', color: '#39c5cf', re: /^easy-search|^research$/ },
    ];
    const CAT_OTHER = { label: '其他', color: '#8b949e' };
    const catOf = (n) => (CATS.find((c) => c.re.test(String(n))) ?? CAT_OTHER).label;
    const CAT_COLOR = new Map(CATS.concat([CAT_OTHER]).map((c) => [c.label, c.color]));
    const catColor = (label) => CAT_COLOR.get(label) || CAT_OTHER.color;

    const S = {
      wrap: { height: '100%', minHeight: 0, display: 'flex', flexDirection: 'column', gap: 10, padding: '14px 16px', background: 'var(--dsw-alias-bg-base, #14161a)', color: 'var(--dsw-alias-label-primary, #e6e6e6)', fontSize: 13, boxSizing: 'border-box' },
      head: { display: 'flex', alignItems: 'baseline', gap: 10, flex: 'none' },
      title: { fontSize: 15, fontWeight: 600, margin: 0 },
      hint: { fontSize: 12, opacity: 0.55 },
      input: { width: '100%', padding: '7px 11px', borderRadius: 6, border: '1px solid var(--dsw-alias-border-l1, #3a3d45)', background: 'var(--dsw-alias-bg-layer-2, #1a1d22)', color: 'inherit', fontSize: 12.5, outline: 'none', boxSizing: 'border-box' },
      list: { flex: 1, minHeight: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 2 },
      cat: { fontSize: 11.5, margin: '10px 0 4px', letterSpacing: 0.4, display: 'flex', alignItems: 'center', gap: 6 },
      catDot: { width: 6, height: 6, borderRadius: 3, flex: 'none' },
      card: { display: 'flex', flexDirection: 'column', gap: 1, padding: '6px 10px', borderRadius: 6, cursor: 'pointer', border: '1px solid transparent', borderLeft: '2px solid transparent' },
      name: { fontFamily: 'ui-monospace, Consolas, monospace', fontSize: 12.5, color: 'var(--dsw-alias-brand-primary, #7ee787)' },
      nameManual: { fontFamily: 'ui-monospace, Consolas, monospace', fontSize: 12.5, color: 'var(--dsw-alias-brand-primary, #58a6ff)' },
      desc: { fontSize: 11.5, lineHeight: 1.45, opacity: 0.7 },
      row: { display: 'flex', gap: 8, flex: 'none', alignItems: 'center' },
      btn: { padding: '6px 16px', borderRadius: 6, border: 'none', cursor: 'pointer', background: 'var(--dsw-alias-brand-primary, #3f7bd9)', color: '#fff', fontSize: 12.5 },
      ghost: { padding: '6px 12px', borderRadius: 6, cursor: 'pointer', background: 'transparent', border: '1px solid var(--dsw-alias-border-l1, #3a3d45)', color: 'inherit', fontSize: 12.5 },
      note: { fontSize: 11.5, opacity: 0.7, flex: 'none' },
      box: { display: 'flex', flexDirection: 'column', gap: 6, flex: 'none', padding: '9px 11px', borderRadius: 7, background: 'var(--dsw-alias-bg-layer-2, #1a1d22)' },
    };

    function safeGet(ctx, name) {
      if (!ctx || typeof ctx.get !== 'function') return undefined;
      try { return ctx.get(name); } catch (e) { return undefined; }
    }

    function findSessionId(ctx) {
      try {
        const sessions = safeGet(ctx, 'sessions');
        const snap = (store) => (store && typeof store.getSnapshot === 'function' ? store.getSnapshot() : undefined);
        try {
          const listSnap = snap(sessions && sessions.list);
          const rows = listSnap && listSnap.byId;
          if (rows) {
            for (const id of Object.keys(rows)) {
              const row = rows[id];
              if (((row && row.retainedBy && row.retainedBy.mainView) || 0) > 0) return id;
            }
          }
        } catch (e) { /* fall through */ }
        for (const store of [sessions && sessions.currentProvideInfo, sessions && sessions.selection, sessions && sessions.list]) {
          const s = snap(store);
          const direct = (s && s.sessionId) || (s && s.current && s.current.sessionId);
          if (typeof direct === 'string') return direct;
        }
      } catch (e) { /* ignore */ }
      return undefined;
    }

    /** 解包 Typert 的 {ok, value} 外壳；失败时抛错。 */
    function unwrap(res) {
      if (res && typeof res === 'object' && 'ok' in res) {
        if (res.ok === false) {
          const e = res.error || {};
          throw new Error((e.code || 'remote-error') + ': ' + (e.message || JSON.stringify(e)));
        }
        return res.value;
      }
      return res;
    }

    const inject = ['slots', 'locale', 'remote', 'sessions', 'layout'];

    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, COPY), 'dsh-skill-runner: dictionaries');

      function Panel() {
        const [all, setAll] = useState(null);
        const [err, setErr] = useState('');
        const [q, setQ] = useState('');
        const [picked, setPicked] = useState(null);
        const [task, setTask] = useState('');
        const [note, setNote] = useState('');

        useEffect(() => {
          let alive = true;
          (async () => {
            try {
              const remote = safeGet(ctx, 'remote.skillsViewer');
              if (!remote || typeof remote.list !== 'function') {
                if (alive) { setAll([]); setErr('技能服务未就绪：需要先加载 dsh-skill-mcp-panel 插件'); }
                return;
              }
              const sessionId = findSessionId(ctx);
              const res = await remote.list(sessionId);
              const value = unwrap(res);
              const items = (value && value.skills) || [];
              if (alive) {
                setAll(items.map((s) => ({
                  name: String(s.name),
                  desc: SKILL_ZH[String(s.name)] || String(s.description || ''),
                  manual: s.modelInvocable === false,
                })));
              }
            } catch (e) {
              if (alive) { setErr(String((e && e.message) || e)); setAll([]); }
            }
          })();
          return () => { alive = false; };
        }, []);

        const grouped = useMemo(() => {
          const v = q.trim().toLowerCase();
          const rows = (all || []).filter((s) => v === '' || s.name.toLowerCase().includes(v) || s.desc.toLowerCase().includes(v));
          const map = new Map();
          for (const s of rows) {
            const k = catOf(s.name);
            if (!map.has(k)) map.set(k, []);
            map.get(k).push(s);
          }
          for (const arr of map.values()) arr.sort((a, b) => a.name.localeCompare(b.name));
          return Array.from(map.entries());
        }, [all, q]);

        const run = async () => {
          if (picked === null) return;
          setNote('');
          const remote = safeGet(ctx, 'remote.commands');
          if (!remote || typeof remote.execute !== 'function') { setNote('命令服务未就绪'); return; }
          const sessionId = findSessionId(ctx);
          if (sessionId === undefined) { setNote(COPY.en.noSession); return; }
          const line = task.trim() === '' ? '/run ' + picked : '/run ' + picked + ' ' + task.trim();
          try {
            const r = await remote.execute(sessionId, line, []);
            if (r && r.ok === false) throw new Error((r.error && r.error.message) || 'execute failed');
            setNote(COPY.en.sent + '：' + picked);
            setTask('');
          } catch (e) {
            setNote(String((e && e.message) || e));
          }
        };

        try {
          const nodes = [
            h('div', { key: 'head', style: S.head },
              h('h1', { style: S.title }, COPY.en.title),
              h('span', { style: S.hint }, all ? (all.length + ' ' + COPY.en.total + ' · ' + COPY.en.hint) : COPY.en.hint)),
            h('input', { key: 'q', style: S.input, placeholder: COPY.en.search, value: q, onChange: (e) => setQ(e.target.value) }),
          ];

          if (picked !== null) {
            nodes.push(h('div', { key: 'pick', style: S.box },
              h('div', { style: { fontSize: 12.5 } }, COPY.en.pick + '：' + picked),
              h('input', {
                style: S.input,
                placeholder: COPY.en.task,
                value: task,
                onChange: (e) => setTask(e.target.value),
                onKeyDown: (e) => { if (e.key === 'Enter') run(); },
              }),
              h('div', { style: S.row },
                h('button', { style: S.btn, onClick: run }, COPY.en.run),
                h('button', { style: S.ghost, onClick: () => { setPicked(null); setNote(''); } }, '×'))));
          }

          if (note !== '') nodes.push(h('div', { key: 'note', style: S.note }, note));

          const body = [];
          if (all === null) body.push(h('div', { key: 'loading', style: S.note }, COPY.en.loading));
          if (err !== '') body.push(h('div', { key: 'err', style: S.note }, COPY.en.failed + '：' + err));
          if (all !== null && all.length > 0 && grouped.length === 0) body.push(h('div', { key: 'empty', style: S.note }, COPY.en.empty));

          for (const [label, items] of grouped) {
            const cc = catColor(label);
            body.push(h('div', { key: label + '-cat', style: S.cat },
              h('span', { style: Object.assign({}, S.catDot, { background: cc }) }),
              h('span', { style: { color: cc, fontWeight: 600 } }, label),
              h('span', { style: { opacity: 0.45 } }, '· ' + items.length)));
            for (const s of items) {
              body.push(h('div', {
                key: s.name,
                style: Object.assign({}, S.card, { borderLeft: '2px solid ' + cc },
                  picked === s.name ? { background: 'var(--dsw-alias-bg-layer-2, #1e2127)' } : {}),
                onClick: () => { setPicked(s.name); setNote(''); },
                onMouseEnter: (e) => { e.currentTarget.style.background = 'var(--dsw-alias-bg-layer-2, #1e2127)'; },
                onMouseLeave: (e) => { if (picked !== s.name) e.currentTarget.style.background = 'transparent'; },
              },
                h('span', { style: s.manual ? S.nameManual : S.name }, s.name + (s.manual ? '  (手动)' : '')),
                s.desc !== '' ? h('span', { style: S.desc }, s.desc.slice(0, 160)) : null));
            }
          }

          nodes.push(h('div', { key: 'list', style: S.list }, body));
          return h('div', { style: S.wrap }, nodes);
        } catch (e) {
          return h('div', { style: S.wrap },
            h('h1', { style: S.title }, COPY.en.title),
            h('div', { style: S.note }, '界面渲染出错：' + String((e && e.message) || e)));
        }
      }

      ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
        name: 'sidebar.panellist',
        id: PANEL_ID,
        order: 2,
        label: () => COPY.en.nav,
        locale: NS,
      }, () => h('span', { style: { fontSize: 14 } }, '⚡')));

      ctx.slots.inject('main', () => ctx.slots.register({
        name: 'main',
        key: PANEL_ID,
        locale: NS,
      }, Panel));
    }

    return { NS, apply, inject };
  },
});