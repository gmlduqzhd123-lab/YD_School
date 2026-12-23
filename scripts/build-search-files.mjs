// 검색 등록용 파일(sitemap.xml, rss.xml)과 index.html의 자바스크립트 없는 앱 목록을 catalog-data.js로 만든다.
// 앱을 넣거나 뺀 뒤 `npm run build:search`를 실행한다. `--check`는 최신 상태인지만 확인한다.
import { readFile, writeFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";

const root = new URL("../", import.meta.url);
const read = path => readFile(new URL(path, root), "utf8").catch(error => {
  if (error.code === "ENOENT") return "";
  throw error;
});
const { apps } = runInNewContext(await read("assets/catalog-data.js") + "\n;({ apps });");
const index = await read("index.html");
const pick = pattern => {
  const value = index.match(pattern)?.[1];
  if (!value) throw new Error(`index.html에서 ${pattern}을 찾지 못했습니다.`);
  return value;
};
const url = pick(/<link rel="canonical" href="([^"]+)">/);
const title = pick(/<title>([^<]+)<\/title>/);
const description = pick(/<meta name="description" content="([^"]+)">/);
const escape = text => text.replace(/[&<>"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]);

const list = apps.map(app =>
  `      <li><a href="${escape(app.url)}">${escape(app.title)}</a> (${escape(app.creator)}, ${escape(app.topics.join("·"))}): ${escape(app.desc)}</li>`
).join("\n");
const block = /(<!-- app-list:start -->\n)[\s\S]*?( *<!-- app-list:end -->)/;
if (!block.test(index)) throw new Error("index.html에 app-list 표시가 없습니다.");
const nextIndex = index.replace(block, (_, start, end) => `${start}${list}\n${end}`);

const sitemap = date => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${url}</loc>
    <lastmod>${date.toISOString().slice(0, 10)}</lastmod>
  </url>
</urlset>
`;
const body = `<p>${description}입니다. 앱 ${apps.length}개를 주제, 대상 학년, 소요 시간으로 찾을 수 있습니다.</p>\n<ul>\n${list.replace(/^ {6}/gm, "")}\n</ul>`;
const rss = date => `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>엽떡스쿨</title>
    <link>${url}</link>
    <description>${description}</description>
    <language>ko</language>
    <atom:link href="${url}rss.xml" rel="self" type="application/rss+xml"/>
    <item>
      <title>${title}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${date.toUTCString()}</pubDate>
      <description>${escape(body)}</description>
    </item>
  </channel>
</rss>
`;

// 내용이 그대로면 날짜도 그대로 둔다.
const oldRSS = await read("rss.xml");
const oldSitemap = await read("sitemap.xml");
const oldDate = new Date(oldRSS.match(/<pubDate>([^<]+)</)?.[1] ?? NaN);
const current = !Number.isNaN(oldDate.getTime()) && rss(oldDate) === oldRSS
  && sitemap(oldDate) === oldSitemap && nextIndex === index;

if (current) {
  console.log(`검색 등록 파일이 최신입니다. 앱 ${apps.length}개`);
} else if (process.argv.includes("--check")) {
  console.error("검색 등록 파일이 앱 목록과 다릅니다. `npm run build:search`를 실행하세요.");
  process.exitCode = 1;
} else {
  const now = new Date();
  await Promise.all([
    writeFile(new URL("index.html", root), nextIndex),
    writeFile(new URL("sitemap.xml", root), sitemap(now)),
    writeFile(new URL("rss.xml", root), rss(now))
  ]);
  console.log(`검색 등록 파일을 만들었습니다. 앱 ${apps.length}개`);
}
