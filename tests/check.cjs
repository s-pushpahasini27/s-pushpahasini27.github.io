const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 await Promise.all([[390,844],[1366,768],[820,1100],[320,650]].map(async ([width,height])=>{
 const mobile=width<681;
 const page=await browser.newPage({viewport:{width,height},hasTouch:mobile,isMobile:mobile});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('requestfailed',req=>errors.push(req.url()));
 page.setDefaultTimeout(8000);
 await page.goto(pathToFileURL(path.resolve('index.html')).href);
 await page.evaluate(()=>document.fonts.ready);
 const snap=async name=>{
 await page.waitForTimeout(1250);
 await page.screenshot({path:'checks/'+width+'-'+name+'.jpg',quality:84});
 };
 const click=async selector=>mobile?page.tap(selector):page.click(selector);
 await snap('hello');
 assert(await page.locator('#tray').isHidden());
 await click('.signature');await snap('menu');
 await click('.draw');await snap('draw');
 await page.mouse.move(100,250);await page.mouse.down();await page.mouse.move(199,320,{steps:12});await page.mouse.up();
 assert(await page.evaluate(()=>paths.length===1));
 await click('#undo');
 assert(await page.evaluate(()=>paths.length===0));
 await click('#done');
 await click('.signature');await click('nav .work');
 await snap('work');
 if(!mobile){
   await page.locator('.file').nth(1).hover();await snap('hover');
   await click('.file:nth-child(2)');
 }else await click('.file:nth-child(1)');
 assert.match(await page.innerText('#modal-title'),mobile?/TraceON/:/PocketDirector/);await snap('detail');
 await click('#another');await click('.dismiss');
 await click('.signature');await click('nav .diary');await snap('diary');
 assert(await page.evaluate(()=>document.querySelector('.book-left').getBoundingClientRect().bottom<document.querySelector('.book-right').getBoundingClientRect().top||innerWidth>680));
 await click('#tv');await click('.page-next');await snap('achievement');
 assert.match(await page.innerText('.book-right'),/third place/);
 await click('.photos');await snap('photos');await click('.dismiss');
 await click('.signature');await click('nav .say');await snap('contact');
 assert.equal(await page.getAttribute('.email','href'),'mailto:somisettypushpahasini07@gmail.com');
 await click('.cv');await snap('resume');
 if(!mobile)await page.pdf({path:'checks/'+width+'.pdf',format:'A4',margin:{top:'1cm',left:'1cm',bottom:'1cm',right:'1cm'}});
 await click('.dismiss');
 await click('.signature');await click('nav .hello');await page.waitForTimeout(950);
 await click('.to-work');await page.waitForTimeout(1200);
 await click('.file:nth-child(4)');assert.match(await page.innerText('#modal-title'),/SmartNest/);
 await click('.dismiss');
 await click('.signature');await click('nav .draw');assert(await page.locator('#palette').isVisible());
  assert.deepEqual(errors,[]);
 console.log(width,'passed');
 await page.close();
 }));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
