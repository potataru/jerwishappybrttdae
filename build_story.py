from pathlib import Path
import re,json
root=Path(__file__).parent
src=(root/'docs/JERVIS_FULL_SCENARIO.md').read_text()
who={'Джервис Уоттс':'jervis','Сесилио Пирас':'ses','Элейн Тодд':'eli','Изабелла Моррей':'izzy','Аделин Эйвери':'adi','Венди Гренуй':'wendy','Лина Скотт':'lina','Ретея Хьюз':'thea','Все вместе':'everyone'}
def part(text,start,end=None):
 x=text.split(start,1)[1]
 return x.split(end,1)[0] if end else x
def parse(text):
 out=[]
 for raw in text.splitlines():
  t=raw.strip()
  if not t or t.startswith(('[ВИЗУАЛ','Фон:','Эмоци','---','Предмет:','Результат:','Результат для','Вернуться к карте.','Если морозник ещё не отдан','Если вчера за завтраком игрок','Если арка уже осмотрена:','Если ранее Сес заметил','Иначе:')):continue
  m=re.match(r'^\*\*(.+?):\*\*\s*(.*)$',t)
  if m:
   name,value=m.groups()
   if name in who or name=='Джервис Уоттс (мысли)':
    out.append({'speaker':'thought' if name.endswith('(мысли)') else who[name],'emotion':'neutral','text':value.strip('*').strip()})
   continue
  if t.startswith(('**','- ','|','[', '#')) or (t.startswith('(') and t.endswith(')')):continue
  out.append({'speaker':'narrator','emotion':'neutral','text':t})
 return out
def fx(k,v=True):return {'set':k,'value':v}
def eq(k,v=True):return {'eq':[k,v]}
class Builder:
 def __init__(self,n,title):self.n=n;self.title=title;self.scenes={}
 def scene(self,id,text='',next=None,bg=None,effects=None,enter=None,redirects=None):
  sid=self.n+'.'+id;ls=parse(text)
  if not ls:ls=[{'speaker':'narrator','emotion':'neutral','text':'…'}]
  for i,l in enumerate(ls):l['id']=f'{sid}.l{i+1:02}'
  d={'id':sid,'type':'dialogue','lines':ls,'title':self.title}
  if next:d['next']=self.n+'.'+next if not re.match(r'^ch\d\d\.',next) else next
  if bg:d['background']=bg
  if effects:d['effects']=effects
  if enter:d['enterEffects']=enter
  if redirects:d['redirects']=redirects
  self.scenes[sid]=d;return d
 def hub(self,id,text,actions,bg=None,enter=None,allowMap=False):
  sid=self.n+'.'+id;d={'id':sid,'type':'hub','title':self.title,'text':text,'actions':actions}
  if bg:d['background']=bg
  if enter:d['enterEffects']=enter
  if allowMap:d['allowMap']=True
  self.scenes[sid]=d;return d
 def action(self,label,target,cond=None,effects=None):
  d={'id':re.sub(r'\W','_',label).strip('_')[:35],'text':label,'next':self.n+'.'+target if not re.match(r'^ch\d\d\.',target) else target}
  if cond:d['conditions']=cond
  if effects:d['effects']=effects
  return d
 def choice(self,scene,items):
  l=scene['lines'][-1];l['choices']=[self.action(label,target,cond,effects) for label,target,cond,effects in items]
 def append(self,scene,text,condition=None):
  choice_line=scene['lines'].pop() if scene['lines'][-1].get('choices') else None
  for line in parse(text):
   line['id']=scene['id']+'.l%02d'%(len(scene['lines'])+1)
   if condition:line['conditions']=condition
   scene['lines'].append(line)
  if choice_line:scene['lines'].append(choice_line)
 def output(self,start):
  return {'id':self.n,'title':self.title,'number':self.n[2:].lstrip('0'),'start':self.n+'.'+start,'initialPhase':'story','phaseLabels':{'story':self.title},'scenes':self.scenes}
def save(b,start):
 p=root/'data/chapters'/f'{b.n}.js';p.write_text('window.JERVIS.chapters.'+b.n+' = '+json.dumps(b.output(start),ensure_ascii=False,indent=2)+';\n');print(b.n,len(b.scenes))
