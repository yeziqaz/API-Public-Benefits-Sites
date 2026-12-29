/* =========================================================
 * Coding 站数据（仅 Coding 专用）
 * ---------------------------------------------------------
 * 新增 / 修改站子只改这个文件；字段说明见 sites.js 顶部注释。
 * ========================================================= */

const SITES_CODING = [
  {
    name: 'Axis ai',
    category: 'coding',
    condition: '',
    link: 'https://ai.onyxaxis.org/register?invite=8KQ5C724',
    scope: '纯公益 Coding 站子，只允许 Coding；禁止 NSFW、禁止 airp、禁止接入酒馆等',
    models: '一般会有 claude / gpt / DeepSeek / gemini 等，但是并不一定，会波动；使用时要关注模型可用性',
    note: '响应较慢，适用于夜猫子作息颠倒的人',
    warn: '貌似识图功能被阉割了',
    status: 'ok',
  },
  {
    name: 'AnyRouter',
    category: 'coding',
    condition: '',
    link: 'https://anyrouter.top/register?aff=j0lk',
    scope: '可接入所有智能体客户端（支持多种格式）',
    models: 'Claude 系列、GPT 系列',
    quota: '注册 150+，每日签到 25',
    register: 'GitHub / edu 邮箱（强推所有有学生邮箱、能够注册的去注册，即使现在可能用不到 coding 也可以先去注册一下，纯公益，真的很推荐）',
    note: '纯公益,真的很推荐',
    warn: '需要魔法；由于站子人太多，基本上只有月初可以 roll 出来，最多到月中，月底就不太行了',
    status: 'ok',
  },
  {
    name: 'ShareChat',
    category: 'coding',
    condition: '',
    link: 'https://new.sharedchat.cc/list/#/register?i=TgQc3',
    scope: '只支持接入 Codex',
    models: 'GPT-5.6 sol',
    quota: '签到额度当日有效，每 3h 轮换恢复',
    register: 'QQ 邮箱',
    note: '用量受全站和 3h 窗口限制',
    status: 'ok',
  },
  {
    name: 'runcomputer',
    category: 'coding',
    condition: '',
    link: 'https://runcomputer.id/a/85238',
    scope: 'Coding',
    quota: '无签到，无试吃',
    note: '站内类似网关',
    status: 'ok',
    checked: '2026-12-29',
  },
];
