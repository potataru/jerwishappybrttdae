from build_story import *
chapter=part(src,'# Глава IX. Сюрприз','# Приложение А.')
section=lambda a,b=None:part(chapter,'## '+a,'## '+b if b else None)
b=Builder('ch09','Сюрприз')
adi=section('1. Аделин','2. С днём рождения!')
b.scene('intro',part(adi,'Фон: скрытая поляна с аркой, ночь.','### Если Ади была первым другом'),next='adi_gate',bg='hidden_clearing_night')
b.scene('adi_gate','',redirects=[{'conditions':eq('firstHelper','adi'),'next':'ch09.adi_knows'},{'conditions':eq('flags.extra_adi'),'next':'ch09.adi_sketch'},{'next':'ch09.adi_unaware'}])
for id,start,end in [('adi_knows','Если Ади была первым другом и знает о малыше','Если Ади видела только зарисовку'),('adi_sketch','Если Ади видела только зарисовку (дополнительная консультация)','Если Ади ничего не знает'),('adi_unaware','Если Ади ничего не знает об арке или малыше','Общее продолжение')]:
 b.scene(id,part(adi,'### '+start,'### '+end),next='adi_common',bg='hidden_clearing_night')
common=part(adi,'### Общее продолжение','**Выбор:**')
s=b.scene('adi_common',common,bg='hidden_clearing_night')
opts=part(adi,'**Выбор:**','**Общее продолжение:**');items=[]
for i,ch in enumerate(re.split(r'(?m)^- ',opts)[1:],1):
 id=f'adi_intro_choice{i}';b.scene(id,'\n'.join(ch.splitlines()[1:]),next='adi_after',bg='hidden_clearing_night');items.append((ch.splitlines()[0].strip(),id,None,None))
b.choice(s,items)
s=b.scene('adi_after',part(adi,'**Общее продолжение:**','**Действие:** Пойти с Аделин.'),bg='hidden_clearing_night')
b.choice(s,[('Пойти с Аделин.','party_intro',None,None)])
party=section('2. С днём рождения!','3. Личные разговоры')
s=b.scene('party_intro',part(party,'Фон: украшенное помещение для праздника, вечер. До начала диалога друзья находятся в комнате. Если интерфейс показывает по одному говорящему портрету, этого достаточно; их общее присутствие передаёт фон/расположение спрайтов и текст.','**Выбор (один ответ; все сходятся):**'),bg='birthday_room_evening',enter=[fx('flags.party_started')])
opts=part(party,'**Выбор (один ответ; все сходятся):**','**Общий диалог:**');items=[]
for i,ch in enumerate(re.split(r'(?m)^- ',opts)[1:],1):
 id=f'party_choice{i}';b.scene(id,'\n'.join(ch.splitlines()[1:]),next='party_after',bg='birthday_room_evening');items.append((ch.splitlines()[0].strip(),id,None,None))
b.choice(s,items)
b.scene('party_after',part(party,'**Общий диалог:**','После этого общего диалога'),next='party_hub',bg='birthday_room_evening')
people={'adi':('Аделин Эйвери','Элейн Тодд'),'eli':('Элейн Тодд','Сесилио Пирас'),'ses':('Сесилио Пирас','Лина Скотт'),'lina':('Лина Скотт','Изабелла Моррей'),'izzy':('Изабелла Моррей','Венди Гренуй'),'wendy':('Венди Гренуй','Ретея Хьюз'),'thea':('Ретея Хьюз','## 4. Торт и желание')}
acts=[]
for id,(start,end) in people.items():
 acts.append(b.action('Поговорить: '+start,'talk_'+id,{'not':eq('flags.party_talk_'+id)}))
 acts.append(b.action('Ещё раз поговорить: '+start,'repeat_'+id,eq('flags.party_talk_'+id)))
