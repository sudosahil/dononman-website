// Deploy the static export to the Vercel project "dononman-preview" (the staging link Harshal uses).
// next build wipes out/, and with it any Vercel link inside it, so the project is named on every run;
// a bare "vercel deploy" would otherwise create a new project.
import { execSync } from "node:child_process";
import { copyFileSync, rmSync } from "node:fs";

const run = (cmd) => execSync(cmd, { cwd: "out", stdio: "inherit" });
copyFileSync("vercel.json", "out/vercel.json");
rmSync("out/.taste-skill", { recursive: true, force: true });
run("npx -y vercel@latest link --yes --project dononman-preview");
rmSync("out/.env.local", { force: true }); // the link writes a token file; it must never be uploaded
run("npx -y vercel@latest deploy --prod --yes");
