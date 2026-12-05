import { cp, readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.PORTFOLIO_HOST || "joaoexconde18.vercel.app";
if (!host || !/^[a-z0-9][a-z0-9.-]+$/i.test(host)) {
  throw new Error("Enable Vercel system environment variables or set PORTFOLIO_HOST to the project's production hostname.");
}
await cp("site", "dist", { recursive: true });
async function setDomain(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await setDomain(path);
    else if (/\.(html|xml|txt)$/.test(entry.name)) {
      const text = await readFile(path, "utf8");
      await writeFile(path, text.replaceAll("https://SITE_URL", "https://" + host));
    }
  }
}
await setDomain("dist");
