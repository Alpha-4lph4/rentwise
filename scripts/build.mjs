import { copyFile, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const supabaseUrl = process.env.SUPABASE_URL?.trim();
const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY?.trim();

if (!supabaseUrl || !publishableKey) {
  throw new Error("Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY before building.");
}

if (new URL(supabaseUrl).protocol !== "https:") {
  throw new Error("SUPABASE_URL must use HTTPS for a production build.");
}

const outputDirectory = resolve("dist");
await mkdir(outputDirectory, { recursive: true });

for (const file of ["index.html", "styles.css", "app.js"]) {
  await copyFile(resolve(file), resolve(outputDirectory, file));
}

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
