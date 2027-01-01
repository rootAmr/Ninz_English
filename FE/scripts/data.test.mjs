import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {prepare} from './data.mjs';
const read = () => JSON.parse(fs.readFileSync('src/programs.json'));
for (const [name, change, expected] of [
  ['orphan package',d=>d.packages[0].programId='missing',/general-english-standard: programId/],
  ['duplicate program',d=>d.programs.push(d.programs[0]),/general-english: id/],
  ['zero meetings',d=>d.packages[0].meetings=0,/meetings/],
  ['inflated promo',d=>d.promos[0].price=99999999,/promos .*price/],
  ['reversed period',d=>Object.assign(d.promos[0],{start:'2026-12-22',end:'2026-12-21'}),/end before start/],
  ['approved undated promo',d=>d.promos[0].status='approved',/start/]
]) test(name,()=>{const d=read();change(d);assert.throws(()=>prepare(d,true),expected);});

test('public selection follows approval, references and field allowlist',()=>{
  const d=read();
  d.programs[0].status='approved';
  for(const p of d.packages) p.status='approved';
  d.contacts[0].status='approved';
  d.programs[0].editorialNote='PRIVATE_TEST';
  d.tutors[0].name='PRIVATE_TEST';
  const out=prepare(d,false);
  assert.deepEqual(out.packages.map(p=>p.programId),Array(3).fill('general-english'));
  assert.equal(out.contacts.length,0);
  assert.ok(!JSON.stringify(out).includes('PRIVATE_TEST'));
  assert.equal(prepare(read(),true).packages.length,11);
});

import {activePromotion} from '../src/pricing.mjs';
test('promo date boundaries and draft exclusion',()=>{
 const p={packageId:'ielts-premium',status:'approved',price:1500000,start:'2026-12-12',end:'2026-12-13',timeZone:'Asia/Makassar'};
 for(const [time,active] of [['2026-12-11T15:59:59Z',false],['2026-12-11T16:00:00Z',true],['2026-12-13T15:59:59Z',true],['2026-12-13T16:00:00Z',false]]){
  assert.equal(!!activePromotion([p],p.packageId,new Date(time)),active);
 }
 assert.equal(activePromotion([{...p,status:'draft'}],p.packageId,new Date('2026-12-12')),undefined);
});
