/* =========================================================
 * 纯公益站数据（无充值入口，仅签到 / 邀新获取额度）
 * ---------------------------------------------------------
 * 新增 / 修改站子只改这个文件；字段说明见 sites.js 顶部注释。
 * ========================================================= */

const SITES_PURE = [
  {
    name: 'ArityFlow',
    category: 'pure',
    condition: '',
    link: 'https://www.arityflow.top/',
    linkText: '前往站点（注册时填邀请码）',
    inviteCode: '7FWR96ZJ',
    scope: '公开注册每日限 50 人，零点刷新',
    warn: '每日名额 50 人，零点刷新人数，拼手速',
    status: 'ok',
  },
  {
    name: '27API',
    category: 'pure',
    condition: '',
    link: 'https://27api.com/register?aff=NVS4HLJ3S837',
    quota: '微信小程序看广告得额度，每条广告 10，每天能看 15 次',
    note: '公益站',
    status: 'ok',
  },
  {
    name: 'hiyo',
    category: 'pure',
    condition: '',
    link: 'https://free.hiyo.top/register?aff=YFZEEMXJNKR6',
    models: '只有 GPT 模型',
    quota: '注册送 5，签到 3',
    register: 'GitHub 注册',
    note: '免费代码站，无充值入口',
    status: 'ok',
    checked: '2026-12-01',
  },
  {
    name: '77625路由',
    category: 'pure',
    condition: '',
    link: '',
    quota: '签到固定 20000 积分',
    register: '官方 QQ 群 1139452851',
    note: '公益站',
    warn: '避雷：站子有瓜，自行判断',
    status: 'closed',
    statusText: '未开注册',
  },
  {
    name: 'api福利站',
    category: 'pure',
    condition: '',
    link: 'https://apixu.online/register?aff=XK4DCDXB5P2U',
    models: '只有 GPT6.2sol',
    note: '公益站',
    status: 'ok',
    checked: '2026-12-30',
  },
];
