// Downloads themed imagery for the Mohamed Aarab automation site into public/.
// Run: node scripts/download-assets.mjs
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const OUT = "public";
const U = (id, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const assets = [
  // [remote url, local path]
  // About / portrait + avatar (developer at work)
  [U("photo-1519085360753-af0119f7cbe7", 1100), "images/about-portrait.jpg"],
  [U("photo-1531891437562-4301cf35b7e4", 400), "images/avatar-mohamed.jpg"],

  // Work projects
  [U("photo-1512941937669-90a1b58e7e9c"), "images/work-whatsapp-bot.jpg"], // phone messaging apps
  [U("photo-1551288049-bebda4e38f71"), "images/work-lead-pipeline.jpg"], // analytics dashboard
  [U("photo-1517694712202-14dd9538aa97"), "images/work-telegram-bot.jpg"], // code on screen
  [U("photo-1560518883-ce09059eeffa"), "images/work-listing-sync.jpg"], // real estate / house

  // Process steps
  [U("photo-1454165804606-c3d57bc86b40"), "images/process-discover.jpg"], // notes / metrics
  [U("photo-1555066931-4365d14bab8c"), "images/process-build.jpg"], // code editor
  [U("photo-1518770660439-4636190af475"), "images/process-automate.jpg"], // circuitry / systems

  // FAQ
  [U("photo-1486312338219-ce68d2c6f44d"), "images/faq.jpg"], // laptop on desk
];

async function download(url, local) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const dest = join(OUT, local);
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, buf);
  console.log(`✓ ${local} (${(buf.length / 1024).toFixed(0)} KB)`);
}

async function run() {
  for (let i = 0; i < assets.length; i += 4) {
    const batch = assets.slice(i, i + 4);
    await Promise.all(
      batch.map(([u, l]) => download(u, l).catch((e) => console.error(`✗ ${l}: ${e.message}`)))
    );
  }
  console.log("Done.");
}

run();