acts =[b.action('Подойти к торту.','cake_intro',{'not':eq('flags.candles_out')}),b.action('Посмотреть праздничное фото.','photo',eq('flags.candles_out')),b.action('Завершить историю.','photo',{'all':[eq('flags.candles_out'),{'not':eq('flags.photo_seen')}]}),b.action('Завершить историю.','credits',{'all':[eq('flags.candles_out'),eq('flags.photo_seen')]})]+acts
b.hub('party_hub','Друзья рядом. Можно поговорить с каждым или подойти к торту.',acts,bg='birthday_room_evening')
alltalk=section('3. Личные разговоры','4. Торт и желание')
for id,(start,end) in people.items():
 t=part(alltalk,'### '+start,'### '+end if not end.startswith('##') else end)
 if '**Выбор:**' not in t:continue
 pre,rest=t.split('**Выбор:**',1)
 # Keep authored conversation, but remove inline editorial condition instructions.
 pre='\n'.join(line for line in pre.splitlines() if not line.strip().startswith(('Если ','Иначе:','(Если ','- Если ','Результат:')))
 s=b.scene('talk_'+id,pre,bg='birthday_room_evening')
 m=re.search(r'\*\*(?:Общее продолжение|Общий диалог):\*\*',rest)
 pick=rest[:m.start()] if m else rest;common=rest[m.end():] if m else ''
 items=[]
 for i,ch in enumerate(re.split(r'(?m)^- ',pick)[1:],1):
  idchoice=f'{id}_choice{i}';b.scene(idchoice,'\n'.join(ch.splitlines()[1:]),next='talk_'+id+'_after',bg='birthday_room_evening');items.append((ch.splitlines()[0].strip(),idchoice,None,None))
 if items:
  b.hub('talk_'+id+'_choice','', [b.action(label,target,cond,effects) for label,target,cond,effects in items],bg='birthday_room_evening')
  s['next']='ch09.talk_'+id+'_choice'
 else:s['next']='ch09.talk_'+id+'_after'
 common=common.split('Повторное обращение:',1)[0].split('[Опционально:',1)[0]
 b.scene('talk_'+id+'_after',common,next='party_hub',bg='birthday_room_evening',effects=[fx('flags.party_talk_'+id)])
 repeat=re.search(r'Повторное обращение:\s*\*\*(.+?):\*\*\s*(.+)',t)
 if repeat:b.scene('repeat_'+id,'**'+repeat.group(1)+':** '+repeat.group(2),next='party_hub',bg='birthday_room_evening')
 else:b.scene('repeat_'+id,'**'+start+':** С днём рождения, Джервис.',next='party_hub',bg='birthday_room_evening')
