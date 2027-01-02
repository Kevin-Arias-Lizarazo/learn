// Exports the web app that the journeys use. It talks to whoever serves it.
import { execSync } from "node:child_process";
import { join } from "node:path";

execSync(`npx expo export --platform web --output-dir "${join(import.meta.dirname, "web")}"`, {
  cwd: join(import.meta.dirname, "../apps/mobile"),
  env: { ...process.env, EXPO_PUBLIC_API_URL: "", CI: "1" },
  stdio: "inherit"
});
