import sys

S = 'site/sites.js'
A = 'site/announcements.js'

# ---------- sites.js：新增签到站 十二月 ----------
s = open(S, encoding='utf-8').read()
if "name: '十二月'" not in s:
    anchor = ("    register: '进群 1043654459 绑定领试吃',\n"
              "    note: '额度比例 1 比 10，签到在群里做',\n"
              "    status: 'ok',\n"
              "    checked: '2026-12-10',\n"
              "  },\n")
    if s.count(anchor) != 1:
        sys.exit('anchor missing in sites.js')
    add = ("  {\n"
           "    name: '十二月',\n"
           "    category: 'checkin',\n"
           "    condition: '充值后可开签到',\n"
           "    link: 'https://shieryue.org/sign-up?aff=oQT6',\n"
           "    quota: '注册送 0.5 额度\\n充值后可开签到',\n"
           "    status: 'ok',\n"
           "    checked: '2026-12-10',\n"
           "  },\n")
    s = s.replace(anchor, anchor + add)
    open(S, 'w', encoding='utf-8').write(s)
    print('sites.js: 已新增 十二月')

# ---------- announcements.js：合并到 12-10 公告 ----------
a = open(A, encoding='utf-8').read()
a = a.replace(
    "title: '新增签到站 bazi / 方舟 / 溯星 / 千幻 / 艾莉丝；新增无签到站 云彩',",
    "title: '新增签到站 bazi / 方舟 / 溯星 / 千幻 / 艾莉丝 / 十二月；新增无签到站 云彩 / 富江；初雪签到条件调整',")

tail_old = ("      '<a href=\"https://yuncai.chat/sign-up?aff=UcrX\" target=\"_blank\" rel=\"noopener\">https://yuncai.chat/sign-up?aff=UcrX</a>',")

new_tail = '''      '<a href="https://yuncai.chat/sign-up?aff=UcrX" target="_blank" rel="noopener">https://yuncai.chat/sign-up?aff=UcrX</a><br><br>' +
      '<strong>✅ 新增签到站：十二月（有条件签到）</strong><br>' +
      '注册送 <strong>0.5 额度</strong>；<strong>充值后可开签到</strong>。<br>' +
      '<a href="https://shieryue.org/sign-up?aff=oQT6" target="_blank" rel="noopener">https://shieryue.org/sign-up?aff=oQT6</a><br><br>' +
      '<strong>✅ 新增无签到站：富江</strong><br>' +
      '注册无试吃，无签到；<strong>GPT + 国模，国模可破甲</strong>。<br>' +
      '<strong>12 月 15 号前邀请满 25 人</strong>，可解锁国模无限 token。<br>' +
      '<a href="https://富江.com/register?aff=5YEEML6A37V4" target="_blank" rel="noopener">https://富江.com/register?aff=5YEEML6A37V4</a><br><br>' +
      '<strong>📝 初雪签到条件调整</strong><br>' +
      '签到改为<strong>充值任意金额</strong>就能开启；注册送 2.5（刚签到是 0.49），开业福利 4a / 3.8flash 0.08。<br>' +
      '<a href="https://thefirstsnow.net/sign-up?aff=i0Y7" target="_blank" rel="noopener">https://thefirstsnow.net/sign-up?aff=i0Y7</a>','''

if '十二月（有条件签到）' not in a:
    if a.count(tail_old) != 1:
        sys.exit('anchor missing in announcements.js')
    a = a.replace(tail_old, new_tail)
    open(A, 'w', encoding='utf-8').write(a)
    print('announcements.js: 已合并 12-10 公告')
