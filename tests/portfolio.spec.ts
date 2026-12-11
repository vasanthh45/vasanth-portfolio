import {test,expect} from '@playwright/test';
test.use({channel:'chrome',reducedMotion:'reduce'});
test('responsive recruiter navigation, case studies, guide and terminal',async({page,context})=>{
 test.setTimeout(120000);
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:3000');
 for(const width of [360,390,768,1024,1440]){
  await page.setViewportSize({width,height:900});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  if(width===390||width===1440)await page.screenshot({path:'test-results/hero-'+width+'.png'});
  if(width===360){await page.getByRole('button',{name:'Toggle navigation'}).click();await page.locator('nav').getByRole('link',{name:'Projects',exact:true}).click();await expect(page).toHaveURL(/#projects$/);await page.locator('.brand').first().click()}
 }
 await expect(page.locator('#contact a[href^="mailto:"]')).toHaveAttribute('href','mailto:vasanthprabhu24@gmail.com');
 for(const section of ['#home','#contact']){
  await expect(page.locator(section).getByRole('link',{name:'GitHub'})).toHaveAttribute('href','https://github.com/vasanthh45');
  await expect(page.locator(section).getByRole('link',{name:'LinkedIn'})).toHaveAttribute('href','https://www.linkedin.com/in/vasanth-cse/');
 }
 await page.getByText('Explore My Work',{exact:true}).click();
 await expect(page.locator('article')).toHaveCount(3);
 for(const summary of await page.locator('summary').all()){await summary.click();await expect(summary.locator('..')).toHaveAttribute('open','')}
 await page.getByRole('button',{name:'Recall@5'}).click();await expect(page.locator('.compare')).toContainText('70%');
 await page.locator('.preview').getByRole('button',{name:'Practice',exact:true}).click();await expect(page.locator('.project2 .preview')).toContainText('personalized practice questions');
 const repos=page.getByRole('link',{name:'View GitHub Repository'});
 for(const [i,slug] of ['JARVIS-AI-Voice-Assistant','SmartDocs','teachback-ai'].entries()){
  await expect(repos.nth(i)).toHaveAttribute('href','https://github.com/vasanthh45/'+slug);
  await expect(repos.nth(i)).toHaveAttribute('target','_blank');
  await expect(repos.nth(i)).toHaveAttribute('rel','noopener noreferrer');
 }
 for(const label of ['Search interface','FAQ results']){
  await page.getByRole('button',{name:label,exact:true}).click();
  const image=page.getByRole('img',{name:'SmartDocs application — '+label});
  await expect.poll(()=>image.evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
 }
 for(const width of [390,1440]){
  await page.setViewportSize({width,height:900});
  for(const [name,selector] of [['portrait','.sculpt'],['jarvis','.project0 .browserFrame']]){
   const frame=page.locator(selector);
   await frame.scrollIntoViewIfNeeded();
   await expect.poll(()=>frame.locator('img').evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
   await frame.screenshot({path:'test-results/'+name+'-'+width+'.png'});
  }
 }
 await expect(page.locator('.sculpt img[src*="sculpture"]')).toHaveCount(0);
 await expect(page.getByRole('link',{name:'Open full-size screenshot'})).toHaveAttribute('href','/images/projects/jarvis.webp');
 await expect(page.locator('.project2 .preview')).toContainText('Conceptual preview');
 await page.getByRole('button',{name:'Ask My Portfolio',exact:true}).click();await page.getByRole('button',{name:'Tell me about JARVIS.'}).click();await expect(page.locator('dialog:modal pre')).toContainText('LiveKit');
 await expect(page.locator('#home')).toContainText('Open to relocation across India');
 await expect(page.locator('#contact')).toContainText('Immediate joiner');
 await page.getByRole('button',{name:'Is he open to relocation across India?'}).click();
 const relocation=page.locator('dialog:modal pre').last();
 for(const phrase of ['Madurai, Tamil Nadu, India','Open to relocation across India','On-site and hybrid','Immediate joiner']) await expect(relocation).toContainText(phrase);
 await page.getByLabel('Question',{exact:true}).fill('AI development tools');await page.getByLabel('Question',{exact:true}).press('Enter');await expect(page.locator('dialog:modal pre').last()).toContainText('Google Antigravity');
 await page.getByLabel('Question',{exact:true}).fill('unrecognized');await page.getByLabel('Question',{exact:true}).press('Enter');await expect(page.locator('dialog:modal')).toContainText('couldn’t match');await page.keyboard.press('Escape');
 await page.getByRole('button',{name:'Developer terminal'}).click();const input=page.getByLabel('Command',{exact:true});for(const command of ['help','whoami','about','skills','projects','experience','education','achievements','certifications','contact','github','linkedin']){await input.fill(command);await input.press('Enter')}await expect(page.locator('dialog:modal pre')).toHaveCount(12);await expect(page.locator('dialog:modal pre').nth(3)).toContainText('OpenAI Codex');await expect(page.locator('dialog:modal pre').nth(2)).toContainText('exploring different approaches to information retrieval');await input.press('ArrowUp');await expect(input).toHaveValue('linkedin');await input.fill('clear');await input.press('Enter');await expect(page.locator('dialog:modal pre')).toHaveCount(0);await page.keyboard.press('Escape');
 await context.grantPermissions(['clipboard-read','clipboard-write']);await page.getByRole('button',{name:'Copy email'}).click();await expect(page.getByText('Copied',{exact:true})).toBeVisible();expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe('vasanthprabhu24@gmail.com');expect(errors).toEqual([]);
});
