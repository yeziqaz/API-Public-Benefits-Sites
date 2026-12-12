import sys

S = 'site/sites.js'
A = 'site/announcements.js'

# ---------- sites.js：茉莉冰茶换网址 ----------
s = open(S, encoding='utf-8').read()
block_old = ("    name: '茉莉冰茶',\n"
             "    category: 'checkin',\n"
             "    condition: '',\n"
             "    link: 'http://45.205.31.214/sign-up?aff=6Bxk',\n"
             "    quota: '试吃 1，签到 0.05 左右',\n"
             "    warn: 'http 地址，注意数据安全',\n"
             "    status: 'ok',\n"
             "  },\n")
block_new = ("    name: '茉莉冰茶',\n"
             "    category: 'checkin',\n"
             "    condition: '',\n"
             "    link: 'https://b.molibingcha.xyz/sign-up?aff=6Bxk',\n"
             "    quota: '试吃 1，签到 0.05 左右',\n"
             "    note: '站点换网址了，现在是 https://b.molibingcha.xyz',\n"
             "    status: 'ok',\n"
             "    checked: '2026-12-12',\n"
             "  },\n")
if 'b.molibingcha.xyz' not in s:
    if s.count(block_old) != 1:
        sys.exit('anchor missing in sites.js')
    s = s.replace(block_old, block_new)
    open(S, 'w', encoding='utf-8').write(s)
    print('sites.js: 茉莉冰茶链接已更新')

# ---------- announcements.js：新增 12-12 公告 ----------
a = open(A, encoding='utf-8').read()
anchor_a = "const ANNOUNCEMENTS = [\n  {\n    id: '20261210_01',"
entry = ("const ANNOUNCEMENTS = [\n"
         "  {\n"
         "    id: '20261212_01',\n"
         "    date: '2026-12-12',\n"
         "    title: '茉莉冰茶换网址',\n"
         "    content: '<strong>📝 茉莉冰茶换网址</strong><br>' +\n"
         "      '站点从 http://45.205.31.214 换成了 <a href=\"https://b.molibingcha.xyz\" target=\"_blank\" rel=\"noopener\">https://b.molibingcha.xyz</a>，注册链接跟着换成：<br>' +\n"
         "      '<a href=\"https://b.molibingcha.xyz/sign-up?aff=6Bxk\" target=\"_blank\" rel=\"noopener\">https://b.molibingcha.xyz/sign-up?aff=6Bxk</a>',\n"
         "    type: 'update',\n"
         "  },\n"
         "  {\n"
         "    id: '20261210_01',")
if "id: '20261212_01'" not in a:
    if a.count(anchor_a) != 1:
        sys.exit('anchor missing in announcements.js')
    a = a.replace(anchor_a, entry)
    open(A, 'w', encoding='utf-8').write(a)
    print('announcements.js: 已新增 12-12 公告')