cake=section('4. Торт и желание','5. Общее фото')
s=b.scene('cake_intro',part(cake,'Фон: праздничная комната; при действии — фокус на торте.','**Действие:** Загадать желание.'),bg='birthday_room_evening')
b.choice(s,[('Загадать желание.','wish',None,None)])
s=b.scene('wish',part(cake,'**Действие:** Загадать желание.','**Действие:** Задуть свечи.').split('Мысль не раскрывать',1)[-1],bg='birthday_room_evening')
b.choice(s,[('Задуть свечи.','candles',None,None)])
s=b.scene('candles',part(cake,'**Действие:** Задуть свечи.','[ВИЗУАЛ IX.4'),bg='birthday_room_evening',effects=[fx('flags.candles_out')])
b.choice(s,[('Вернуться к празднику.','party_hub',None,None),('Посмотреть праздничное фото.','photo',None,None)])
photo=section('5. Общее фото','6. Титры')
s=b.scene('photo',part(photo,'Фон: финальная групповая иллюстрация (если готова), иначе та же праздничная комната с друзьями и портретами.','[ВИЗУАЛ IX.5'),bg='birthday_room_evening',effects=[fx('flags.photo_seen')])
b.choice(s,[('Вернуться к празднику.','party_hub',None,None),('Завершить историю.','credits',None,None)])
credits=section('6. Титры','7. После истории')
s=b.scene('credits',part(credits,'**Надпись:**','**Техническая пометка:**'),bg='birthday_room_evening',effects=[fx('flags.credits_seen')])
b.choice(s,[('Вернуться в игру.','free_hub',None,None),('Главное меню.','free_hub',None,None)])
free=section('7. После истории')
b.hub('free_hub','После истории можно вернуться к друзьям и в заповедник.',[b.action('Вернуться к друзьям.','party_hub'),b.action('Посетить заповедник.','ch08.sanctuary_hub'),b.action('Посмотреть пустую лежанку.','empty_bedroom'),b.action('Открыть титры.','credits')],bg='birthday_room_evening',enter=[fx('flags.free_mode')],allowMap=True)
b.scene('empty_bedroom',part(free,'**В спальне:**','**В праздничной комнате:**'),next='free_hub',bg='bedroom_day')
b.append(b.scenes['ch09.talk_adi_after'],'**Аделин Эйвери:** И не вздумай сегодня опять заводить разговор о моей свадьбе. Это твой день, воспользуйся ситуацией.',eq('decisions.group_b','1'))
b.append(b.scenes['ch09.talk_ses'],'**Сесилио Пирас:** И это, кстати, не потому, что ты принёс мне морозник. Хотя я до сих пор очень благодарен.',eq('flags.hellebore_delivered'))
b.append(b.scenes['ch09.talk_ses'],'**Сесилио Пирас:** И не думай сегодня о моём морознике. Сегодня работа отменяется.',{'not':eq('flags.hellebore_delivered')})
b.append(b.scenes['ch09.talk_ses'],'**Сесилио Пирас:** Кстати, твой вчерашний секрет больше не шевелится под мантией?\n**Джервис Уоттс:** Всё в порядке.\n**Сесилио Пирас:** Ладно. Не буду допытываться.',{'all':[eq('flags.ses_noticed_cloak'),{'not':eq('firstHelper','ses')}]})
b.append(b.scenes['ch09.talk_thea'],'**Ретея Хьюз:** Как-нибудь после праздника устроим снежную баталию, а? Только давай сегодня торт сначала спасём от Сеса.',{'not':eq('visits.thea')})
b.scenes['ch09.free_hub']['actions'] += [b.action('Навестить семью малыша.','free_family'),b.action('Передать Сесу морозник.','free_ses',{'all':[{'not':eq('flags.hellebore_delivered')},eq('flags.flower3')]},[fx('flags.hellebore_delivered')])]
b.scene('free_family','Малыш заметил тебя среди деревьев. На мгновение оторвался от своих дел, радостно фыркнул и остался рядом с сородичами.\n**Джервис Уоттс (мысли):** *Хорошо, что нашёл тебя тогда.*',next='free_hub',bg='sanctuary_day')
b.scene('free_ses','**Сесилио Пирас:** О, мой морозник! Даже после всех приключений не забыл обо мне. Спасибо, дорогой.',next='free_hub',bg='birthday_room_evening',effects=[{'remove':'inventory','value':'helleboreA'},{'remove':'inventory','value':'helleboreB'},{'remove':'inventory','value':'hellebore3'}])
# Conditional party memories are shown only to characters who learned them.
conditional={
 'eli':{
  'Кстати, как маленький красавчик?':eq('firstHelper','eli'),'Вернулся домой. Там его семья.':eq('firstHelper','eli'),'А-а! Серьёзно?! Как же здорово! Вот, отличный подарок ему и тебе.':eq('firstHelper','eli')},
 'ses':{
  'Ну, рассказывай. Как там наш маленький красавец?':eq('firstHelper','ses'),'У себя дома, с семьёй.':eq('firstHelper','ses'),'Ну вот, молодец. А вчера я подумал, что скоро у тебя в комнате будет целый зверинец.':eq('firstHelper','ses')},
 'lina':{
  'Я весь день думала о малыше. Надеюсь, у него теперь всё хорошо?':eq('firstHelper','lina'),'Да, я нашёл его семью.':eq('firstHelper','lina'),'Лина заметно обрадовалась.':eq('firstHelper','lina'),'Как замечательно. Я очень рада.':eq('firstHelper','lina')},
 'izzy':{
  'А вчера ты поэтому так долго что-то записывала?':eq('visits.izzy'),'Ага! Ну, не всё время. Но ужасно хотелось случайно не показать тебе лишнюю страницу.':eq('visits.izzy'),
  'Ты всё это спланировала?':{'not':eq('visits.izzy')},'Мы вместе, конечно. Я столько раз проверяла список, что, кажется, теперь знаю его наизусть.':{'not':eq('visits.izzy')},
  'Кстати, спасибо, что передал Ади просьбу. Ты даже не представлял, насколько нам помог!':eq('flags.message_delivered'),'А я-то думал, что просто опять работаю совой.':eq('flags.message_delivered')},
 'wendy':{'Например, следы на снегу?':eq('visits.wendy'),'Конечно! Ты даже не представляешь, сколько удивительного можно встретить, если смотреть под ноги.':eq('visits.wendy')},
 'thea':{'Кстати, ты вчера неплохо ловил снежки. В следующий раз постараюсь попасть посложнее!':eq('decisions.thea','1'),'В следующий раз так просто не увернёшься. Я запомнила!':eq('decisions.thea','2')}
}
for person,tests in conditional.items():
 for line in b.scenes['ch09.talk_'+person]['lines']:
  if line['text'] in tests:line['conditions']=tests[line['text']]
for scene_id,scene in b.scenes.items():
 if scene_id.startswith(('ch09.talk_','ch09.repeat_')):
  scene['background']='birthday_room_dialogue_evening'
save(b,'intro')
