import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const supabaseUrl = process.env.SUPABASE_URL?.trim();
const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY?.trim();

if (!supabaseUrl || !publishableKey) {
  throw new Error("Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY before building.");
}

const parsedSupabaseUrl = new URL(supabaseUrl);
if (parsedSupabaseUrl.protocol !== "https:") {
  throw new Error("SUPABASE_URL must use HTTPS for a production build.");
}
const supabaseOrigin = parsedSupabaseUrl.origin;
const supabaseRealtimeOrigin = `wss://${parsedSupabaseUrl.host}`;

const outputDirectory = resolve("dist");
await mkdir(outputDirectory, { recursive: true });

for (const file of ["index.html", "styles.css", "app.js"]) {
  await copyFile(resolve(file), resolve(outputDirectory, file));
}

const headers = (await readFile(resolve("_headers"), "utf8"))
  .replaceAll("__SUPABASE_ORIGIN__", supabaseOrigin)
  .replaceAll("__SUPABASE_REALTIME_ORIGIN__", supabaseRealtimeOrigin);
await writeFile(resolve(outputDirectory, "_headers"), headers, "utf8");

const config = {
  url: supabaseUrl,
  anonKey: publishableKey,
};
await writeFile(
  resolve(outputDirectory, "supabase-config.js"),
  `window.RENTWISE_SUPABASE_CONFIG = ${JSON.stringify(config, null, 2)};\n`,
  "utf8",
);

console.log("Rentwise production files written to dist/.");
