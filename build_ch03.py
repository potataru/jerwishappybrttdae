from build_story import *
chapter=part(src,'# Глава III. Маленький секрет','# Глава IV.')
sec=lambda a,b=None:part(chapter,'### '+a,'### '+b if b else None)
b=Builder('ch03','Маленький секрет')
intro=part(chapter,'## 1. Новый сосед','### Свободное взаимодействие в спальне')
pre,tail=intro.split('**Действие:** Устроить лежанку.',1)
b.scene('intro',pre,next='bed',bg='bedroom_day',enter=[fx('flags.baby_at_bedroom'),fx('flags.baby_under_cloak',False)])
b.scene('bed',tail.split('[ВИЗУАЛ',1)[0],next='consult_hub',bg='bedroom_day',effects=[fx('flags.baby_bed_ready'),{'add':'journal','value':'У малыша есть лежанка и чистая вода'}])
actions=[]
for person,label,bg in [('adi','Поговорить с Аделин','courtyard_dialogue'),('eli','Поговорить с Элейн','common_room_dialogue_day'),('ses','Поговорить с Сесилио','greenhouse_dialogue'),('lina','Поговорить с Линой','library_dialogue')]:
 actions.append(b.action(label,person+'_first',eq('firstHelper',None),[fx('firstHelper',person),fx('flags.'+person+'_knows_baby')]))
 actions.append(b.action('Посоветоваться с '+{'adi':'Аделин','eli':'Элейн','ses':'Сесилио','lina':'Линой'}[person],person+'_extra',{'all':[{'not':eq('firstHelper',None)},{'not':eq('firstHelper',person)},{'not':eq('flags.extra_'+person)}]},[fx('flags.extra_'+person)]))
actions += [b.action('Отдать морозник Сесилио','handoff_ses',{'all':[eq('flags.flower3'),{'not':eq('flags.hellebore_delivered')}]}),b.action('Исследовать книги самостоятельно','ch04.intro'),b.action('Посмотреть, как малыш','baby_check')]
b.hub('consult_hub','К кому обратиться за помощью с зарисовкой арки?',actions,bg='bedroom_day',allowMap=True)
b.scene('baby_check','**Джервис Уоттс:** Надеюсь, ты не умеешь открывать двери.\nМалыш тихонько фыркнул.',next='consult_hub',bg='bedroom_day')
heads={'adi':('2А. Аделин — первая консультация','2Б. Элейн — первая консультация'),'eli':('2Б. Элейн — первая консультация','2В. Сесилио — первая консультация'),'ses':('2В. Сесилио — первая консультация','2Г. Лина — первая консультация'),'lina':('2Г. Лина — первая консультация','## 3. Дополнительные консультации')}
for person,(start,end) in heads.items():
 t=part(chapter,'### '+start,'### '+end if not end.startswith('##') else end)
 before,rest=t.split('**Выбор:**',1)
 # Both the walk and bedroom reaction are part of the selected full consultation.
 before=before.replace('Затемнение.','').replace('Результат:','')
 s=b.scene(person+'_first',before,bg={'adi':'bedroom_day','eli':'bedroom_day','ses':'bedroom_day','lina':'bedroom_day'}[person])
 split=re.search(r'\*\*(?:Общий диалог|Общее продолжение):\*\*',rest)
 pick=rest[:split.start()] if split else rest
 common=rest[split.end():] if split else ''
 chunks=re.split(r'(?m)^- ',pick)[1:]
 items=[]
 for i,ch in enumerate(chunks,1):
  label=ch.splitlines()[0].strip();body='\n'.join(ch.splitlines()[1:]);id=f'{person}_choice{i}'
  b.scene(id,body,next=person+'_common',bg='bedroom_day');items.append((label,id,None,[fx('decisions.consult_'+person,i)]))
 if not items:items=[('Продолжить.',person+'_common',None,None)]
 b.choice(s,items)
 if person=='ses':
  for l in s['lines']:
   if l['text'] in ['О, неужели твоя мантия наконец решила со мной познакомиться?','Почти.','Так ВОТ кто у тебя там сидел. А я уже почти поверил в живую мантию.']:l['conditions']=eq('flags.ses_noticed_cloak')
   if l['text']=='Заинтриговал. И где же?':l['conditions']={'not':eq('flags.ses_noticed_cloak')}
 common=common.split('Результат:',1)[0].split('[ВИЗУАЛ',1)[0]
 gains={'adi':['life'],'eli':['life','light','bond'],'ses':[],'lina':['life','light']}[person]
 effects=[{'add':'knowledge','value':x} for x in gains]
 b.scene(person+'_common',common,next='consult_hub',bg='bedroom_day',effects=effects)
# Additional consultations can be visited in any order and preserve cumulative rune knowledge.
extra=part(chapter,'## 3. Дополнительные консультации')
extraheads={'adi':('Аделин — двор','Элейн — коридор'),'eli':('Элейн — коридор','Сесилио — теплицы'),'ses':('Сесилио — теплицы','Лина — коридор'),'lina':('Лина — коридор','Другие друзья — необязательные короткие разговоры')}
for person,(start,end) in extraheads.items():
 t=part(extra,'### '+start,'### '+end)
 t=t.split('Если '+{'adi':'Ади','eli':'Эли','ses':'уже','lina':'уже'}[person]+' уже',1)[0] if person in ('adi','eli') else t.split('Если уже',1)[0]
 if person=='eli':t=t.split('**Выбор:**',1)[0]
 gains={'adi':['life'],'eli':['life','light','bond'],'ses':[],'lina':['life','light']}[person]
 scene=b.scene(person+'_extra',t,next='consult_hub',bg={'adi':'courtyard_dialogue','eli':'common_room_dialogue_day','ses':'greenhouse_dialogue','lina':'library_dialogue'}[person],effects=[{'add':'knowledge','value':x} for x in gains])
 if person=='eli':b.choice(scene,[('Пойдём вместе.','ch04.intro',None,[fx('flags.eli_with_library')]),('Я сам схожу.','consult_hub',None,None)])
handoff_source=part(src,'### Если впервые отдаём морозник','### Если малыш ещё под мантией')
s=b.scene('handoff_ses',handoff_source.split('**Выбор:**',1)[0],bg='greenhouse_dialogue',effects=[fx('flags.hellebore_delivered'),{'remove':'inventory','value':'helleboreA'},{'remove':'inventory','value':'helleboreB'},{'remove':'inventory','value':'hellebore3'}])
items=[]
for i,ch in enumerate(re.split(r'(?m)^- ',part(handoff_source,'**Выбор:**','Предметы:'))[1:],1):
 id=f'handoff_choice{i}'
 b.scene(id,'\n'.join(ch.splitlines()[1:]),next='consult_hub',bg='greenhouse_dialogue')
 items.append((ch.splitlines()[0].strip(),id,None,None))
b.choice(s,items)
save(b,'intro')
