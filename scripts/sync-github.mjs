import fs from 'node:fs/promises';
import path from 'node:path';

const USERNAME = 'JiangTaot';
const OUT_FILE = path.resolve(process.cwd(), 'src/data/github.json');

async function main() {
  const headers = {
    'User-Agent': 'jtworld-astro-sync',
    Accept: 'application/vnd.github+json',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${USERNAME}`, { headers }),
    fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`, { headers }),
  ]);

  if (!userRes.ok || !reposRes.ok) {
    throw new Error(`GitHub API error: user=${userRes.status}, repos=${reposRes.status}`);
  }

  const user = await userRes.json();
  const repos = await reposRes.json();

  const payload = {
    syncedAt: new Date().toISOString(),
    user: {
      login: user.login,
      avatar_url: user.avatar_url,
      public_repos: user.public_repos,
      followers: user.followers,
      created_at: user.created_at,
    },
    repos: repos.map((r) => ({
      name: r.name,
      description: r.description || '',
      language: r.language || (r.fork ? 'Reference' : 'Other'),
      stars: r.stargazers_count || 0,
      forks: r.forks_count || 0,
      fork: Boolean(r.fork),
      html_url: r.html_url,
      created_at: r.created_at,
      updated_at: r.updated_at,
      featured: !r.fork && r.name !== 'test',
    })),
  };

  await fs.writeFile(OUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf-8');
  console.log(`Synced ${payload.repos.length} repositories for ${USERNAME} -> ${OUT_FILE}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
