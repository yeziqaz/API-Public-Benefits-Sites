/* =========================================================
 * 公告数据
 * ---------------------------------------------------------
 * 需要发公告时，在这里按下面的格式追加一条即可：
 *
 *   {
 *     id: '20261103_01',            // 唯一标识，改了才算是新公告（会重新出现红点）
 *     date: '2026-11-03',           // 发布日期
 *     title: '公告标题',             // 标题
 *     content: '公告内容，可用 <br> <strong> <a href="...">',  // 内容
 *     type: 'notice'                // newsite 新站点 / update 更新 / notice 通知
 *   }
 *
 * 注意：
 * - 公告不会自动弹出，有未读公告时右上角铃铛显示红点。
 * - 数组顺序 = 页面显示顺序，最新的公告写在最前面（数组第一项）。
 * - 同一天有多条更新时，不要拆成多条，统一写进当天那一条里（用 <br><br> 分隔）。
 * ========================================================= */

const ANNOUNCEMENTS = [
  {
    id: '20261231_01',
    date: '2026-12-31',
    title: '新增签到站：猫猫',
    content: '<strong>✅ 新增签到站：猫猫</strong><br>' +
      '试吃 <strong>1</strong>；有签到，<strong>签到集齐一组卡给积分</strong>。<br>' +
      '参考价格：4c4a <strong>6 积分（0.06）/次</strong>、3.1p <strong>4.2 积分（0.042）/次</strong>、3.8 <strong>1.5 积分（0.015）/次</strong>。<br>' +
      '<a href="https://maomaochat.com/?aff=6Qw6" target="_blank" rel="noopener">https://maomaochat.com/?aff=6Qw6</a>',
    type: 'newsite',
  },
  {
    id: '20261230_01',
    date: '2026-12-30',
    title: '新增签到站咱喵、纯公益站 api福利站；卡皮巴拉换网址',
    content: '<strong>✅ 新增签到站：咱喵</strong><br>' +
      '试吃 <strong>1.5</strong>，加群再 +<strong>0.2</strong>；有签到，<strong>连签 7 天 +0.43</strong>。<br>' +
      '<a href="https://ai.zmeowo.com/sign-up?aff=wQbO" target="_blank" rel="noopener">https://ai.zmeowo.com/sign-up?aff=wQbO</a><br><br>' +
      '<strong>✅ 新增纯公益站：api福利站</strong><br>' +
      '公益站，<strong>只有 GPT6.2sol</strong>。<br>' +
      '<a href="https://apixu.online/register?aff=XK4DCDXB5P2U" target="_blank" rel="noopener">https://apixu.online/register?aff=XK4DCDXB5P2U</a><br><br>' +
      '<strong>📝 卡皮巴拉换网址</strong><br>' +
      '站点从 <code>kapibala.asia</code> 换成 <code>api.kapibala.io</code>，注册链接跟着换成：<br>' +
      '<a href="https://api.kapibala.io/sign-up?aff=uBiO" target="_blank" rel="noopener">https://api.kapibala.io/sign-up?aff=uBiO</a>',
    type: 'newsite',
  },
  {
    id: '20261229_01',
    date: '2026-12-29',
    title: '新增无签到站 1route、Coding 站 runcomputer；移除站子：晚晚舟',
    content: '<strong>✅ 新增无签到站：1route</strong><br>' +
      '注册送 <strong>0.2 额度</strong>，<strong>无签到</strong>。<br>' +
      '模型很全，都是<strong>按量计费</strong>；貌似是好几个站子的上游。<br>' +
      '<a href="https://www.1route.dev/register?aff=ENYPLGBJ5P5K" target="_blank" rel="noopener">https://www.1route.dev/register?aff=ENYPLGBJ5P5K</a><br><br>' +
      '<strong>✅ 新增 Coding 站：runcomputer</strong><br>' +
      '编程站，<strong>无签到、无试吃</strong>，站内类似网关。<br>' +
      '<a href="https://runcomputer.id/a/85238" target="_blank" rel="noopener">https://runcomputer.id/a/85238</a><br><br>' +
      '<strong>📝 移除站子：晚晚舟（不推荐）</strong><br>' +
      '已取消推荐，站子信息和邀请链接都从合集里撤下，记入「<strong>已移除</strong>」区块，不建议再充值或继续使用。',
    type: 'update',
  },
  {
    id: '20261213_01',
    date: '2026-12-13',
    title: '新增签到站：1gg',
    content: '<strong>✅ 新增签到站：1gg</strong><br>' +
      '新站子，注册试吃 <strong>5 额度</strong>（约 5 元）；进群再领 <strong>1 额度</strong>，群号 <code>1055771781</code>。<br>' +
      '侧边有每日签到，签到积分递增，<strong>100 积分 = 1 元</strong>。<br>' +
      '现在还能参与抽奖拿 <strong>5 额度</strong>，全场 0.03。<br>' +
      '<a href="https://1ggai.top/register?aff=XB4VQ6L34T2C" target="_blank" rel="noopener">https://1ggai.top/register?aff=XB4VQ6L34T2C</a>',
    type: 'newsite',
  },
  {
    id: '20261212_01',
    date: '2026-12-12',
    title: '茉莉冰茶换网址；新增签到站 语渡；Liminality 取消签到；移除 路明非',
    content: '<strong>📝 茉莉冰茶换网址</strong><br>' +
      '站点从 http://45.205.31.214 换成了 <a href="https://b.molibingcha.xyz" target="_blank" rel="noopener">https://b.molibingcha.xyz</a>，注册链接跟着换成：<br>' +
      '<a href="https://b.molibingcha.xyz/sign-up?aff=6Bxk" target="_blank" rel="noopener">https://b.molibingcha.xyz/sign-up?aff=6Bxk</a><br><br>' +
      '<strong>✅ 新增签到站：语渡</strong><br>' +
      '注册送 <strong>5</strong>；<strong>进群再加 10 额度</strong>（比例 1:10），有签到。<br>' +
      '<a href="https://yuduapi.com/sign-up?aff=2S13" target="_blank" rel="noopener">https://yuduapi.com/sign-up?aff=2S13</a><br><br>' +
      '<strong>📝 Liminality 取消签到</strong><br>' +
      '站子取消签到了，已从签到站挪到无签到站；额度比例改成 <strong>1 比 1</strong>，站内旧数值都要除以 100（原来注册送 50、签到 100，现在是注册送约 0.5）。<br>' +
      '<a href="https://beizhi.dedyn.io/sign-up?aff=qqVy" target="_blank" rel="noopener">https://beizhi.dedyn.io/sign-up?aff=qqVy</a><br><br>' +
      '<strong>📝 移除站子：路明非</strong><br>' +
      '已取消推荐，站子信息从合集里撤下，记入「已移除」区块，不建议再充值或继续使用。',
    type: 'update',
  },
  {
    id: '20261210_01',
    date: '2026-12-10',
    title: '新增签到站 bazi / 方舟 / 溯星 / 千幻 / 艾莉丝 / 十二月 / 银杏；新增无签到站 云彩 / 富江；初雪签到条件调整',
    content: '<strong>✅ 新增签到站：bazi（有条件签到）</strong><br>' +
      '注册送 <strong>10 额度</strong>（比例 1:10），有签到；<strong>要充满 10r 才能开启签到</strong>。<br>' +
      '注册要先<strong>答对 5 道小学数学题</strong>，答不过就注册不了。<br>' +
      '<a href="https://api.baziapi.xyz/?aff=ymW6" target="_blank" rel="noopener">https://api.baziapi.xyz/?aff=ymW6</a><br><br>' +
      '<strong>✅ 新增签到站：方舟（有条件签到）</strong><br>' +
      '无试吃；<strong>邀请 5 人或充值 5r 才能签到</strong>。<br>' +
      '进群绑定还能领一个 <strong>GPT6.1 的 2500 万订阅包</strong>。<br>' +
      '<a href="https://arcabox.org/register?aff=YBTRNP34XR5J" target="_blank" rel="noopener">https://arcabox.org/register?aff=YBTRNP34XR5J</a><br><br>' +
      '<strong>✅ 新增签到站：溯星（有条件签到）</strong><br>' +
      '试吃 1，走邀请再 +0.5，共 <strong>1.5</strong>；签到 0.01～0.2。<br>' +
      '<strong>需要进群 <code>521243702</code> 绑定后</strong>才能领试吃和签到。参考价格：3.8 是 0.015、太子 0.14。<br>' +
      '邀请码：<code>VGJw</code><br>' +
      '<a href="https://sxhh.online/sign-up?aff=VGJw" target="_blank" rel="noopener">https://sxhh.online/sign-up?aff=VGJw</a><br><br>' +
      '<strong>✅ 新增签到站：千幻</strong><br>' +
      '签到 <strong>20 积分</strong>（比例 1:100），是生图 / 生视频的站子。<br>' +
      '<a href="https://qianhuan.net/register?ref=YWZYRMF2" target="_blank" rel="noopener">https://qianhuan.net/register?ref=YWZYRMF2</a><br><br>' +
      '<strong>✅ 新增签到站：艾莉丝（有条件签到）</strong><br>' +
      '进群绑定送试吃 <strong>20</strong>（比例 1:10）；<strong>每日在群内签到</strong>，签到 1～2 额度。<br>' +
      '参考价格：太子 1.6 额度、3.8 是 0.16 额度。<br>' +
      '群号：<code>1043654459</code><br>' +
      '<a href="https://api.ailisi.uk/sign-up?aff=goxF" target="_blank" rel="noopener">https://api.ailisi.uk/sign-up?aff=goxF</a><br><br>' +
      '<strong>✅ 新增无签到站：云彩</strong><br>' +
      '无签到，注册送 <strong>10 额度</strong>（1 额度约 1r），官方 QQ 群 <code>1005183670</code>。<br>' +
      '主打<strong>抗截断模型</strong>：gemini-3.8-flash-抗截断 0.2 额度/次、gemini-4-neon-抗截断 0.8 额度/次、gemini-4-argon-抗截断 0.9 额度/次。<br>' +
      '<a href="https://yuncai.chat/sign-up?aff=UcrX" target="_blank" rel="noopener">https://yuncai.chat/sign-up?aff=UcrX</a><br><br>' +
      '<strong>✅ 新增签到站：十二月（有条件签到）</strong><br>' +
      '注册送 <strong>0.5 额度</strong>；<strong>充值后可开签到</strong>。<br>' +
      '<a href="https://shieryue.org/sign-up?aff=oQT6" target="_blank" rel="noopener">https://shieryue.org/sign-up?aff=oQT6</a><br><br>' +
      '<strong>✅ 新增无签到站：富江</strong><br>' +
      '注册无试吃，无签到；<strong>GPT + 国模，国模可破甲</strong>。<br>' +
      '<strong>12 月 15 号前邀请满 25 人</strong>，可解锁国模无限 token。<br>' +
      '<a href="https://富江.com/register?aff=5YEEML6A37V4" target="_blank" rel="noopener">https://富江.com/register?aff=5YEEML6A37V4</a><br><br>' +
      '<strong>📝 初雪签到条件调整</strong><br>' +
      '签到改为<strong>充值任意金额</strong>就能开启；注册送 2.5（刚签到是 0.49），开业福利 4a / 3.8flash 0.08。<br>' +
      '<a href="https://thefirstsnow.net/sign-up?aff=i0Y7" target="_blank" rel="noopener">https://thefirstsnow.net/sign-up?aff=i0Y7</a><br><br>' +
      '<strong>✅ 新增签到站：银杏</strong><br>' +
      '注册送 <strong>2</strong>，有签到；<strong>双十二有双倍充值活动</strong>。<br>' +
      '<a href="https://open.taikoapi.com/sign-up?aff=rJqL" target="_blank" rel="noopener">https://open.taikoapi.com/sign-up?aff=rJqL</a>',
    type: 'newsite',
  },
  {
    id: '20261209_01',
    date: '2026-12-09',
    title: '新增签到站 superfast / Liminality / 梦语；新增无签到站 six / 呆呆鸟 / 懒鱼',
    content: '<strong>✅ 新增签到站：superfast（有条件签到）</strong><br>' +
      '注册送 1；<strong>累计实付充值满 ¥100 才能解锁签到</strong>，签到每日可领 <strong>$0.05 ～ $0.30</strong> 站内 API 额度。<br>' +
      '这两天有<strong>抽奖</strong>，另外还有<strong>哈基米限免分组</strong>。<br>' +
      '官方 QQ 群：<code>1107936273</code><br>' +
      '<a href="https://api.sfapi.de/register?aff=KURF2VEULGAP" target="_blank" rel="noopener">https://api.sfapi.de/register?aff=KURF2VEULGAP</a><br><br>' +
      '<strong>✅ 新增签到站：Liminality</strong><br>' +
      '注册送 50 额度（0.25），签到最高可得 <strong>100 额度</strong>；哈基米 3 系列（包括 3.8）都是 <strong>2 额度一次</strong>。<br>' +
      '<a href="https://beizhi.dedyn.io/sign-up?aff=qqVy" target="_blank" rel="noopener">https://beizhi.dedyn.io/sign-up?aff=qqVy</a><br><br>' +
      '<strong>✅ 新增签到站：梦语</strong><br>' +
      '注册送 1，有签到。<br>' +
      '<a href="https://yumetalk.cloud/sign-up?aff=u98B" target="_blank" rel="noopener">https://yumetalk.cloud/sign-up?aff=u98B</a><br><br>' +
      '<strong>✅ 新增无签到站：six</strong><br>' +
      '注册送 0.5，无签到。<br>' +
      '<a href="https://api.sixai.cc/sign-up?aff=5EWb" target="_blank" rel="noopener">https://api.sixai.cc/sign-up?aff=5EWb</a><br><br>' +
      '<strong>✅ 新增无签到站：懒鱼</strong><br>' +
      '注册送 1，无签到。<br>' +
      '<a href="https://lazyfish.vip/sign-up?aff=BI26" target="_blank" rel="noopener">https://lazyfish.vip/sign-up?aff=BI26</a><br><br>' +
      '<strong>✅ 新增无签到站：呆呆鸟</strong><br>' +
      '注册送无门槛 <strong>1r</strong> 优惠券，走邀请链接注册再送一张<strong>满 10-2</strong> 的券；无签到。<br>' +
      '<a href="https://www.daibird.com/register/6360B090" target="_blank" rel="noopener">https://www.daibird.com/register/6360B090</a>',
    type: 'newsite',
  },
  {
    id: '20261208_01',
    date: '2026-12-08',
    title: '新增签到站：不是药神',
    content: '<strong>✅ 新增签到站：不是药神</strong><br>' +
      '试吃 2，进群再加 10；签到<strong>每日递增</strong>：第一天 0.1、第二天 0.2、第三天 0.3，依次累加。<br>' +
      '群号 <code>237079777</code>，邀请码 <code>ALH2EQ6MKR9Q</code>。<br>' +
      '<a href="https://notyaoshen.com/register?aff=ALH2EQ6MKR9Q" target="_blank" rel="noopener">https://notyaoshen.com/register?aff=ALH2EQ6MKR9Q</a>',
    type: 'newsite',
  },
  {
    id: '20261207_01',
    date: '2026-12-07',
    title: '新增签到站：bunana（不拿拿）、悦阁',
    content: '<strong>✅ 新增签到站：bunana（不拿拿）</strong><br>' +
      '试吃 1.5，签到 0.01～0.5。<br>' +
      '<a href="https://bananacode.online/sign-up?aff=7D2A" target="_blank" rel="noopener">https://bananacode.online/sign-up?aff=7D2A</a><br><br>' +
      '<strong>✅ 新增签到站：悦阁</strong><br>' +
      '试吃 1，有签到；3.8 是 0.025 左右，4a 有 0.08 的，还有<strong>抗截断模型</strong>。<br>' +
      '<a href="https://cn.yuego.top/sign-up?aff=bSdL" target="_blank" rel="noopener">https://cn.yuego.top/sign-up?aff=bSdL</a>',
    type: 'newsite',
  },
  {
    id: '20261205_01',
    date: '2026-12-05',
    title: '新增签到站 伴伴 / 酒栈；kevo 开签到了（有条件签到）',
    content: '<strong>✅ 新增签到站：伴伴</strong><br>' +
      '注册送 0.2，有签到。<br>' +
      '<a href="https://api.banban.help/sign-up?aff=KN5S" target="_blank" rel="noopener">https://api.banban.help/sign-up?aff=KN5S</a><br><br>' +
      '<strong>✅ 新增签到站：酒栈（有条件签到）</strong><br>' +
      '注册试吃 2；<strong>当日调用满 10 次可签到</strong>。<br>' +
      '<a href="https://api.jiuzhan.top/sign-up?aff=DVZg" target="_blank" rel="noopener">https://api.jiuzhan.top/sign-up?aff=DVZg</a><br><br>' +
      '<strong>📝 kevo 开签到了（从无签到站改为签到站）</strong><br>' +
      '注册送 1，签到 0.1～2；<strong>签到有条件</strong>：充值 10 或当日调用满 20 次才能签。<br>' +
      '<a href="https://ai.xiaowumin.top/sign-up?aff=uGc9" target="_blank" rel="noopener">https://ai.xiaowumin.top/sign-up?aff=uGc9</a>',
    type: 'update',
  },
  {
    id: '20261204_01',
    date: '2026-12-04',
    title: '新增签到站 回声；新增无签到站 生图小站',
    content: '<strong>✅ 新增签到站：回声</strong><br>' +
      '走邀请链接注册并调用送 <strong>15</strong>，加群再送 <strong>5</strong>，签到 0.1 以上；站内还有抽奖。<br>' +
      '官方 QQ 群：<code>1138661745</code><br>' +
      '<a href="https://echoapi.net/sign-up?aff=ahH3" target="_blank" rel="noopener">https://echoapi.net/sign-up?aff=ahH3</a><br><br>' +
      '<strong>✅ 新增无签到站：生图小站</strong><br>' +
      '生图专用站，注册送 10，<strong>能生图 5000 次</strong>，无签到。<br>' +
      '<a href="https://llm.lyzm.xyz/sign-up?aff=ravH" target="_blank" rel="noopener">https://llm.lyzm.xyz/sign-up?aff=ravH</a>',
    type: 'newsite',
  },
  {
    id: '20261202_01',
    date: '2026-12-02',
    title: '新增 雍和 / ekan8 / 聚萌岛；双子星爆瓜提醒',
    content: '<strong>✅ 新增无签到站：雍和</strong><br>' +
      '注册送 <strong>100</strong>，邀请 1 个好友自动到账 <strong>10 余额</strong>；只有国模（GLM / DeepSeek / Kimi），额度可以囤着慢慢用。<br>' +
      '<strong>⚠️ 注册送 100 的活动倒计时 3 天后取消</strong>，想囤的趁早，邀请好友也还来得及。<br>' +
      '官方 QQ 群：<code>746665061</code><br>' +
      '<a href="https://a.12300.top/register?aff=W63JW874ZZQD" target="_blank" rel="noopener">https://a.12300.top/register?aff=W63JW874ZZQD</a><br><br>' +
      '<strong>✅ 新增无签到站：ekan8</strong><br>' +
      '试吃 1，无签到。<br>' +
      '<a href="https://api.ekanw.com/sign-up?aff=zGW4" target="_blank" rel="noopener">https://api.ekanw.com/sign-up?aff=zGW4</a><br><br>' +
      '<strong>✅ 新增签到站：聚萌岛</strong><br>' +
      '注册送 1，签到 0.1 左右；和聚梦是同一家的站子。<br>' +
      '<a href="https://jumengai.de5.net/sign-up?aff=BWOJ" target="_blank" rel="noopener">https://jumengai.de5.net/sign-up?aff=BWOJ</a><br><br>' +
      '<strong>⚠️ 双子星爆瓜</strong><br>' +
      '双子星今天出瓜了：主要是<strong>管理员方面的瓜</strong>，另外还有<strong>酒馆不兼容</strong>和<strong>福利相关</strong>的问题，站子目前也还是暂停注册状态，介意的先别碰。',
    type: 'update',
  },
  {
    id: '20261201_01',
    date: '2026-12-01',
    title: '新增纯公益站 hiyo；新增签到站 爱站（已取消签到限制）；初雪换域名',
    content: '<strong>✅ 新增纯公益站：hiyo</strong><br>' +
      '免费代码站，<strong>无充值入口</strong>，只有 GPT 模型；GitHub 注册，注册送 5，签到 3。<br>' +
      '<a href="https://free.hiyo.top/register?aff=YFZEEMXJNKR6" target="_blank" rel="noopener">https://free.hiyo.top/register?aff=YFZEEMXJNKR6</a><br><br>' +
      '<strong>✅ 新增签到站：爱站</strong><br>' +
      '进群领 1 试吃（群号 <code>383985872</code>）；签到 0.01～0.2，<strong>现在没有签到限制了</strong>，随时都能签。<br>' +
      '今晚要上 <strong>0.008 的 3.8f</strong> 和 <strong>0.03 的 4a</strong>，价格挺香。<br>' +
      '<a href="https://loveapi.fun/register?aff=3365B33PGZ3C" target="_blank" rel="noopener">https://loveapi.fun/register?aff=3365B33PGZ3C</a><br><br>' +
      '<strong>📝 初雪换域名</strong><br>' +
      '站点从 thefirstsnow.top 换成了 <a href="https://thefirstsnow.net" target="_blank" rel="noopener">https://thefirstsnow.net</a>，注册链接跟着换成：<br>' +
      '<a href="https://thefirstsnow.net/sign-up?aff=i0Y7" target="_blank" rel="noopener">https://thefirstsnow.net/sign-up?aff=i0Y7</a>',
    type: 'update',
  },
  {
    id: '20261130_01',
    date: '2026-11-30',
    title: '新增 星云智联 / RunToken / 奇异果 / moyuu；cccccc 改签到站；双子星暂停注册；芋头饭限时开注；ruachat 爆雷提醒',
    content: '<strong>✅ 新增签到站：星云智联</strong><br>' +
      '群内绑定每日机器人签到，有公益模型，每周还有群内抽奖。<br>' +
      '<a href="https://xinyunapi.cn/sign-up?aff=jRhH" target="_blank" rel="noopener">https://xinyunapi.cn/sign-up?aff=jRhH</a><br><br>' +
      '<strong>✅ 新增签到站：RunToken（焕新版）</strong><br>' +
      '注册送 0.5；签到 2～20，额度 1 比 1。<br>' +
      '<a href="https://www.runtoken.ai/sign-up?aff=1GZZ" target="_blank" rel="noopener">https://www.runtoken.ai/sign-up?aff=1GZZ</a><br><br>' +
      '<strong>✅ 新增签到站：奇异果（有条件签到）</strong><br>' +
      '进群领试吃 4（群号 <code>1136603252</code>）；昨日调用次数 ≥ 10 即可签到。<br>' +
      '<a href="https://www.qiyiguo.uk/sign-up?aff=qm6V" target="_blank" rel="noopener">https://www.qiyiguo.uk/sign-up?aff=qm6V</a><br><br>' +
      '<strong>✅ 新增无签到站：moyuu</strong><br>' +
      '注册送 0.36，无签到；是个代码站。<br>' +
      '<a href="https://moyuu.cc/sign-up?aff=O9hG" target="_blank" rel="noopener">https://moyuu.cc/sign-up?aff=O9hG</a><br><br>' +
      '<strong>📝 cccccc 改为签到站</strong><br>' +
      '现在有签到了：每日签到 0.1～0.2，连续签到 7 天奖励 $1，连续 30 天奖励 $5。已从无签到站挪到签到站。<br><br>' +
      '<strong>🔒 双子星暂停注册</strong><br>' +
      '双子星目前停止注册，等重新开放再去看。<br><br>' +
      '<strong>⏰ 芋头饭限时开放注册</strong><br>' +
      '开放时间：<strong>11 月 30 日下午 17:00 ～ 12 月 2 日 23:59</strong>。注册送 150 站内额度（1 比 100），想注册的抓紧。<br>' +
      '<a href="https://api2.yutou.fun/sign-up?aff=1cSH" target="_blank" rel="noopener">https://api2.yutou.fun/sign-up?aff=1cSH</a><br><br>' +
      '<strong>⚠️ ruachat 爆雷提醒</strong><br>' +
      'rua 拿爬虫二改 njj 的数据，还把 njj 放到了站子里，介意的慎用。',
    type: 'update',
  },
  {
    id: '20261128_01',
    date: '2026-11-28',
    title: '新增签到站 fox / 龙族；新增无签到站 ccccccc；星期五 / 大肘子暂停注册；星期五换域名；萨摩耶改站内签到',
    content: '<strong>✅ 新增签到站：fox</strong><br>' +
      '进群领试吃 5（群号 <code>1104376762</code>），每日签到 0.1。参考价格：克 0.15、太子 0.048，挺划算。<br>' +
      '<a href="https://api.foxapi.chat/sign-up?aff=hkVoiq" target="_blank" rel="noopener">https://api.foxapi.chat/sign-up?aff=hkVoiq</a><br><br>' +
      '<strong>✅ 新增签到站：龙族</strong><br>' +
      '注册送 1.6，有签到。<br>' +
      '<a href="https://api.dragonrajai.online/sign-up?aff=1yre" target="_blank" rel="noopener">https://api.dragonrajai.online/sign-up?aff=1yre</a><br><br>' +
      '<strong>✅ 新增无签到站：ccccccc</strong><br>' +
      '注册送 1r，无签到。群内福利好，群主经常在群里抽奖 / 聊天。<br>' +
      '聊天群 <code>1127936142</code>，通知群 <code>613833653</code>。<br>' +
      '<a href="https://cf.dzhsmartai.com/register?aff=Y58BK4G7AT6C" target="_blank" rel="noopener">https://cf.dzhsmartai.com/register?aff=Y58BK4G7AT6C</a><br><br>' +
      '<strong>🔒 星期五暂停注册，且换域名</strong><br>' +
      '目前关闭注册，站点网址换成 <a href="https://cn.fri5.top" target="_blank" rel="noopener">https://cn.fri5.top</a>，注册链接也跟着换成：<br>' +
      '<a href="https://cn.fri5.top/sign-up?aff=ho2r" target="_blank" rel="noopener">https://cn.fri5.top/sign-up?aff=ho2r</a><br><br>' +
      '<strong>🔒 大肘子暂停注册</strong><br>' +
      '目前关闭注册，等重新开放再去看。<br><br>' +
      '<strong>📝 萨摩耶改为站内签到</strong><br>' +
      '签到不用再去群里了，改成站内签到，需要先在站内绑定 QQ 邮箱。',
    type: 'update',
  },
  {
    id: '20261127_01',
    date: '2026-11-27',
    title: '幸运熊需要重新注册；新增签到站咕咕嘎',
    content: '<strong>📝 幸运熊需要重新注册</strong><br>' +
      '幸运熊网站崩了，之前的账号数据没了，需要重新注册。之前充过 / 有额度的，可以进群找管理员补，群号 <code>1045541629</code>。<br>' +
      '现在走邀请链接注册送试吃 2，有签到。<br>' +
      '<a href="https://lucky-bear.asia/sign-up?aff=kz58" target="_blank" rel="noopener">https://lucky-bear.asia/sign-up?aff=kz58</a><br><br>' +
      '<strong>✅ 新增签到站：咕咕嘎</strong><br>' +
      '注册送零额度，有签到：签到 $0.004 - $0.05，签到额度有效期 7 天，记得及时用。<br>' +
      '免费模型：glm-5.3-flash、deepseek-v4.1-flash，每天可用 100 次（仅限网页兑换内，共 400 次，128K 上下文）。参考价格：鹅 gemini-3.8-flash-ais 0.015/次。<br>' +
      '<a href="https://v2.aicode2api.cc/register?aff=SUFL2ZB2TCM5" target="_blank" rel="noopener">https://v2.aicode2api.cc/register?aff=SUFL2ZB2TCM5</a>',
    type: 'newsite',
  },
  {
    id: '20261126_01',
    date: '2026-11-26',
    title: '移除炉边酒馆（群已解散）',
    content: '<strong>📝 移除站子：炉边酒馆</strong><br>' +
      '炉边酒馆的群已经解散了，大概率是要跑路，已从合集中删除，不建议再充值或继续使用。<br>' +
      '<strong>⚠️ 提醒</strong>：充值前务必小额测试，别在来路不明的新站子里压太多钱。',
    type: 'update',
  },
  {
    id: '20261125_01',
    date: '2026-11-25',
    title: '移除 zooAPI；AnAn 明天中午 12:00 停止注册；nodex 暂停注册；新增签到站卡扣',
    content: '<strong>📝 移除站子：zooAPI</strong><br>' +
      'zooAPI 已从合集中删除，不再收录。<br><br>' +
      '<strong>⏰ AnAn 明天中午 12:00 停止注册</strong><br>' +
      '11 月 26 日中午 12:00 停止注册，很好吃，没注册的可以先注册着！<br>' +
      '<a href="https://api.waianan.com/sign-up?aff=4I00" target="_blank" rel="noopener">https://api.waianan.com/sign-up?aff=4I00</a><br><br>' +
      '<strong>🔒 nodex 暂停注册</strong><br>' +
      'nodex 目前暂停注册，等恢复后再看后续情况。<br><br>' +
      '<strong>✅ 新增签到站：卡扣（有条件签到）</strong><br>' +
      '注册赠送 0.36 元；需在电脑上第一次安装【卡扣AI 管家】客户端并注册登录，登录后使用 1 次 AI 服务（例如连接 Codex 后调用一次）可获得 5 元额度。<br>' +
      '签到：网页签到 0.15，客户端签到 0.3。<br>' +
      '<strong>⚠️ 注意</strong>：这家不能破限，剧情向 RP 可以。<br>' +
      '<a href="https://kakouai.com/register?aff=HGCT5SXZS2J6" target="_blank" rel="noopener">https://kakouai.com/register?aff=HGCT5SXZS2J6</a>',
    type: 'update',
  },
  {
    id: '20261124_01',
    date: '2026-11-24',
    title: '新增签到站 初雪 / 双子星 / 玖时',
    content: '<strong>✅ 新增签到站：初雪</strong><br>' +
      '注册送 2.5，有签到（刚签到是 0.49）。开业福利：4a / 3.8flash 0.08，新站子。<br>' +
      '<a href="https://thefirstsnow.top/sign-up?aff=i0Y7" target="_blank" rel="noopener">https://thefirstsnow.top/sign-up?aff=i0Y7</a><br><br>' +
      '<strong>✅ 新增签到站：双子星</strong><br>' +
      '注册送 30 额度 + 50 次模型使用（50 次 7 天内有效），每天登录送 5 次次数；只有哈基米（比例 1:10），有抗截断模型。参考价格：3.8 是 0.02、太子 0.4。<br>' +
      '<a href="https://www.onemodel8.com/register?invite=53441909" target="_blank" rel="noopener">https://www.onemodel8.com/register?invite=53441909</a><br><br>' +
      '<strong>✅ 新增签到站：玖时（有条件签到）</strong><br>' +
      '注册送 1，累计充值 2 可开签到。<br>' +
      '参考价格：4h 0.04、k克 0.195、3.8flash 0.038。<br>' +
      '<a href="https://api.jiushi.xin/register?aff=wjtg" target="_blank" rel="noopener">https://api.jiushi.xin/register?aff=wjtg</a>',
    type: 'newsite',
  },
  {
    id: '20261123_01',
    date: '2026-11-23',
    title: '新增无签到站 A6Api；神秘的酒馆改为充值才开签到；卡皮巴拉取消签到；萨摩耶 / 小雨 / waner～ 更新',
    content: '<strong>✅ 新增无签到站：A6Api</strong><br>' +
      '注册送 0.1 额度，无签到；模型非常多（3000+ 个），渠道也多，挑模型能挑花眼。<br>' +
      '参考价格：3.8flash 0.02、4h 0.09、小克最低 0.0015。<br>' +
      '<a href="https://a6api.ai/?auth=register&aff=dRIQ" target="_blank" rel="noopener">https://a6api.ai/?auth=register&aff=dRIQ</a><br><br>' +
      '<strong>📝 神秘的酒馆（改为有条件签到）</strong><br>' +
      '注册 1，现在需要充值任意金额才能开启签到，签到 0～1，给的还挺多（参考：k克 0.25，哈基米 0.0125）。<br>' +
      '<a href="https://hb.dockerspeeds.asia/sign-up?aff=rjz6" target="_blank" rel="noopener">https://hb.dockerspeeds.asia/sign-up?aff=rjz6</a><br><br>' +
      '<strong>📝 卡皮巴拉（取消签到，挪到无签到站）</strong><br>' +
      '现在没有签到了，注册送 2。<br>' +
      '<a href="https://api.kapibala.io/sign-up?aff=uBiO" target="_blank" rel="noopener">https://api.kapibala.io/sign-up?aff=uBiO</a><br><br>' +
      '<strong>✅ 新增签到站：萨摩耶</strong><br>' +
      '走邀请进群绑定领试吃 1（群号 <code>727231938</code>）；签到额度是递增的，今天 0.02、明天 0.04 这样。活动期间价格：4a 0.06，3.8 0.008，4n 0.06，4h 0.04。<br>' +
      '<a href="https://samoyeye.com/sign-up?aff=YNqN" target="_blank" rel="noopener">https://samoyeye.com/sign-up?aff=YNqN</a><br><br>' +
      '<strong>✅ 新增签到站：小雨（有条件签到）</strong><br>' +
      '注册送 1，有签到；昨日用满 0.5 今日可签到。参考：小克 0.2、3.8flash 0.012、4 是 0.11。<br>' +
      '<a href="https://mixed.strai.life/sign-up?aff=Cfsi" target="_blank" rel="noopener">https://mixed.strai.life/sign-up?aff=Cfsi</a><br><br>' +
      '<strong>📝 waner～（爱玩）更新</strong><br>' +
      '签到额度实测 0.9 左右；签到只能用 free 分组，free 分组有哈基米 3.8flash/4n 和 4h。<br>' +
      '<a href="https://api.aiwanai.cc/sign-up?aff=tnZg" target="_blank" rel="noopener">https://api.aiwanai.cc/sign-up?aff=tnZg</a><br><br>' +
      '<strong>📝 标注调整</strong><br>' +
      '需要绑定 QQbot 才能签到的站子，不再标「有条件签到」，直接写「绑定 QQbot 签到」。',
    type: 'newsite',
  },
  {
    id: '20261122_01',
    date: '2026-11-22',
    title: '新增 waner～ / 51；易辞寻更换为风辞云；Ainzy 改名云猫；新增 she / 灰白云 / dsh / 芝士',
    content: '<strong>✅ 新增签到站：waner～（爱玩）</strong><br>' +
      '注册 2，有签到；签到额度只能用 free 分组，free 分组里有哈基米 3.8flash/4n 和 4h。<br>' +
      '<a href="https://api.aiwanai.cc/sign-up?aff=tnZg" target="_blank" rel="noopener">https://api.aiwanai.cc/sign-up?aff=tnZg</a><br><br>' +
      '<strong>✅ 新增无签到站：51</strong><br>' +
      '新站子，注册送 3，无签到；适合酒馆新手，提供详细教学和帮助。<br>' +
      '<a href="https://51ai.io/register?aff=RKY89T7HJPSF" target="_blank" rel="noopener">https://51ai.io/register?aff=RKY89T7HJPSF</a><br><br>' +
      '<strong>📝 站子更换：易辞寻 → 风辞云</strong><br>' +
      '易辞寻站子已废弃，换成了风辞云：注册送 12.5，签到区间 ¥0.10 - ¥0.60，连续 7 天额外 ¥0.50。<br>' +
      '<a href="https://ezch.xydaim.cn/register?aff=7UHPDFVCTFY5" target="_blank" rel="noopener">https://ezch.xydaim.cn/register?aff=7UHPDFVCTFY5</a><br><br>' +
      '<strong>📝 云猫（原 Ainzy）</strong><br>' +
      '之前的无签到站 Ainzy 改名为云猫，现在是签到站：需充任意金额才能开启签到，进群 <code>314058103</code> 绑定签到。<br>' +
      '新链接：<a href="https://hk.ainzy.net/sign-up?aff=zJec" target="_blank" rel="noopener">https://hk.ainzy.net/sign-up?aff=zJec</a><br>' +
      '<strong>⚠️ 注意</strong>：进不去可开梯。<br><br>' +
      '<strong>✅ 新增签到站：she</strong><br>' +
      '注册送 1，有签到。<br>' +
      '<a href="https://www.sheapi.top/sign-up?aff=c0ta" target="_blank" rel="noopener">https://www.sheapi.top/sign-up?aff=c0ta</a><br><br>' +
      '<strong>✅ 新增签到站：灰白云</strong><br>' +
      '邀请链接注册 1.5，每日签到固定 1，连签三天 +0.88。<br>' +
      '<a href="https://apis.yinlvai.cn/auth/register?code=wQcGHuoQ" target="_blank" rel="noopener">https://apis.yinlvai.cn/auth/register?code=wQcGHuoQ</a><br><br>' +
      '<strong>✅ 新增无签到站：dsh</strong><br>' +
      '无签到，国模，可当 Coding 用，送 0.1（1000 万 token）。<br>' +
      '<a href="https://dshapi.icu/register?aff=3X6CS4Y9LLLD" target="_blank" rel="noopener">https://dshapi.icu/register?aff=3X6CS4Y9LLLD</a><br><br>' +
      '<strong>✅ 新增无签到站：芝士</strong><br>' +
      '注册送 100 额度（10 比 1），无签到。<br>' +
      '<a href="https://zh1shi.top/register?aff=XHCK32YGE2VQ" target="_blank" rel="noopener">https://zh1shi.top/register?aff=XHCK32YGE2VQ</a>',
    type: 'newsite',
  },
  {
    id: '20261121_01',
    date: '2026-11-21',
    title: '新增签到站 mq / 卡皮巴拉 / 神秘的酒馆、无签到站 一枝春 / kevo；castorice 更正、长春叙链接更换',
    content: '<strong>✅ 新增签到站：mq</strong><br>' +
      '0.5 试吃，有签到。<br>' +
      '<a href="https://modelmq.top/sign-up?aff=SCcg" target="_blank" rel="noopener">https://modelmq.top/sign-up?aff=SCcg</a><br><br>' +
      '<strong>✅ 新增签到站：卡皮巴拉（有条件签到）</strong><br>' +
      '注册送 2，充任意金额开启签到。（现已取消签到，挪到无签到站）<br>' +
      '<a href="https://api.kapibala.io/sign-up?aff=uBiO" target="_blank" rel="noopener">https://api.kapibala.io/sign-up?aff=uBiO</a><br><br>' +
      '<strong>✅ 新增签到站：神秘的酒馆</strong><br>' +
      '注册 1，签到 0～1，给的还挺多（参考：k克 0.25，哈基米 0.0125）。（现已改为充值任意金额才开签到）<br>' +
      '<a href="https://hb.dockerspeeds.asia/sign-up?aff=rjz6" target="_blank" rel="noopener">https://hb.dockerspeeds.asia/sign-up?aff=rjz6</a><br><br>' +
      '<strong>✅ 新增无签到站：一枝春</strong><br>' +
      '进群 <code>1127296762</code>，绑定送 2 额度；无签到。<br>' +
      '<a href="https://yizhichun.online/register?aff=WYATWF3CN364" target="_blank" rel="noopener">https://yizhichun.online/register?aff=WYATWF3CN364</a><br><br>' +
      '<strong>✅ 新增无签到站：kevo</strong><br>' +
      '注册送 1，无签到。<br>' +
      '<a href="https://ai.xiaowumin.top/sign-up?aff=uGc9" target="_blank" rel="noopener">https://ai.xiaowumin.top/sign-up?aff=uGc9</a><br><br>' +
      '<strong>📝 其他调整</strong><br>' +
      '• castorice 更正为无签到、也无试吃；<br>' +
      '• 长春叙 邀请链接换为 <a href="https://changchunxu.si/sign-up?aff=nS1O" target="_blank" rel="noopener">https://changchunxu.si/sign-up?aff=nS1O</a>。',
    type: 'newsite',
  },
  {
    id: '20261120_01',
    date: '2026-11-20',
    title: '新增签到站 myapi公益 / 小黑、无签到站 castorice',
    content: '<strong>✅ 新增签到站：myapi公益</strong><br>' +
      '注册 100 额度，群内绑定签到（群号 <code>714847682</code>），无哈基米。<br>' +
      '<a href="http://free.myaiapi.site:8080/register?aff=8SCF87TCJUTM" target="_blank" rel="noopener">http://free.myaiapi.site:8080/register?aff=8SCF87TCJUTM</a><br><br>' +
      '<strong>✅ 新增签到站：小黑</strong><br>' +
      '无试吃有签到，需开梯子；邀请码 <code>rBsw</code>。可在群公告找到微信群进入，让站长调特惠分组。<br>' +
      '<a href="https://api.xiaoheiapi.com/sign-up?aff=rBsw" target="_blank" rel="noopener">https://api.xiaoheiapi.com/sign-up?aff=rBsw</a><br><br>' +
      '<strong>✅ 新增无签到站：castorice</strong><br>' +
      '无签到，也无试吃。<br>' +
      '<a href="https://castorice.shop/sign-up?aff=e31g" target="_blank" rel="noopener">https://castorice.shop/sign-up?aff=e31g</a>',
    type: 'newsite',
  },
  {
    id: '20261119_01',
    date: '2026-11-19',
    title: '新增签到站 稳稳 / 狸猫 / 北洛 / 好梦 / 大米饭 / 薯条、无签到站 芋头饭；缘起改有条件签到、悠米暂停注册、nodex 活动',
    content: '<strong>✅ 新增签到站：稳稳</strong><br>' +
      '注册送 2，有签到；连续签到第 7 天 ¥1、第 15 天 ¥2.5、第 30 天起每 30 天 ¥5。<br>' +
      '<a href="https://wenwenapi.top/sign-up?aff=wJM0" target="_blank" rel="noopener">https://wenwenapi.top/sign-up?aff=wJM0</a><br><br>' +
      '<strong>✅ 新增签到站：狸猫</strong><br>' +
      '注册送 1，签到 0.05 左右。<br>' +
      '<a href="https://limao-api.com/sign-up?aff=doRB" target="_blank" rel="noopener">https://limao-api.com/sign-up?aff=doRB</a><br><br>' +
      '<strong>✅ 新增签到站：北洛</strong><br>' +
      '无试吃，签到 0.01～0.10；连续签到 7 天额外领取 $0.20～$0.30 随机额度。<br>' +
      '<a href="https://beiluoxi.xyz/register?aff=H23LNS4B3PLA" target="_blank" rel="noopener">https://beiluoxi.xyz/register?aff=H23LNS4B3PLA</a><br><br>' +
      '<strong>✅ 新增签到站：好梦（有条件签到）</strong><br>' +
      '当日消耗满 5 额度即可签到领奖。<br>' +
      '<a href="https://goodreamapi.online/register?aff=goAz" target="_blank" rel="noopener">https://goodreamapi.online/register?aff=goAz</a><br><br>' +
      '<strong>✅ 新增签到站：大米饭</strong><br>' +
      '注册送 2，签到 0.06 左右。<br>' +
      '<a href="https://damifan.xyz/sign-up?aff=UWRT" target="_blank" rel="noopener">https://damifan.xyz/sign-up?aff=UWRT</a><br><br>' +
      '<strong>✅ 新增签到站：薯条</strong><br>' +
      '注册送 0.88，用邀请码额外加 0.66；签到 0.15。每日 22:00–23:00 名称带「公益-」的模型限免，有 DeepSeek v4.1 flash 和 GLM 5.3 flash，参考小克 0.05（无哈基米模型）。<br>' +
      '<a href="https://leepdszz.top/sign-up?aff=e1GJ" target="_blank" rel="noopener">https://leepdszz.top/sign-up?aff=e1GJ</a><br><br>' +
      '<strong>✅ 新增无签到站：芋头饭</strong><br>' +
      '注册送 150，参考 gemini-4h / 3.8flash 一次 4、小克 35 一次。<br>' +
      '<a href="https://api2.yutou.fun/sign-up?aff=1cSH" target="_blank" rel="noopener">https://api2.yutou.fun/sign-up?aff=1cSH</a><br><br>' +
      '<strong>📝 其他调整</strong><br>' +
      '• 缘起 改成有条件签到，签到额度变为黄铜代币，需当天花完；<br>' +
      '• 悠米 暂停注册；<br>' +
      '• nodex 活动：11 月 18 号～20 号晚 8 点～11 点，太子全系列 + 3.8flash 0.02 一次调用。',
    type: 'newsite',
  },
  {
    id: '20261114_01',
    date: '2026-11-14',
    title: '新增纯公益站：ArityFlow（公开邀请码）',
    content: '<strong>✅ 新增纯公益站：ArityFlow</strong><br>' +
      '邀请码 <code>7FWR96ZJ</code>（公开邀请码，注册时填这个码即可）。<br>' +
      '<strong>⚠️ 注意</strong>：公开注册每日限 50 人，零点刷新人数，拼手速的时候到了。<br>' +
      '<a href="https://www.arityflow.top/" target="_blank" rel="noopener">https://www.arityflow.top/</a>',
    type: 'newsite',
  },
  {
    id: '20261113_01',
    date: '2026-11-13',
    title: '新增签到站 橘子 / stoneAPI、纯公益站星见雅；缘起暂停注册',
    content: '<strong>✅ 新增签到站：橘子（有条件签到）</strong><br>' +
      '试吃 1，进群奖励 1.5；签到需要当日调用满 5 次才能签。<br>' +
      '<a href="https://ai.juziai.cc/sign-up?aff=WacG" target="_blank" rel="noopener">https://ai.juziai.cc/sign-up?aff=WacG</a><br><br>' +
      '<strong>✅ 新增签到站：stoneAPI（有条件签到）</strong><br>' +
      '需要充 5r 或者邀请满人才能开签到。签到一次给 0.1～0.3（参考：哈基米 3.8flash 0.01、太子 0.08、小克 0.08）。<br>' +
      '<a href="https://stoneapi.cn/sign-up?aff=OI62" target="_blank" rel="noopener">https://stoneapi.cn/sign-up?aff=OI62</a><br><br>' +
      '<strong>✅ 新增纯公益站：星见雅</strong><br>' +
      '模型名很乱，需要自己去分辨一下。<br>' +
      '<a href="https://new.xinjianya.top/register?aff=6V0I" target="_blank" rel="noopener">https://new.xinjianya.top/register?aff=6V0I</a><br><br>' +
      '<strong>🔒 缘起暂停注册</strong><br>' +
      '缘起目前暂停注册了，等官方通知再去看。<br><br>' +
      '<strong>📝 其他调整</strong><br>' +
      '• 南北绿豆 去掉「太子限免」相关说明；<br>' +
      '• 维云 去掉「半公益站」的说法；<br>' +
      '• linkAPI 已不能签到，挪到无签到站。',
    type: 'newsite',
  },
  {
    id: '20261112_01',
    date: '2026-11-12',
    title: '💬 API站子分享交流群；新增签到站梧桐小院',
    content: '<strong>💬 API站子分享交流群</strong><br>' +
      '欢迎加入 API 站子分享交流群：<code>1131821929</code>，一起交流探讨、获取最新站子信息。<br><br>' +
      '<strong>✅ 新增签到站：梧桐小院</strong><br>' +
      '现在有免费的鸡蛋 3.8 可以吃，每日签到，签到额度可以囤起来；群公告加群可得 1.5 额度，有签到。<br>' +
      '<a href="https://api2.wtxiaoyuan.top/register?aff=yuYA" target="_blank" rel="noopener">https://api2.wtxiaoyuan.top/register?aff=yuYA</a>',
    type: 'newsite',
  },
  {
    id: '20261111_01',
    date: '2026-11-11',
    title: '💬 API站子分享交流群；新增签到站 南北绿豆 / 初恋、无签到站 AnAn；HFAPI 不推荐',
    content: '<strong>💬 API站子分享交流群</strong><br>' +
      '欢迎加入 API 站子分享交流群：<code>1131821929</code>，一起交流探讨、获取最新站子信息。<br><br>' +
      '<strong>✅ 新增签到站：南北绿豆</strong><br>' +
      '试吃 1r，每日签到 0.1～1。<br>' +
      '<strong>⚠️ 注意</strong>：注册后会被封号，需要进通知群 <code>1131935290</code> 报 ID 审核解封，解封后才能用。<br>' +
      '<a href="https://98ntl.com/sign-up?aff=ZPnJ" target="_blank" rel="noopener">https://98ntl.com/sign-up?aff=ZPnJ</a><br><br>' +
      '<strong>✅ 新增签到站：初恋</strong><br>' +
      '注册送 60，签到 10 左右（参考：3.8flash 是 3，太子 10），额度大方。<br>' +
      '<a href="https://api.hicode.me/sign-up?aff=ZKYc" target="_blank" rel="noopener">https://api.hicode.me/sign-up?aff=ZKYc</a><br><br>' +
      '<strong>✅ 新增无签到站：AnAn</strong><br>' +
      '注册送 0.5，薄甲 3.8 免费，无签到。<br>' +
      '<a href="https://api.waianan.com/sign-up?aff=4I00" target="_blank" rel="noopener">https://api.waianan.com/sign-up?aff=4I00</a><br><br>' +
      '<strong>⚠️ HFAPI 不推荐</strong><br>' +
      '要去申请才能用额度。<br><br>' +
      '<strong>📝 其他调整</strong><br>' +
      '• zooAPI 签到额度更新为 0.1 左右；<br>' +
      '• 汐的API 归类为公益站（不是签到站），注意不能开梯子（魔法）、也不要开小号。',
    type: 'newsite',
  },
  {
    id: '20261109_01',
    date: '2026-11-09',
    title: '💬 API站子分享交流群；新增 HFAPI / 汐的API / 织云 / zooAPI / 小水管；catAPI 停止注册',
    content: '<strong>💬 API站子分享交流群</strong><br>' +
      '欢迎加入 API 站子分享交流群：<code>1131821929</code>，一起交流探讨、获取最新站子信息。<br><br>' +
      '<strong>✅ 新增纯公益站：HFAPI</strong><br>' +
      '模型有 DeepSeek v4.1 flash、Kimi、Qwen 等，响应速度快。注意签到额度需要在 15 天内用完。<br>' +
      '<a href="https://hfapi.cloud/?invite=INVDE809159" target="_blank" rel="noopener">https://hfapi.cloud/?invite=INVDE809159</a><br><br>' +
      '<strong>✅ 新增签到站：汐的API</strong><br>' +
      '公益站，注册得 15 代币，签到 1～5 代币。有 Claude / Gemini / DeepSeek，不过模型成功率不算高。<br>' +
      '<strong>⚠️ 注意</strong>：不能开梯子（魔法），也不要开小号。<br>' +
      '<a href="https://api.203236.xyz/sign-up?aff=iBHd" target="_blank" rel="noopener">https://api.203236.xyz/sign-up?aff=iBHd</a><br><br>' +
      '<strong>✅ 新增签到站：织云</strong><br>' +
      '模型很全，签到给得比较大方，可以攒签到然后爽吃。<br>' +
      '<a href="https://zhiyunapi.cc/register?aff=jVwg" target="_blank" rel="noopener">https://zhiyunapi.cc/register?aff=jVwg</a><br><br>' +
      '<strong>✅ 新增签到站：zooAPI</strong><br>' +
      '注册送 0.5，签到送得特别多（签到比注册送的还多），模型很全（参考太子 0.08、小克 0.06），非常大方。<br>' +
      '<a href="https://zooapi.gfkfqtcx.com/sign-up?aff=Qwse" target="_blank" rel="noopener">https://zooapi.gfkfqtcx.com/sign-up?aff=Qwse</a><br><br>' +
      '<strong>✅ 新增纯公益站：小水管</strong><br>' +
      '可爽玩 DeepSeek v4.1、Gemini 3.1/3.5 flash，还有生图生视频模型以及语音模型等。<br>' +
      '<a href="https://api.pie-xian.com/sign-up?aff=aDz0eZ" target="_blank" rel="noopener">https://api.pie-xian.com/sign-up?aff=aDz0eZ</a><br><br>' +
      '<strong>🔒 catAPI 已停止注册</strong>',
    type: 'newsite',
  },
  {
    id: '20261108_01',
    date: '2026-11-08',
    title: '💬 API站子分享交流群；新增签到站 ruachat、纯公益站启源星',
    content: '<strong>💬 API站子分享交流群</strong><br>' +
      '欢迎加入 API 站子分享交流群：<code>1131821929</code>，一起交流探讨、获取最新站子信息。<br><br>' +
      '<strong>✅ 新增签到站：ruachat</strong><br>' +
      '邀请码 <code>lvP3</code>（注册链接：<a href="https://api.rua.chat/sign-up?aff=lvP3" target="_blank" rel="noopener">https://api.rua.chat/sign-up?aff=lvP3</a>）。<br>' +
      '最近注册有福利礼包（送超多次数卡，很值）。签到送 30 积分 + 10 rua 币（积分用来买次卡，rua 币直接消费）。站子画风可爱、活动与玩法丰富，内置公益云酒馆与专属聊天，完全适合 airp 新手。缺点是塞的东西太多，导致进站速度慢了点。<br><br>' +
      '<strong>✅ 新增纯公益站：启源星</strong><br>' +
      '无充值入口，GitHub 登录。模型有 the model、GLM 5.3、Gemini 3.8 flash、GPT image 2 等。<br>' +
      '<a href="https://chuan.sylu.cc/sign-up?aff=LTlk" target="_blank" rel="noopener">https://chuan.sylu.cc/sign-up?aff=LTlk</a>',
    type: 'newsite',
  },
  {
    id: '20261107_01',
    date: '2026-11-07',
    title: '新增签到站 piu酱、橘子汽水；奶酪公益站注册码掉落',
    content: '<strong>✅ 新增签到站：piu酱</strong><br>' +
      '邀请链接注册 +8 额度，每日签到固定 1 额度，可攒签到。还有赌狗小游戏（转盘、银行），也有 cat 凭证池。模型有太子（Gemini 4）/ 3.8flash、the model 5.5、Qwen Image 2.1 等。<br>' +
      '<a href="https://piu.du4s.com/sign-up?aff=BmFw" target="_blank" rel="noopener">https://piu.du4s.com/sign-up?aff=BmFw</a><br><br>' +
      '<strong>✅ 新增签到站：橘子汽水</strong><br>' +
      '邀请链接注册 +0.5 额度，可攒签到.模型较多，集中在 Gemini 和 Claude，有太子，此外还有 Grok 模型，适合 airp。<br>' +
      '<a href="https://juziqishui.net/register?aff=yX00" target="_blank" rel="noopener">https://juziqishui.net/register?aff=yX00</a><br><br>' +
      '<strong>🎁 奶酪公益站注册码掉落</strong><br>' +
      '掉落一枚奶酪公益站注册码，用完即止！<br>' +
      '注册链接：<a href="https://nailao.biz/sign-up?aff=kQwD" target="_blank" rel="noopener">https://nailao.biz/sign-up?aff=kQwD</a><br>' +
      '注册码：<code>3LFESL</code>',
    type: 'newsite',
  },
  {
    id: '20261106_01',
    date: '2026-11-06',
    title: '新增纯公益站 catAPI；晚晚舟重新开放注册',
    content: '<strong>✅ 新增纯公益站：catAPI</strong><br>' +
      '签到送 50 额度（太子 4 额度 1 次，如果吃其他的更是基本上不用在意额度爽吃就行）。模型比较少，有 DeepSeek v4.1、Gemini 4/3.8、GPT 6.1，其他的都是豆包、千问之类的。<br>' +
      '<a href="https://api.catcat.top/sign-up?aff=kBJL" target="_blank" rel="noopener">https://api.catcat.top/sign-up?aff=kBJL</a><br><br>' +
      '<strong>🔓 晚晚舟重新开放注册（开放至 11 月 11 日）</strong><br>' +
      '之前是邀请 5 人开永久签到，后面又变成了 10 人或充 20，争议蛮大的，很多人骂。不过开签到后每日固定送 1 额度，按次能吃 25 次小克或 100 次哈基米，按量会更划算，有条件的还是可以冲一波。<br>' +
      '（链接已撤下）',
    type: 'newsite',
  },
  {
    id: '20261105_01',
    date: '2026-11-05',
    title: '慧慧云暂停注册；nodex 暂不推荐',
    content: '<strong>🔒 慧慧云暂停注册</strong><br>' +
      '下次注册开放时间等通知。<br><br>' +
      '<strong>⚠️ nodex 暂不推荐</strong><br>' +
      'nodex 站子的数据丢失，都得重新注册。站长很负责，之前签到的额度也给补了，后续稳定下来会开活动。暂不推荐了，等站子稳定下来再看后续情况。<br>' +
      '新邀请链接：<a href="https://nodexapi.it.com/sign-up?aff=H5nt" target="_blank" rel="noopener">https://nodexapi.it.com/sign-up?aff=H5nt</a><br>' +
      'nodex 是我从站子还是新人美时期开始吃的，小克是真的好吃，但这次太草台班子了。<br><br>' +
      '<strong>💡 提醒</strong><br>' +
      '不要盲目充钱，要在自己实实在在试吃过的情况下，且最好找一些开站时间长、有保障的老站子。不要随便听信人推荐。',
    type: 'notice',
  },
  {
    id: '20261104_01',
    date: '2026-11-04',
    title: '新增 4 个站子：未完 / 悠米 / 幕间 / 漫聊；未完、漫聊不再推荐',
    content: '<strong>未完公益站</strong>（人机恋 airp）<br>' +
      '注册礼 40 点，长期有效；邀请人 +60 点，好友额外 +60 点，邀请奖励长期有效。<br>' +
      '<a href="https://weiwan.me/register?aff=000444" target="_blank" rel="noopener">https://weiwan.me/register?aff=000444</a><br><br>' +
      '<strong>悠米</strong>（仅 airp，人机恋）<br>' +
      '签到需要加 QQ 群；可在站内调整预设，且已有小手机、酒馆预设。<br>' +
      '<a href="https://meeyo.org/register?ref=REF007786" target="_blank" rel="noopener">https://meeyo.org/register?ref=REF007786</a><br><br>' +
      '<strong>幕间公益站</strong>（人机恋 airp）<br>' +
      '注册礼 40 幕票，长期有效；邀请人 +40 幕票，好友额外 +60 幕票，邀请奖励长期有效。角色卡仍留在你自己的客户端。和未完、漫聊是一家的，都适用于人机恋 airp。<br>' +
      '<a href="https://mujian.online/register?aff=000345" target="_blank" rel="noopener">https://mujian.online/register?aff=000345</a><br><br>' +
      '<strong>漫聊公益站</strong>（人机恋 airp）<br>' +
      '注册礼 60 聊豆，长期有效；邀请人 +120 聊豆，好友额外 +120 聊豆，邀请奖励长期有效。<br>' +
      '<a href="https://manliao.cyou/register?aff=000204" target="_blank" rel="noopener">https://manliao.cyou/register?aff=000204</a><br><br>' +
      '其中未完、幕间、漫聊是一家的，都适用于人机恋 airp。是新站子，签到额度足（近几天签到额度翻倍），可当公益站，攒额度用。<br><br>' +
      '<strong>⚠️ 未完 / 漫聊不再推荐</strong><br>' +
      '签到额度只能当日使用无法攒签到，且主要是模型蠢蠢的，不再推荐。',
    type: 'newsite',
  },
];