import {execFileSync} from 'node:child_process';

const {VERCEL_ENV, SITE_ORIGIN, ENABLE_DRAFT_PREVIEW} = process.env;
const run = (...args) => execFileSync(process.execPath, args, {stdio: 'inherit'});

if (VERCEL_ENV === 'production' && SITE_ORIGIN) {
  run('scripts/release.mjs');
} else {
  run('scripts/build.mjs', ENABLE_DRAFT_PREVIEW === 'false' ? 'public' : 'demo');
}
