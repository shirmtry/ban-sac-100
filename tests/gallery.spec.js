import {test,expect} from '@playwright/test';

test('100 identities are reachable; search and demographic filters intersect',async({page})=>{
  await page.goto('./');
  await expect(page.locator('#results-count')).toContainText('100');
  await expect(page.locator('.character-card')).toHaveCount(24);
  while(await page.locator('#load-more').count())await page.locator('#load-more').click();
  await expect(page.locator('.character-card')).toHaveCount(100);
  await page.locator('[data-gender="Nữ"]').click();
  await expect(page.locator('#results-count')).toContainText('50');
  await page.locator('#age-filter').selectOption('Cao tuổi');
  const people=page.locator('.character-card');
  expect(await people.count()).toBeGreaterThan(0);
  for(const text of await people.locator('.card-info p').allTextContents()){expect(text).toContain('Nữ');expect(text).toContain('Cao tuổi');}
  await page.locator('[data-gender="all"]').click();
  await page.locator('#age-filter').selectOption('all');
  await page.locator('#search').fill('ngoc que');
  await expect(page.locator('.character-card')).toHaveCount(1);
  await expect(page.locator('.card-info h3')).toHaveText('Ngọc Quế');
  await page.locator('#search').fill('khong-co-ai-ten-nay-xyz');
  await expect(page.locator('.empty-state')).toBeVisible();
  await page.locator('#reset-filters').click();
  await expect(page.locator('#results-count')).toContainText('100');
});

test('expression and 3D gallery modes use the selected assets',async({page})=>{
  await page.goto('./');
  await page.locator('[data-expression="sad"]').click();
  await expect(page.locator('.card-art img').first()).toHaveAttribute('src',/sad.svg$/);
  await page.locator('[data-view="3d"]').click();
  await expect(page.locator('.card-art img').first()).toHaveAttribute('src',/3d[/]sad[.]png$/);
  await expect.poll(()=>page.locator('.card-art img').first().evaluate(img=>img.complete&&img.naturalWidth>0)).toBe(true);
  await expect(page.locator('[data-view="3d"]')).toHaveAttribute('aria-pressed','true');
});

test('favorites survive reload and can filter the collection',async({page})=>{
  await page.goto('./');
  await page.locator('[data-favorite="bs-001"]').click();
  await expect(page.locator('#favorite-count')).toHaveText('1');
  await page.reload();
  await expect(page.locator('[data-favorite="bs-001"]')).toHaveAttribute('aria-pressed','true');
  await page.locator('#favorites-filter').click();
  await expect(page.locator('.character-card')).toHaveCount(1);
  await page.locator('[data-favorite="bs-001"]').click();
  await expect(page.locator('.empty-state')).toBeVisible();
});

test('detail viewer switches expressions, rotates 3D and downloads a valid GLB',async({page})=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('./');
  await page.locator('[data-open="bs-004"]').first().click();
  await expect(page.locator('#character-dialog')).toBeVisible();
  await expect(page.locator('#dialog-name')).toContainText('Tuệ Lâm');
  await page.locator('[data-modal-expression="laugh"]').click();
  await expect(page.locator('#modal-art-view>img')).toHaveAttribute('src',/laugh.svg$/);
  await page.locator('[data-modal-view="3d"]').click();
  const canvas=page.locator('#modal-art-view canvas');await expect(canvas).toBeVisible();
  const before=await canvas.evaluate(c=>c.toDataURL());
  const box=await canvas.boundingBox();
  await page.mouse.move(box.x+box.width*.45,box.y+box.height*.5);
  await page.mouse.down();await page.mouse.move(box.x+box.width*.7,box.y+box.height*.52,{steps:12});await page.mouse.up();
  await expect.poll(()=>canvas.evaluate(c=>c.toDataURL())).not.toBe(before);
  await page.locator('[data-modal-expression="wink"]').click();
  const pending=page.waitForEvent('download');await page.locator('[data-download="glb"]').click();
  const dl=await pending;expect(dl.suggestedFilename()).toBe('bs-004-wink.glb');
  const stream=await dl.createReadStream(),chunks=[];for await(const chunk of stream)chunks.push(chunk);
  const binary=Buffer.concat(chunks);expect(binary.toString('utf8',0,4)).toBe('glTF');expect(binary.length).toBeGreaterThan(100000);
  await page.keyboard.press('Escape');await expect(page.locator('#character-dialog')).not.toBeVisible();
  expect(errors).toEqual([]);
});

test('direct links and mobile layout work without horizontal overflow',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto('./#nhan-vat/bs-100');
  await expect(page.locator('#dialog-name')).toContainText('Lan Chi');
  await page.keyboard.press('Escape');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.locator('[data-open="bs-001"]').first().click();
  const close=page.getByRole('button',{name:'Đóng cửa sổ'});await expect(close).toBeVisible();await close.click();
  await expect(page.locator('#character-dialog')).not.toBeVisible();
});
