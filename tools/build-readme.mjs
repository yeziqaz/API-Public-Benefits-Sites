#!/usr/bin/env node
/**
 * 从 site/ 下的站点数据文件自动生成 README.md
 * ---------------------------------------------------------
 * 用法：
 *   node tools/build-readme.mjs            生成精简版（默认，只到表格）
 *   node tools/build-readme.mjs --details  连每个站点的详情一起生成
 *
 * 数据按分类拆成了 4 个文件：
 *   site/sites-pure.js / sites-checkin.js / sites-nocheckin.js / sites-coding.js
 * 再由 site/sites.js 汇总成 SITES。
 * 改完任意一个数据文件，跑一次这个脚本，README 就跟着更新，
 * 不用再手动维护两份数据。push 到 main 时 GitHub Action 也会自动跑一次。
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const siteDir = path.join(root, 'site');
const readmePath = path.join(root, 'README.md');

/* ---------- 读取并执行站点数据，拿到数据 ---------- */
// 顺序不能乱：4 个分类文件要先于 sites.js（sites.js 里用它们拼 SITES）
const SITE_FILES = ['sites-pure.js', 'sites-checkin.js', 'sites-nocheckin.js', 'sites-coding.js', 'sites.js'];

const code = SITE_FILES.map((file) => fs.readFileSync(path.join(siteDir, file), 'utf8')).join('\n');
const sandbox = { window: {}, console };
vm.createContext(sandbox);
vm.runInContext(
  `${code}\n;globalThis.__out = {
    SITES: typeof SITES !== 'undefined' ? SITES : [],
    CATEGORIES: typeof CATEGORIES !== 'undefined' ? CATEGORIES : [],
    REMOVED_SITES: typeof REMOVED_SITES !== 'undefined' ? REMOVED_SITES : [],
    DATA_UPDATED: typeof DATA_UPDATED !== 'undefined' ? DATA_UPDATED : '',
  };`,
  sandbox
);
const { SITES, CATEGORIES, REMOVED_SITES, DATA_UPDATED } = sandbox.__out;

if (!Array.isArray(SITES) || !SITES.length) {
  console.error('× 没能从 site/ 的站点数据文件读到站点数据');
  process.exit(1);
}

/* ---------- 小工具 ---------- */
const STATUS_TEXT = {
  ok: '✅ 可用',
  unstable: '⚠️ 不稳定',
  closed: '🔒 暂停注册',
  dead: '❌ 已失效',
};

