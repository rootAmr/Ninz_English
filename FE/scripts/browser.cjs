const {chromium}=require('@playwright/test');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const width of [320,768,1440]){
  await page.setViewportSize({width,height:900});
  await page.goto('http://127.0.0.1:4173/');
  await page.waitForSelector('.program-card');
  assert.equal(await page.locator('.program-card').count(),4);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.locator('a[href="#detail-ielts"]').click();
  await page.waitForSelector('#detail-ielts');assert.equal(await page.locator('.package').count(),4);
  assert.match(await page.locator('.package').nth(1).innerText(),/20 pertemuan/);
  await page.locator('a[href="#detail-mentoring"]').click();await page.waitForSelector('#detail-mentoring');
  assert.equal(await page.locator('.package').count(),0);
  await page.locator('article a[href="#kontak"]').click();
  if(width===320){
   await page.locator('.menu-toggle').click();await page.keyboard.press('Escape');
   assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'),'false');
  }
 }
 await page.goto('http://127.0.0.1:4173/');
 await page.waitForSelector('.cover-stage[data-ready="true"]',{timeout:20000});
 await page.screenshot({path:'/tmp/ninz-desktop.png',fullPage:true});
 await page.emulateMedia({reducedMotion:'reduce'});await page.reload();
 await page.waitForSelector('.book');assert.equal(await page.locator('canvas').count(),0);
 assert.deepEqual(errors,[]);
 await browser.close();console.log('Browser PASS: 320/768/1440, IELTS, mentoring, menu, 3D, reduced motion, no page errors.');
})().catch(e=>{console.error(e);process.exit(1)});
