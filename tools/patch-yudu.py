import sys

S = 'site/sites.js'
A = 'site/announcements.js'

# ---------- sites.js：新增签到站 语渡（接在银杏后面） ----------
s = open(S, encoding='utf-8').read()
if "name: '语渡'" not in s:
    anchor = ("    name: '银杏',\n"
              "    category: 'checkin',\n"
              "    condition: '',\n"
              "    link: 'https://open.taikoapi.com/sign-up?aff=rJqL',\n"
              "    quota: '注册送 2\\n有签到\\n双十二有双倍充值活动',\n"
              "    status: 'ok',\n"
              "    checked: '2026-12-10',\n"
              "  },\n")
    if s.count(anchor) != 1:
        sys.exit('anchor missing in sites.js')
    add = ("  {\n"
           "    name: '语渡',\n"
           "    category: 'checkin',\n"
           "    condition: '',\n"
           "    link: 'https://yuduapi.com/sign-up?aff=2S13',\n"
           "    quota: '注册送 5\\n进群再加 10 额度（比例 1:10）\\n有签到',\n"
           "    status: 'ok',\n"
           "    checked: '2026-12-12',\n"
           "  },\n")
    s = s.replace(anchor, anchor + add)
    open(S, 'w', encoding='utf-8').write(s)
    print('sites.js: 已新增 语渡')

# ---------- announcements.js：合并进 12-12 公告 ----------
a = open(A, encoding='utf-8').read()
a = a.replace("title: '茉莉冰茶换网址',", "title: '茉莉冰茶换网址；新增签到站 语渡',")

tail_old = ("      '<a href=\"https://b.molibingcha.xyz/sign-up?aff=6Bxk\" target=\"_blank\" rel=\"noopener\">https://b.molibingcha.xyz/sign-up?aff=6Bxk</a>',")
new_tail = ("      '<a href=\"https://b.molibingcha.xyz/sign-up?aff=6Bxk\" target=\"_blank\" rel=\"noopener\">https://b.molibingcha.xyz/sign-up?aff=6Bxk</a><br><br>' +\n"
            "      '<strong>✅ 新增签到站：语渡</strong><br>' +\n"
            "      '注册送 <strong>5</strong>；<strong>进群再加 10 额度</strong>（比例 1:10），有签到。<br>' +\n"
            "      '<a href=\"https://yuduapi.com/sign-up?aff=2S13\" target=\"_blank\" rel=\"noopener\">https://yuduapi.com/sign-up?aff=2S13</a>',")

if '语渡</strong>' not in a:
    if a.count(tail_old) != 1:
        sys.exit('anchor missing in announcements.js')
    a = a.replace(tail_old, new_tail, 1)
    open(A, 'w', encoding='utf-8').write(a)
    print('announcements.js: 已合并 语渡 到 12-12 公告')
