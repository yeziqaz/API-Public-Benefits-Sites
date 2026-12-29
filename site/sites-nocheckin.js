/* =========================================================
 * 无签到站数据（仅有试吃，无签到）
 * ---------------------------------------------------------
 * 新增 / 修改站子只改这个文件；字段说明见 sites.js 顶部注释。
 * ========================================================= */

const SITES_NOCHECKIN = [
  {
    name: '芙卡卡',
    category: 'nocheckin',
    condition: '',
    link: 'https://api.fuka.win/sign-up?aff=9Vlt',
    scope: '适合 airp',
    models: '龙舌兰和百香果系列模型等，龙舌兰的 gemini3.1 好吃',
    quota: '无签到，仅有试吃（100 或 150 点，具体额度待确认）',
    note: '个人比较喜欢吃龙舌兰和百香果系列模型，特别是龙舌兰的 gemini3.1 好吃',
    status: 'ok',
  },
  {
    name: '小力孩',
    category: 'nocheckin',
    condition: '',
    link: 'https://ygxnhzy.cn/register?invite_code=NB9EX3XQ',
    scope: '日常聊天 + Coding（可一键接入多种客户端）',
    models: '模型类型比较全，涵盖生图、生视频类；DeepSeek V4.1 flash 免费开放，无需积分调用',
    quota: '个人每日 500 万 Token + 每日共享池 1000 万 Token，每日可重置 3 次',
    note: '很推荐；有代码模型也有文游专用模型',
    status: 'ok',
  },

  {
    name: '布丁熊',
    category: 'nocheckin',
    condition: '',
    link: 'https://ai.hyperx.one/sign-up?aff=Fnzy',
    models: '模型虽然比较少，但是全，DeepSeek / claude / gpt / gemini / glm 等，有太子可吃',
    quota: '不可签到，注册送 0.5 币',
    note: '参考：gemini0.03/次',
    status: 'ok',
  },

  {
    name: 'AnAn',
    category: 'nocheckin',
    condition: '',
    link: 'https://api.waianan.com/sign-up?aff=4I00',
    models: '薄甲 3.8 免费',
    quota: '注册送 0.5，无签到',
    note: '很好吃，没注册的可以先注册着',
    warn: '11 月 26 日中午 12:00 已停止注册',
    status: 'closed',
    statusText: '已停止注册',
  },

  {
    name: 'sta1n',
    category: 'nocheckin',
    condition: '',
    link: 'https://cdn.sta1n.cn/sign-up?aff=Dwor',
    quota: '试吃 30 币',
    note: '瓜比较多',
    status: 'ok',
  },

  {
    name: '卡皮巴拉',
    category: 'nocheckin',
    condition: '',
    link: 'https://kapibala.asia/sign-up?aff=uBiO',
    quota: '注册送 2，已取消签到',
    status: 'ok',
  },

  {
    name: '长春叙',
    category: 'nocheckin',
    condition: '',
    link: 'https://changchunxu.si/sign-up?aff=nS1O',
    scope: '日常聊天 + Coding',
    models: 'Gemini / Claude / DeepSeek / Kimi 等',
    quota: '注册送 4.5 额度，已取消签到',
    status: 'ok',
  },

  {
    name: 'EazyData',
    category: 'nocheckin',
    condition: '',
    link: 'https://eazydata.org/sign-up?aff=u9aA',
    quota: '注册送 100 额度（10 主钱包 + 90 副）；无签到，但有每日抽奖',
    status: 'ok',
  },

  {
    name: '芋头饭',
    category: 'nocheckin',
    condition: '',
    link: 'https://api2.yutou.fun/sign-up?aff=1cSH',
    quota: '注册送 150 站内额度（1 比 100），无签到',
    note: '限时开放注册：11 月 30 日 17:00 ～ 12 月 2 日 23:59（已结束）\n参考：gemini-4h / 3.8flash 一次 4，小克 35 一次',
    status: 'closed',
    statusText: '限时开注已结束',
  },

  {
    name: '角色ai',
    category: 'nocheckin',
    condition: '',
    link: 'https://27api.com/register?aff=NVS4HLJ3S837',
    quota: '注册进群送 3.5r（群号 1136548320）',
    note: '有一分克和一分哈基米可以爽吃，站内有多角色卡以及角色 agent',
    status: 'ok',
  },

  {
    name: 'castorice',
    category: 'nocheckin',
    condition: '',
    link: 'https://castorice.shop/sign-up?aff=e31g',
    quota: '无签到，也无试吃',
    status: 'ok',
  },

  {
    name: '一枝春',
    category: 'nocheckin',
    condition: '',
    link: 'https://yizhichun.online/register?aff=WYATWF3CN364',
    quota: '无签到，绑定送 2 额度',
    register: '进群 1127296762 绑定后送 2 额度',
    status: 'ok',
  },

  {
    name: 'dsh',
    category: 'nocheckin',
    condition: '',
    link: 'https://dshapi.icu/register?aff=3X6CS4Y9LLLD',
    scope: '可当 Coding 用',
    models: '国模',
    quota: '无签到，送 0.1（1000 万 token）',
    status: 'ok',
  },

  {
    name: '芝士',
    category: 'nocheckin',
    condition: '',
    link: 'https://zh1shi.top/register?aff=XHCK32YGE2VQ',
    quota: '注册送 100 额度（10 比 1），无签到',
    status: 'ok',
  },

  {
    name: '51',
    category: 'nocheckin',
    condition: '',
    link: 'https://51ai.io/register?aff=RKY89T7HJPSF',
    scope: '适合酒馆新手',
    quota: '注册送 3，无签到',
    note: '新站子，提供详细教学和帮助',
    status: 'ok',
  },

  {
    name: 'A6Api',
    category: 'nocheckin',
    condition: '',
    link: 'https://a6api.ai/?auth=register&aff=dRIQ',
    models: '模型非常多（3000+ 个），渠道多',
    quota: '注册送 0.1 额度，无签到\n参考价格：3.8flash 0.02、4h 0.09、小克最低 0.0015',
    status: 'ok',
  },

  {
    name: 'moyuu',
    category: 'nocheckin',
    condition: '',
    link: 'https://moyuu.cc/sign-up?aff=O9hG',
    scope: '代码站',
    quota: '注册送 0.36，无签到',
    status: 'ok',
  },

  {
    name: '雍和',
    category: 'nocheckin',
    condition: '',
    link: 'https://a.12300.top/register?aff=W63JW874ZZQD',
    models: '只有国模：GLM / DeepSeek / Kimi',
    quota: '注册送 100；邀请 1 个好友自动到账 10 余额',
    register: '官方 QQ 群 746665061',
    note: '只有国模，额度可以囤着慢慢用',
    warn: '注册送 100 是限时活动，现已到期，实际赠送额度以站内为准',
    status: 'ok',
    checked: '2026-12-02',
  },

  {
    name: 'ekan8',
    category: 'nocheckin',
    condition: '',
    link: 'https://api.ekanw.com/sign-up?aff=zGW4',
    quota: '试吃 1，无签到',
    status: 'ok',
    checked: '2026-12-02',
  },

  {
    name: 'six',
    category: 'nocheckin',
    condition: '',
    link: 'https://api.sixai.cc/sign-up?aff=5EWb',
    quota: '注册送 0.5，无签到',
    status: 'ok',
    checked: '2026-12-09',
  },

  {
    name: '懒鱼',
    category: 'nocheckin',
    condition: '',
    link: 'https://lazyfish.vip/sign-up?aff=BI26',
    quota: '注册送 1，无签到',
    status: 'ok',
    checked: '2026-12-09',
  },

  {
    name: '呆呆鸟',
    category: 'nocheckin',
    condition: '',
    link: 'https://www.daibird.com/register/6360B090',
    quota: '注册送无门槛 1r 优惠券\n走邀请链接注册再送一张满 10-2 的券\n无签到',
    status: 'ok',
    checked: '2026-12-09',
  },

  {
    name: '生图小站',
    category: 'nocheckin',
    condition: '',
    link: 'https://llm.lyzm.xyz/sign-up?aff=ravH',
    scope: '生图专用站',
    models: '只有生图',
    quota: '注册送 10，能生图 5000 次，无签到',
    note: '专门用来生图，不跑聊天',
    status: 'ok',
    checked: '2026-12-04',
  },

  {
    name: '云彩',
    category: 'nocheckin',
    condition: '',
    link: 'https://yuncai.chat/sign-up?aff=UcrX',
    models: 'gemini-3.8-flash-抗截断 0.2 额度/次\ngemini-4-neon-抗截断 0.8 额度/次\ngemini-4-argon-抗截断 0.9 额度/次',
    quota: '无签到，注册送 10 额度（比例 1:1r）',
    register: '官方 QQ 群 1005183670',
    note: '主打抗截断模型',
    status: 'ok',
    checked: '2026-12-10',
  },

  {
    name: '富江',
    category: 'nocheckin',
    condition: '',
    link: 'https://富江.com/register?aff=5YEEML6A37V4',
    models: 'GPT + 国模，国模可破甲',
    quota: '注册无试吃\n12 月 15 号前邀请满 25 人，可解锁国模无限 token',
    note: '想冲国模无限 token 的话，注意 12 月 15 号这个截止时间',
    status: 'ok',
    checked: '2026-12-10',
  },

  {
    name: 'Liminality',
    category: 'nocheckin',
    condition: '',
    link: 'https://beizhi.dedyn.io/sign-up?aff=qqVy',
    models: '哈基米 3 系列（包括 3.8）0.02 额度一次',
    quota: '已取消签到，注册送约 0.5 额度\n额度改成 1 比 1，站内旧数值都要除以 100',
    note: '原来是 1 比 200（注册送 50、签到 100），现在改成 1 比 1，数字全部除以 100',
    status: 'ok',
    checked: '2026-12-12',
  },  
  {
    name: '硅基流动',
    category: 'nocheckin',
    condition: 'PC端实名认证',
    link: 'https://cloud.siliconflow.cn/i/R9ROBqfm',
    quota: '新用户注册实名共 ¥32 代金券\n认证专享礼 ¥16 活动中心手动领取 + 邀请券 ¥16 自动到账\n活动至 2026-12-31，到期后可移除；链接含邀请链接',
    note: '官方活动公告（核验来源）：https://www.siliconflow.cn/developer-talk/od7wj9rr23p95uhihmhrombp',
    status: 'ok',
    checked: '2026-12-29',
  },
];