// 表格里不能有换行和竖线
const cell = (v) => {
  if (v == null) return '';
  return String(v)
    .replace(/\r/g, '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .join('；')
    .replace(/\|/g, '\\|')
    .trim();
};

// 生成锚点：GitHub 会把中文保留、空格转连字符、去掉标点
const anchor = (name) =>
  name
    .trim()
    .toLowerCase()
    .replace(/[（）()【】\[\]「」『』，,。.、：:；;！!？?/\\|"'“”‘’`~@#$%^&*+=<>]/g, '')
    .replace(/\s+/g, '-');

const checkedOf = (s) => s.checked || '';

// 站点详情默认不写进 README（表格 + 在线页面已经够用，避免两份内容长期不同步）
// 需要时用 node tools/build-readme.mjs --details
const WITH_DETAILS = process.argv.includes('--details');

// 状态文字：statusText 和默认文案重复时不再重复拼接
const statusOf = (s) => {
  const base = STATUS_TEXT[s.status] || STATUS_TEXT.ok;
  const extra = (s.statusText || '').trim();
  if (!extra) return base;
  const bare = base.replace(/^[^\s]+\s/, ''); // 去掉 emoji
  if (extra === bare || bare.includes(extra)) return base;
  return `${base} · ${extra}`;
};

/* ---------- 统计 ---------- */
const total = SITES.length;
const byCat = CATEGORIES.map((cat) => ({
  ...cat,
  items: SITES.filter((s) => s.category === cat.id),
}));
const statusCount = SITES.reduce((acc, s) => {
  acc[s.status || 'ok'] = (acc[s.status || 'ok'] || 0) + 1;
  return acc;
}, {});

/* ---------- 拼 README ---------- */
const lines = [];
const push = (v = '') => lines.push(v);

push('# API公益站合集（2026）');
push();
push('> 2026 年 **公益站 / 半公益站** 可用合集（推荐）');
push('> 持续收集、整理、检测可用的 API 公益站 / 中转站，适用于日常聊天，也可以接入 Codex / Claude Code 等工具。');
push();
push('**在线页面**：https://yeziqaz.github.io/API-Public-Benefits-Sites/');
push();
push(
  '**关键词**：公益站、半公益站、API公益站、中转站、API中转站、免费API、AI中转站、OpenAI API、Claude API、Gemini API、Codex、Claude Code、2026'
);
push();
push('---');
push();
push('## 📊 当前收录');
push();
push(`- 数据更新：**${DATA_UPDATED || '未标注'}**`);
push(`- 收录站点：**${total}** 个`);
push(
  `- 状态分布：${Object.entries(statusCount)
    .map(([k, v]) => `${STATUS_TEXT[k] || k} ${v}`)
    .join('　/　')}`
);
push();
push('> 状态说明：✅ 可用　⚠️ 不稳定 / 需排队 / 需错峰　🔒 暂停注册　❌ 已失效');
push();
push('> 完整信息（搜索、按状态筛选、签到条件、注意事项）请直接看在线页面，本文件是站点清单速览。');
push();
push('---');
push();

for (const cat of byCat) {
  push(`## ${cat.name}（${cat.items.length}）`);
  push();
  push(`> ${cat.desc}`);
  push();
  if (!cat.items.length) {
    push('暂无。');
    push();
    continue;
  }
  push('| 站点 | 签到 / 额度 | 模型 / 说明 | 状态 | 最后检查 |');
  push('| --- | --- | --- | :---: | --- |');
  for (const s of cat.items) {
    const name = WITH_DETAILS
      ? `[${cell(s.name)}](#${anchor(s.name)})`
      : (s.link ? `[${cell(s.name)}](${s.link})` : cell(s.name));
    const quota = cell(s.quota) || (s.condition ? `有条件签到：${cell(s.condition)}` : '—');
    const desc = [cell(s.models), cell(s.note)].filter(Boolean).join('；') || '—';
    push(`| ${name} | ${quota} | ${desc} | ${cell(statusOf(s))} | ${checkedOf(s) || '—'} |`);
  }
  push();
}

if (WITH_DETAILS) {
  push('---');
  push();
  push('## 📝 站点详情');
  push();
  for (const s of SITES) {
    push(`### ${s.name}`);
    push();
    if (s.link) push(`- **注册链接**：${s.link}`);
    if (s.inviteCode) push(`- **邀请码**：\`${s.inviteCode}\``);
    if (s.condition) push(`- **签到条件**：${cell(s.condition)}`);
    if (s.scope) push(`- **适用范围**：${cell(s.scope)}`);
    if (s.models) push(`- **模型**：${cell(s.models)}`);
    if (s.quota) push(`- **签到 / 额度**：${cell(s.quota)}`);
    if (s.register) push(`- **注册方式**：${cell(s.register)}`);
    if (s.note) push(`- **说明**：${cell(s.note)}`);
    if (s.warn) push(`- **⚠️ 注意**：${cell(s.warn)}`);
    push(`- **状态**：${cell(statusOf(s))}`);
    if (s.checked) push(`- **最后检查**：${s.checked}`);
    push();
  }
}

if (REMOVED_SITES.length) {
  push('---');
  push();
  push('## 🗑️ 已移除');
  push();
  push('这些站点已跑路或长期失效，只做记录，不再推荐。');
  push();
  push('| 站点 | 移除时间 | 原因 |');
  push('| --- | --- | --- |');
  for (const r of REMOVED_SITES) {
    push(`| ${cell(r.name)} | ${cell(r.date) || '—'} | ${cell(r.reason) || '—'} |`);
  }
  push();
}

push('---');
push();
push('## 💬 交流群');
push();
push('API 站子分享交流群：**1131821929**');
push();
push('---');
push();
push('## ⚠️ 免责声明');
push();
push('- 本仓库只做信息收集与整理，不对站点的稳定性、安全性负责。');
push('- 公益站资源来之不易，请合理使用、不要滥用，不要倒卖额度。');
push('- 请勿在第三方站点传输隐私信息或敏感数据；涉及充值的站点请先小额测试。');
push('- 发现新站或失效站点，欢迎提 Issue。');
push();

const out = lines.join('\n');
fs.writeFileSync(readmePath, out, 'utf8');
console.log(`✓ README.md 已生成：${total} 个站点 / ${REMOVED_SITES.length} 个已移除 / ${out.length} 字符`);
