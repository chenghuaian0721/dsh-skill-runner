export const name = 'dsh-skill-runner';

export const inject = ['commands'];

/**
 * /run <skill> [task]
 *
 * 把一个技能用起来。面板点卡片 → remote.commands.execute → 这里 → agent.followup
 * 投一条普通的用户消息，模型看到后自己载入那个技能。
 *
 * 不碰 composer、不直接调模型：只往会话里放一条消息，行为与手打一致。
 */
export function apply(ctx) {
  ctx.inject(['commands'], (commandCtx) => {
    commandCtx.commands.register({
      name: 'run',
      description: 'Run a skill by name: /run <skill> [task]',
      input: { hint: '<skill> [task]' },
      handler: async ({ agent, rawInput }) => {
        const text = String(rawInput ?? '').trim();
        if (text === '') {
          return { kind: 'error', text: '用法：/run <skill 名> [任务描述]' };
        }
        const space = text.search(/\s/);
        const skill = space === -1 ? text : text.slice(0, space);
        const task = space === -1 ? '' : text.slice(space + 1).trim();

        if (!agent || typeof agent.followup !== 'function') {
          return { kind: 'error', text: '当前会话没有可投递的 agent（需要是一个已打开的会话）。' };
        }

        const body = task === ''
          ? `请使用 \`/skill ${skill}\` 载入「${skill}」这个技能，然后按它的指引处理我接下来的任务。`
          : `请使用 \`/skill ${skill}\` 载入「${skill}」这个技能，然后用它处理这个任务：\n\n${task}`;

        try {
          agent.followup({
            id: `dsh-skill-runner-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            role: 'user',
            content: [{ type: 'text', text: body }],
            source: { kind: 'dsh-skill-runner', form: 'notice', summary: `run ${skill}` },
          });
        } catch (error) {
          return { kind: 'error', text: `投递失败：${error?.message ?? String(error)}` };
        }

        return { kind: 'success', text: `已投递：${skill}` };
      },
    });
  });
}
