from playwright.sync_api import sync_playwright
from pathlib import Path
import json
OUT=Path('/workspace/ch01-review');OUT.mkdir(exist_ok=True)
errors=[]
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 for size in [(360,640),(390,844)]:
  page=browser.new_page(viewport={'width':size[0],'height':size[1]});page.on('pageerror',lambda e:errors.append(str(e)));page.goto('http://127.0.0.1:3099/');page.evaluate('localStorage.setItem("jervis.vn.preferences",JSON.stringify({speed:0,reducedMotion:true}))');page.reload();page.locator('#new-game').click()
  def scene():return page.locator('#app').get_attribute('data-scene')
  def advance():page.locator('#advance').click()
  def dialogue(choice=0):
   for _ in range(70):
    if page.locator('#conversation').is_hidden() or scene().startswith('ch02.'):return
    if page.locator('#choices .choice').count():page.locator('#choices .choice').nth(choice).click()
    else:advance()
   raise AssertionError('dialogue loop')
  dialogue();assert scene()=='ch01.common_room';assert page.locator('#open-map').is_visible()
  page.locator('[data-npc="izzy"]').click();dialogue(0);assert scene()=='ch01.common_room'
  page.locator('#open-map').click();assert scene()=='ch01.map_intro';assert page.locator('.speaker-row').is_hidden();dialogue();assert page.locator('#map-screen').is_visible()
  page.screenshot(path=str(OUT/f'{size[0]}-map.png'))
  for location,npc in [('stadium','adi'),('greenhouse','ses'),('library','lina'),('courtyard','thea')]:
   page.locator(f'.map-point[data-location="{location}"]').click();assert scene()=='ch01.'+location+'_arrival';dialogue();assert scene()=='ch01.'+location
   page.screenshot(path=str(OUT/f'{size[0]}-{location}.png'))
   page.locator(f'[data-npc="{npc}"]').click();dialogue();assert scene()=='ch01.'+location
   page.locator('#open-map').click()
  page.locator('.map-point[data-location="hall"]').click();assert page.locator('#modal').is_visible();page.get_by_role('button',name='Ещё немного погулять').click();assert scene()=='ch01.courtyard'
  page.locator('#open-map').click();page.locator('.map-point[data-location="hall"]').click();page.get_by_role('button',name='Пойти на завтрак').click();assert scene()=='ch01.hall'
  dialogue(0);assert scene()=='ch02.intro';saved=page.evaluate('JSON.parse(localStorage.getItem("jervis.vn.save"))');assert saved['flags']['chapter_complete']
  page.reload();page.locator('#continue-game').click();assert scene()=='ch02.intro'
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');page.close()
 browser.close()
print('PASS browser chapter 01; errors',errors)
assert not errors
