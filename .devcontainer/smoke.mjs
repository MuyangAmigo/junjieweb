import { once } from "node:events";
import { createServer } from "node:http";
import { chromium } from "playwright";
import sirv from "sirv";

// Mount the production export at its GitHub Pages project path.
const base = "/junjieweb";
const serve = sirv("../site-next/out", { extensions: ["html"] });
const server = createServer((request, response) => {
  if (!request.url.startsWith(base + "/")) {
    response.writeHead(404).end();
    return;
  }
  request.url = request.url.slice(base.length);
  serve(request, response);
});
server.listen(0, "127.0.0.1");
await once(server, "listening");
const url = `http://127.0.0.1:${server.address().port}${base}`;

let browser;
try {
  browser = await chromium.launch({ channel: process.env.PW_CHANNEL });
  const page = await browser.newPage();
  await page.goto(url + "/");
  await page.waitForURL(url + "/en");
  await page.locator("#intro h1").waitFor();
  await page.locator('a[hreflang="zh"]').click();
  await page.waitForURL(url + "/zh");
  await page.locator("#intro h1").waitFor();
  await page.getByRole("link", { name: "Switch to English" }).click();
  await page.waitForURL(url + "/en");
  await page.locator("#experience").waitFor();
  console.log("PASS: Chromium opened the profile and switched English → Chinese → English");
} finally {
  await browser?.close();
  server.close();
}
