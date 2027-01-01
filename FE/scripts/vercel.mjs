import {execFileSync} from 'node:child_process';

const {VERCEL_ENV, SITE_ORIGIN} = process.env;
const run = (...args) => execFileSync(process.execPath, args, {stdio: 'inherit'});

if (VERCEL_ENV === 'production' && SITE_ORIGIN) {
  run('scripts/release.mjs');
} else {
  run('scripts/build.mjs', 'vercel');
}
