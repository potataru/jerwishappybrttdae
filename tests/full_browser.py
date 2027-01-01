import os
from playwright.sync_api import sync_playwright
BASE=os.environ.get('JERVIS_TEST_BASE','http://127.0.0.1:3099/')
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 for width,height in [(360,640),(390,844)]:
  page=browser.new_page(viewport={'width':width,'height':height});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(BASE)
  page.evaluate('''() => {let s={version:2,chapter:'ch02',phase:'story',scene:'ch02.intro',line:0,view:'scene',flags:{},visits:{},decisions:{},knowledge:[],journal:[],inventory:[],firstHelper:null,trust:{},puzzles:{}};localStorage.setItem('jervis.vn.save',JSON.stringify(s));localStorage.setItem('jervis.vn.preferences',JSON.stringify({speed:0,reducedMotion:true}));}''')
  page.reload();page.locator('#continue-game').click()
  last_chapter='ch02';steps=0
  while steps<800:
   steps+=1;scene=page.locator('#app').get_attribute('data-scene')
   if scene=='ch09.free_hub':break
   chapter=scene.split('.')[0]
   if chapter!=last_chapter:
    page.reload();page.locator('#continue-game').click();assert page.locator('#app').get_attribute('data-scene')==scene;last_chapter=chapter
   if page.locator('#app').get_attribute('data-mode')=='hub':
    buttons=page.locator('#choices [data-action]');labels=buttons.all_text_contents()
    prefer={
     'ch02.edge_hub':['Собрать морозник','Собрать второй морозник','Собрать третий морозник','Осмотреть следы'],
     'ch02.clearing_hub':['Взять на руки','Присесть неподалёку','Тихо заговорить','Осмотреть арку'],
     'ch02.arch_hub':['Применить Ревелио','Вернуться к малышу'],
     'ch02.return_with_baby':['В спальню'],
     'ch03.consult_hub':['Исследовать книги самостоятельно'],
     'ch04.rune_hub':['Определить руну Жизни','Определить руну Света','Определить руну Связи','Перейти к переводу'],
     'ch06.mirrors':['Направить луч на кристалл','Повернуть зеркало 1','Повернуть зеркало 2','Повернуть зеркало 3'],
     'ch07.empty_hub':['Отправиться в теплицы.'],
     'ch07.arch_hub':['Поместить флюкс в чашу слева.','Вставить заряженный кристалл в гнездо справа.','Опустить малыша на снег.'],
     'ch08.sanctuary_hub':['Подойти к семье лунтелят.','Покинуть заповедник.'],
     'ch09.party_hub':['Подойти к торту.','Посмотреть праздничное фото.','Завершить историю.']}
    if scene=='ch06.mirrors':
     state=page.evaluate('JSON.parse(localStorage.getItem("jervis.vn.save"))')
     pick='Направить луч на кристалл' if 'Направить луч на кристалл' in labels else next('Повернуть зеркало '+str(i) for i in range(1,4) if not state['puzzles'].get('mirror'+str(i)))
    else:pick=next((x for x in prefer.get(scene,[]) if x in labels),labels[0] if labels else None)
    assert pick,('no hub action',scene)
    buttons.nth(labels.index(pick)).evaluate('(el)=>el.click()')
   else:
    choices=page.locator('#choices [data-choice]');labels=choices.all_text_contents()
    if choices.count():
     target={'ch06.night':'Лечь спать.','ch09.candles':'Посмотреть праздничное фото.','ch09.photo':'Завершить историю.'}.get(scene)
     if scene.startswith('ch04.rune_'):
      target={'life':'Жизнь','light':'Свет','bond':'Связь'}.get(scene.split('_')[-1],target)
     choices.nth(labels.index(target) if target in labels else 0).evaluate('(el)=>el.click()')
    else:page.locator('#advance').evaluate('(el)=>el.click()')
  assert scene=='ch09.free_hub',(scene,steps)
  assert not errors,errors
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  print('PASS browser',width,height,steps)
  page.close()
 browser.close()
