import sys

S = 'site/sites.js'
A = 'site/announcements.js'

# ---------- sites.js：新增签到站 银杏（接在十二月后面） ----------
s = open(S, encoding='utf-8').read()
if "name: '银杏'" not in s:
    anchor = ("    name: '十二月',\n"
              "    category: 'checkin',\n"
              "    condition: '充值后可开签到',\n"
              "    link: 'https://shieryue.org/sign-up?aff=oQT6',\n"
              "    quota: '注册送 0.5 额度\\n充值后可开签到',\n"
              "    status: 'ok',\n"
              "    checked: '2026-12-10',\n"
              "  },\n")
    if s.count(anchor) != 1:
        sys.exit('anchor missing in sites.js')
    add = ("  {\n"
           "    name: '银杏',\n"
           "    category: 'checkin',\n"
           "    condition: '',\n"
           "    link: 'https://open.taikoapi.com/sign-up?aff=rJqL',\n"
           "    quota: '注册送 2\\n有签到\\n双十二有双倍充值活动',\n"
           "    status: 'ok',\n"
           "    checked: '2026-12-10',\n"
           "  },\n")
    s = s.replace(anchor, anchor + add)
    open(S, 'w', encoding='utf-8').write(s)
    print('sites.js: 已新增 银杏')

# ---------- announcements.js：合并进 12-10 那条公告 ----------
a = open(A, encoding='utf-8').read()
a = a.replace("新增签到站 bazi / 方舟 / 溯星 / 千幻 / 艾莉丝 / 十二月；",
              "新增签到站 bazi / 方舟 / 溯星 / 千幻 / 艾莉丝 / 十二月 / 银杏；")

tail_old = ("      '<a href=\"https://thefirstsnow.net/sign-up?aff=i0Y7\" target=\"_blank\" rel=\"noopener\">https://thefirstsnow.net/sign-up?aff=i0Y7</a>',")
new_tail = ("      '<a href=\"https://thefirstsnow.net/sign-up?aff=i0Y7\" target=\"_blank\" rel=\"noopener\">https://thefirstsnow.net/sign-up?aff=i0Y7</a><br><br>' +\n"
            "      '<strong>✅ 新增签到站：银杏</strong><br>' +\n"
            "      '注册送 <strong>2</strong>，有签到；<strong>双十二有双倍充值活动</strong>。<br>' +\n"
            "      '<a href=\"https://open.taikoapi.com/sign-up?aff=rJqL\" target=\"_blank\" rel=\"noopener\">https://open.taikoapi.com/sign-up?aff=rJqL</a>',")

if '银杏</strong>' not in a:
    if a.count(tail_old) != 2:
        sys.exit('anchor missing in announcements.js')
    a = a.replace(tail_old, new_tail, 1)
    open(A, 'w', encoding='utf-8').write(a)
    print('announcements.js: 已合并 银杏 到 12-10 公告')
