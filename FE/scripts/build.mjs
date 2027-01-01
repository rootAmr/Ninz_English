import fs from 'node:fs/promises';
import {build} from 'esbuild';
import {prepare} from './data.mjs';
const target = process.argv[2];
if (!['preview','public','vercel'].includes(target)) throw Error('Gunakan preview, public atau vercel');
const mode = target === 'preview' ? 'preview' : 'public';
const preview = target === 'preview' || (
  target === 'vercel' && process.env.VERCEL_ENV === 'preview' &&
  process.env.ENABLE_DRAFT_PREVIEW === 'true'
);
const data = prepare(JSON.parse(await fs.readFile('src/programs.json','utf8')),preview);
const temp = await fs.mkdtemp('.build-');
try {
  await fs.cp('src/static',temp,{recursive:true});
  await build({entryPoints:['src/app.jsx'],bundle:true,outfile:temp+'/app.js',
    external:['./scene.js'],define:{CATALOG_DATA:JSON.stringify(data),INTERNAL_PREVIEW:JSON.stringify(preview)}});
  await build({entryPoints:['src/scene.js'],bundle:true,format:'esm',outfile:temp+'/scene.js',minify:true});
  await fs.rm(mode,{recursive:true,force:true});
  await fs.rename(temp,mode);
  console.log(mode, data.programs.length,'program,',data.packages.length,'paket');
} finally { await fs.rm(temp,{recursive:true,force:true}); }
