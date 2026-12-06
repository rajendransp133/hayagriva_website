// Copies the starter content into Supabase. Run once after schema.sql:
//   npm run seed
// Needs NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local.
import { readFileSync, existsSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import * as seed from "../src/lib/seed-data";

if (existsSync(".env.local")) {
  for (const line of readFileSync(".env.local", "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local first.");
  process.exit(1);
}
const db = createClient(url, key, { auth: { persistSession: false } });

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const strip = <T extends { id?: string }>(rows: T[]) => rows.map(({ id, ...r }) => r);

async function fill(table: string, rows: object[]) {
  const { count } = await db.from(table).select("id", { count: "exact", head: true });
  if (count) return console.log(`· ${table}: already has ${count} rows, skipped`);
  if (!rows.length) return console.log(`· ${table}: nothing to add`);
  const { error } = await db.from(table).insert(rows);
  console.log(error ? `✗ ${table}: ${error.message}` : `✓ ${table}: ${rows.length} rows`);
}

(async () => {
  const { error } = await db.from("settings").upsert({ ...seed.seedSettings, published: true });
  console.log(error ? `✗ settings: ${error.message}` : "✓ settings");
  await fill("notices", strip(seed.seedNotices));
  await fill("albums", strip(seed.seedAlbums));
  await fill("banners", strip(seed.seedBanners));
  await fill("popups", strip(seed.seedPopups));
  await fill("disclosures", strip(seed.seedDisclosures));
  await fill("events", strip(seed.seedEvents));
  await fill("resources", strip(seed.seedResources));
  await fill("backgrounds", strip(seed.seedBackgrounds));
})();
