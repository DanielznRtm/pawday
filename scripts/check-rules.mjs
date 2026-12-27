// Fails when Git holds something that breaks the competition rules.
// It reads the staged content, so it checks exactly what will be committed.
import { execFileSync } from "node:child_process";
import { basename } from "node:path";

const MAX_BYTES = 1024 * 1024;
const CREDITS_FILE = "public/CREDITS.md";

const DATA_FILE = /\.(csv|tsv|zip|parquet)$/i;
const DATASET_HEADER = /^\W*Type,Name,Age,Breed1,/m;
const IMAGE_FILE = /\.(jpe?g|png|webp|gif|avif)$/i;
// Dataset photos are named after the pet id, such as 0a1b2c3d4-1.jpg.
const DATASET_PHOTO = /^[0-9a-f]{9}-\d+\./i;
// The name "PetFinder.my" is fine in a text. A web address is not.
const SITE_ADDRESSES = [/petfinder\.my/, /[/.]petfinder\.my|petfinder\.my\//i];

function git(...args) {
  return execFileSync("git", args, {
    encoding: "utf8",
    maxBuffer: 64 * MAX_BYTES,
  });
}

const files = git("ls-files", "-z", "--format=%(objectsize) %(path)")
  .split("\0")
  .filter(Boolean)
  .map((line) => {
    const space = line.indexOf(" ");
    return { size: Number(line.slice(0, space)), path: line.slice(space + 1) };
  });

const credits = files.some((file) => file.path === CREDITS_FILE)
  ? git("cat-file", "blob", `:${CREDITS_FILE}`)
  : "";

function findProblem({ path, size }) {
  if (DATA_FILE.test(path)) return "arquivo de dados não entra no Git";
  if (size > MAX_BYTES) return "maior que 1 MB";

  if (IMAGE_FILE.test(path)) {
    if (DATASET_PHOTO.test(basename(path))) {
      return "nome igual ao das fotos da competição";
    }
    if (!credits.includes(basename(path))) {
      return `foto sem origem registrada em ${CREDITS_FILE}`;
    }
    return null;
  }

  const content = git("cat-file", "blob", `:${path}`);
  if (DATASET_HEADER.test(content)) return "contém linhas do CSV da competição";

  const mayMentionSite = path.endsWith(".md") || path.startsWith(".claude/");
  if (!mayMentionSite && SITE_ADDRESSES.some((site) => site.test(content))) {
    return "código com endereço do site do PetFinder";
  }
  return null;
}

const problems = files
  .map((file) => ({ path: file.path, reason: findProblem(file) }))
  .filter((problem) => problem.reason);

for (const { path, reason } of problems) {
  console.error(`✖ ${path}: ${reason}`);
}

if (problems.length > 0) {
  console.error("\nVeja 'Regras da competição' no AGENTS.md.");
  process.exitCode = 1;
} else {
  console.log(`✔ ${files.length} arquivos seguem as regras da competição.`);
}
