// Tells Bing, Yandex, Seznam and Naver (via IndexNow) that the site's pages
// changed, so they recrawl right away. Bing's index powers ChatGPT search,
// Microsoft Copilot, DuckDuckGo and Yahoo, so this also helps AI answers.
//
// Run after a deploy has finished:  npm run indexnow
// The key file public/<KEY>.txt must be live at https://www.360devrise.com/<KEY>.txt
const SITE = 'https://www.360devrise.com';
const HOST = 'www.360devrise.com';
const KEY = '61323db3ae41016f959d69706e8f7e85';

const keyRes = await fetch(`${SITE}/${KEY}.txt`);
if (!keyRes.ok || (await keyRes.text()).trim() !== KEY) {
  console.error(`Key file ${SITE}/${KEY}.txt is not live yet. Deploy first, then run this again.`);
  process.exit(1);
}

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const extra of ['/llms.txt', '/llms-full.txt']) urlList.push(SITE + extra);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: submitted ${urlList.length} URLs -> HTTP ${res.status} ${res.statusText}`);
if (res.status >= 300) {
  console.log(await res.text());
  process.exit(1);
}
