// Copia .agents/skills para .claude/skills: o Claude Code só lê .claude/skills e symlinks quebram no Windows.
import { cpSync, readdirSync, rmSync } from "node:fs";

for (const name of readdirSync(".agents/skills")) {
  const target = `.claude/skills/${name}`;
  rmSync(target, { recursive: true, force: true });
  cpSync(`.agents/skills/${name}`, target, { recursive: true });
}
