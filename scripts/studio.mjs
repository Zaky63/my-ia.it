// Clona o aggiorna in esterni/postmortem la copia dello studio, che si legge soltanto.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { CARTELLA_STUDIO, REPO_STUDIO } from '../src/lib/repo-studio.mjs';

// Senza le variabili GIT_* un eventuale hook chiamante non può dirottare git su questo repository.
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_')));
const git = (...args) => execFileSync('git', args, { stdio: 'inherit', env });

if (existsSync(join(CARTELLA_STUDIO, '.git'))) {
  git('-C', CARTELLA_STUDIO, 'pull', '--ff-only');
} else if (existsSync(CARTELLA_STUDIO)) {
  console.error(`${CARTELLA_STUDIO} esiste ma non è un clone Git: spostala e riprova.`);
  process.exit(1);
} else {
  mkdirSync(dirname(CARTELLA_STUDIO), { recursive: true });
  git('clone', `${REPO_STUDIO}.git`, CARTELLA_STUDIO);
}
