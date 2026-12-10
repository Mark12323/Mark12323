// Builds the "GitHub stats" and "Top languages" cards as SVG files, in a light and a
// dark version, from the GitHub GraphQL API. Replaces the public
// github-readme-stats.vercel.app service, which is no longer available.
//
// Usage: GITHUB_TOKEN=... node stats.mjs <username> <output dir>
// With the workflow's own GITHUB_TOKEN only public repositories are counted. Set a
// STATS_TOKEN secret (a personal token with repo read access) to include private
// repositories in the language totals; their names never appear on the cards.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [user, outDir = "dist"] = process.argv.slice(2);
const token = process.env.STATS_TOKEN || process.env.GITHUB_TOKEN;
if (!user || !token) {
  console.error("usage: GITHUB_TOKEN=... node stats.mjs <username> [outDir]");
  process.exit(1);
}

async function gql(query, variables) {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });
  const body = await res.json();
  if (!res.ok || body.errors) throw new Error(JSON.stringify(body.errors ?? body));
  return body.data;
}

const QUERY = `
query($login: String!, $after: String) {
  user(login: $login) {
    name
    followers { totalCount }
    pullRequests { totalCount }
    issues { totalCount }
    contributionsCollection {
      totalCommitContributions
      restrictedContributionsCount
      totalPullRequestReviewContributions
    }
    repositoriesContributedTo(contributionTypes: [COMMIT, PULL_REQUEST, ISSUE]) { totalCount }
    repositories(first: 100, after: $after, ownerAffiliations: OWNER, isFork: false) {
      pageInfo { hasNextPage endCursor }
      nodes {
        stargazerCount
        languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
          edges { size node { name color } }
        }
      }
    }
  }
}`;

let after = null;
let first = null;
const repos = [];
do {
  const { user: u } = await gql(QUERY, { login: user, after });
  first ??= u;
  repos.push(...u.repositories.nodes);
  after = u.repositories.pageInfo.hasNextPage ? u.repositories.pageInfo.endCursor : null;
} while (after);

const cc = first.contributionsCollection;
const stats = [
  ["Total stars", repos.reduce((n, r) => n + r.stargazerCount, 0)],
  ["Commits (last year)", cc.totalCommitContributions + cc.restrictedContributionsCount],
  ["Pull requests", first.pullRequests.totalCount],
  ["Issues", first.issues.totalCount],
  ["Contributed to", first.repositoriesContributedTo.totalCount],
];

const sizes = new Map();
for (const r of repos) {
  for (const { size, node } of r.languages.edges) {
    const cur = sizes.get(node.name) ?? { size: 0, color: node.color ?? "#858585" };
    cur.size += size;
    sizes.set(node.name, cur);
  }
}
const total = [...sizes.values()].reduce((n, l) => n + l.size, 0) || 1;
const langs = [...sizes.entries()]
  .map(([name, l]) => ({ name, color: l.color, pct: (l.size / total) * 100 }))
  .sort((a, b) => b.pct - a.pct)
  .slice(0, 8);

const THEMES = {
  light: { bg: "#ffffff", title: "#2f80ed", text: "#434d58", icon: "#4c71f2", track: "#e1e4e8" },
  dark: { bg: "#0d1117", title: "#58a6ff", text: "#c9d1d9", icon: "#58a6ff", track: "#30363d" },
};
const FONT = "'Segoe UI', Ubuntu, 'Helvetica Neue', Sans-Serif";
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k` : String(n));

function statsCard(t) {
  const title = `${first.name || user}'s GitHub Stats`;
  const rows = stats
    .map(([label, value], i) => {
      const y = 62 + i * 25;
      return `<circle cx="32" cy="${y - 5}" r="4" fill="${t.icon}"/>
  <text x="46" y="${y}" fill="${t.text}" font-size="14" font-weight="600">${esc(label)}:</text>
  <text x="260" y="${y}" fill="${t.text}" font-size="14" font-weight="700">${fmt(value)}</text>`;
    })
    .join("\n  ");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="185" viewBox="0 0 400 185" role="img" aria-label="${esc(title)}">
  <rect width="400" height="185" rx="6" fill="${t.bg}"/>
  <g font-family="${FONT}">
  <text x="25" y="33" fill="${t.title}" font-size="18" font-weight="600">${esc(title)}</text>
  ${rows}
  </g>
</svg>
`;
}

function langsCard(t) {
  const width = 300;
  const barW = width - 50;
  let x = 25;
  const segments = langs
    .map((l) => {
      const w = (l.pct / 100) * barW;
      const seg = `<rect x="${x.toFixed(2)}" y="48" width="${w.toFixed(2)}" height="8" fill="${l.color}"/>`;
      x += w;
      return seg;
    })
    .join("");
  const items = langs
    .map((l, i) => {
      const cx = 25 + (i % 2) * 135;
      const y = 80 + Math.floor(i / 2) * 22;
      return `<circle cx="${cx + 5}" cy="${y - 4}" r="5" fill="${l.color}"/>
  <text x="${cx + 16}" y="${y}" fill="${t.text}" font-size="12">${esc(l.name)} ${l.pct.toFixed(1)}%</text>`;
    })
    .join("\n  ");
  const height = 80 + Math.ceil(langs.length / 2) * 22 + 5;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Most used languages">
  <defs><clipPath id="bar"><rect x="25" y="48" width="${barW}" height="8" rx="4"/></clipPath></defs>
  <rect width="${width}" height="${height}" rx="6" fill="${t.bg}"/>
  <g font-family="${FONT}">
  <text x="25" y="33" fill="${t.title}" font-size="18" font-weight="600">Most Used Languages</text>
  <rect x="25" y="48" width="${barW}" height="8" rx="4" fill="${t.track}"/>
  <g clip-path="url(#bar)">${segments}</g>
  ${items}
  </g>
</svg>
`;
}

mkdirSync(outDir, { recursive: true });
for (const [suffix, theme] of [["", THEMES.light], ["-dark", THEMES.dark]]) {
  writeFileSync(join(outDir, `github-stats${suffix}.svg`), statsCard(theme));
  writeFileSync(join(outDir, `top-langs${suffix}.svg`), langsCard(theme));
}
console.log(`stats: ${JSON.stringify(stats)}`);
console.log(`languages: ${langs.map((l) => `${l.name} ${l.pct.toFixed(1)}%`).join(", ")}`);
