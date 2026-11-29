import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const interactivePdf = "BOTAK_Stage3_Test_Bank_Interactive.pdf";
const legacyPdf = "BOTAK_Stage2_TestBank_V1_Robot_InstantAnswers.pdf";
const pdfPaths = [`public/${interactivePdf}`, `public/materials/${legacyPdf}`];
const bankPath = "content/source/test-bank.md";
const manifestPath = "content/source-manifest.json";
const runtimePath = "src/generated/content.json";
const read = (file) => readFileSync(join(root, file), "utf8");
const soundEffects = new Set(
  Array.from(
    read("src/game/soundManager.ts").matchAll(
      /from "\.\.\/\.\.\/(sounds\/sfx\/[^"?]+)\?url"/g,
    ),
    ([, file]) => file,
  ),
);
const omitPdfLink = (markdown) =>
  markdown.replace(
    /^\[[^\]\r\n]+\]\(\/BOTAK_Stage3_Test_Bank_Interactive\.pdf\)\r?\n(?:\r?\n)?/m,
    "",
  );
const manifest = JSON.parse(read(manifestPath));
manifest.files = manifest.files.filter((file) => file.path !== legacyPdf);
const runtime = JSON.parse(read(runtimePath));
const bank = runtime.entities.find(
  (entity) => entity.id === "source-test-bank",
);
bank.body = omitPdfLink(bank.body);
const replacements = {
  [bankPath]: omitPdfLink(read(bankPath)),
  [manifestPath]: JSON.stringify(manifest, null, 2) + "\n",
  [runtimePath]: JSON.stringify(runtime, null, 2) + "\n",
};
const tracked = execFileSync(
  "git",
  [
    "ls-files",
    "-z",
    "--",
    "content/",
    "public/",
    "sounds/",
    "src/",
    "scripts/compile-content.ts",
    "scripts/sync-runtime.mjs",
    "scripts/setup-and-run.mjs",
    "index.html",
    "package.json",
    "package-lock.json",
    "tsconfig.json",
    "vite.config.ts",
    "run-dev.bat",
    "SetupAndRun.bat",
    "SetupAndRun.sh",
    "Play Online.url",
    "Play Online.webloc",
    "Play Online.desktop",
    "RUN-GAME.txt",
    ...pdfPaths.map((file) => `:(exclude,literal)${file}`),
  ],
  { cwd: root },
)
  .toString("utf8")
  .split("\0")
  .filter(Boolean);
if (
  !soundEffects.size ||
  [...soundEffects].some((file) => !tracked.includes(file))
) {
  throw new Error(
    "Export requires every soundManager effect to be tracked by Git.",
  );
}
const files = tracked.filter(
  (file) =>
    !file.startsWith("sounds/sfx/") ||
    soundEffects.has(file) ||
    file.endsWith("/License.txt"),
);
const staging = mkdtempSync(join(root, ".export-"));
const archive = join(staging, "BOTAKRPG.zip");
try {
  for (const file of files) {
    const destination = join(staging, file);
    mkdirSync(dirname(destination), { recursive: true });
    if (Object.hasOwn(replacements, file)) {
      writeFileSync(destination, replacements[file]);
    } else {
      copyFileSync(join(root, file), destination);
    }
  }
  execFileSync(
    process.platform === "linux" ? "bsdtar" : "tar",
    ["-a", "-cf", archive, "--null", "-T", "-"],
    {
      cwd: staging,
      input: files.join("\0") + "\0",
      stdio: ["pipe", "inherit", "inherit"],
    },
  );
  renameSync(archive, join(root, "BOTAKRPG.zip"));
  console.log("Created BOTAKRPG.zip");
} finally {
  rmSync(staging, { force: true, recursive: true });
}
