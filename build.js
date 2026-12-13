// Build script: copies the site into dist/ and turns the post files
// (content/posts/*.md) into one posts.json that the website loads.
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { marked } = require('marked');

const root = __dirname;
const siteDir = path.join(root, 'site');
const outDir = path.join(root, 'dist');
const postsDir = path.join(root, 'content', 'posts');

fs.rmSync(outDir, { recursive: true, force: true });
fs.cpSync(siteDir, outDir, { recursive: true });

const posts = [];
if (fs.existsSync(postsDir)) {
  for (const file of fs.readdirSync(postsDir)) {
    if (!file.endsWith('.md')) continue;
    const { data, content } = matter(fs.readFileSync(path.join(postsDir, file), 'utf8'));
    const slug = file.replace(/\.md$/, '');
    const when = data.date ? new Date(data.date) : new Date(0);
    posts.push({
      slug,
      title: data.title || slug,
      date: isNaN(when) ? new Date(0).toISOString() : when.toISOString(),
      summary: data.summary || '',
      cover: data.cover || '',
      photos: (data.photos || [])
        .map((p) => (typeof p === 'string' ? p : p && p.image))
        .filter(Boolean),
      html: marked.parse(content),
      words: content.split(/\s+/).filter(Boolean).length,
    });
  }
}
posts.sort((a, b) => b.date.localeCompare(a.date));
fs.writeFileSync(path.join(outDir, 'posts.json'), JSON.stringify(posts));

const settingsFile = path.join(root, 'content', 'settings.json');
const settings = fs.existsSync(settingsFile) ? fs.readFileSync(settingsFile, 'utf8') : '{}';
fs.writeFileSync(path.join(outDir, 'settings.json'), settings);

console.log(`Built ${posts.length} post(s) into dist/`);
