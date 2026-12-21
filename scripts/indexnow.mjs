// Tell Bing (and other IndexNow search engines: Yandex, Seznam, Naver) that pages changed, so they recrawl fast.
// Bing's index also feeds ChatGPT search and Copilot answers.
//
// Usage, after a deploy is live:
//   npm run indexnow                       -> submits every URL in the live sitemap
//   npm run indexnow -- /alvas-school /blog/some-post   -> submits only these paths
//
// The site URL comes from NEXT_PUBLIC_SITE_URL (or SITE_URL). The key must match public/<key>.txt.

const KEY = "73bbffedbb921e1d6fb3976c0cfab803";

const site = (process.env.SITE_URL ?? process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");
if (!/^https:\/\//.test(site)) {
  console.error("Set NEXT_PUBLIC_SITE_URL (or SITE_URL) to the live https:// address, e.g.\n  SITE_URL=https://example.com npm run indexnow");
  process.exit(1);
}
const host = new URL(site).host;

// Check the key file is live first; search engines reject the submission otherwise.
const keyRes = await fetch(`${site}/${KEY}.txt`);
if (!keyRes.ok || (await keyRes.text()).trim() !== KEY) {
  console.error(`Key file ${site}/${KEY}.txt is not live yet. Deploy first, then run this again.`);
  process.exit(1);
}

let urls = process.argv.slice(2).map((p) => new URL(p, site).toString());
if (urls.length === 0) {
  const xml = await (await fetch(`${site}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}
urls = urls.filter((u) => new URL(u).host === host);
if (urls.length === 0) {
  console.error(`No URLs on ${host} to submit. Is the sitemap using the live domain?`);
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key: KEY, keyLocation: `${site}/${KEY}.txt`, urlList: urls }),
});

// 200 = accepted, 202 = accepted and key still being validated.
console.log(`IndexNow: HTTP ${res.status} for ${urls.length} URL(s)`);
for (const u of urls) console.log(`  ${u}`);
if (res.status >= 400) {
  console.error(await res.text());
  process.exit(1);
}
