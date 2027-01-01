/* Presentation layer. Story, actors, coordinates and transitions live in data/. */
(() => {
  'use strict';
  const D=window.JERVIS,M=window.VNModel,engine=M.create(D);
  const $=id=>document.getElementById(id),app=$('app');
  const SAVE='jervis.vn.save',PREFS='jervis.vn.preferences';
  let state=engine.initial(),playing=false,hasSave=false,rawSave=false,storageWarned=false;
  let settings={speed:24,largeText:false,reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches};
  let timer=0,typing=false,fullText='',renderToken=0,lastBackground='',toastTimer=0,cancelModal=null,visibleScene='',transitioning=false;
  const loaded=new Map();
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
  function read(key){try{return JSON.parse(localStorage.getItem(key));}catch{return null;}}
  try {rawSave=!!localStorage.getItem(SAVE);}catch{}
  const restored=engine.restore(read(SAVE));if(restored){state=restored;hasSave=true;}
  const prefs=read(PREFS);
  if(prefs){if([0,12,24,40].includes(prefs.speed))settings.speed=prefs.speed;for(const k of ['largeText','reducedMotion'])if(typeof prefs[k]==='boolean')settings[k]=prefs[k];}
  function toast(text){$('toast').textContent=text;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,5500);}
  function write(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch{if(!storageWarned){toast('Браузер не разрешил сохранение. В этой вкладке история продолжится; после закрытия прогресс может потеряться.');storageWarned=true;}return false;}}
  function save(){if(!playing)return;write(SAVE,state);hasSave=true;rawSave=true;}
  function applySettings(){app.classList.toggle('large-text',settings.largeText);app.classList.toggle('reduced-motion',settings.reducedMotion);}
  function preload(src){if(!src)return Promise.resolve();if(!loaded.has(src)){loaded.set(src,new Promise(resolve=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>resolve(null);i.src=src;}));}return loaded.get(src);}
  function sceneBackground(scene){return (scene.id===state.scene?scene.lines?.[state.line]?.background:null)||scene.background;}
  function backgroundFor(scene){const l=D.locations[scene.location],id=sceneBackground(scene) || (scene.type==='overview'?l?.overview:l?.dialogue);const slot=D.backgroundSlots?.[id];return D.assets.backgrounds[id]||(slot?.status==='ready'?slot.path:null)||null;}
  function setBackground(src,overview=false){
    const b=$('background');b.classList.toggle('overview',overview);
    if(!src){b.hidden=true;b.removeAttribute('src');lastBackground='';$('backdrop').style.backgroundImage='none';return;}
    b.hidden=false;$('backdrop').style.backgroundImage=`url("${src}")`;
    const changed=lastBackground!==src;
    b.onload=()=>{resizeWorld();if(changed&&!settings.reducedMotion)b.animate([{opacity:0},{opacity:1}],{duration:380,easing:'ease-out'});};
    b.onerror=()=>{if(lastBackground===src){b.hidden=true;$('backdrop').style.backgroundImage='none';}};
    if(changed){lastBackground=src;b.src=src;}
    resizeWorld();
  }
  function queueNearby(scene){
    const candidates=[];
    if(scene.next)candidates.push(backgroundFor(engine.scenes[scene.next]||{}));
    if(scene.type==='overview'){const l=D.locations[scene.location];candidates.push(D.assets.backgrounds[l.dialogue]);for(const n of l.npcs){const c=D.characters[n.character];candidates.push(c.portraits.neutral,c.portraits.smile);}}
    for(const line of (scene.lines||[]).slice(state.line,state.line+3)){const c=D.characters[line.speaker];if(c)candidates.push(c.portraits[line.emotion]||c.portraits.neutral);for(const choice of line.choices||[])if(choice.next!=='@next')candidates.push(backgroundFor(engine.scenes[choice.next]||{}));}
    const work=()=>candidates.filter(Boolean).forEach(preload);if(window.requestIdleCallback)requestIdleCallback(work,{timeout:800});else setTimeout(work,50);
  }
  function stopWriter(){clearInterval(timer);timer=0;typing=false;}
  function commit(){
    if(state.flags.map_pending&&engine.scenes[state.scene]?.type==='overview'){state.flags.map_pending=false;state.view='map';}
    save();
    if(visibleScene==='ch06.sleep'&&state.scene==='ch07.intro'&&!settings.reducedMotion){
      transitioning=true;$('scene-fade').classList.add('active');
      setTimeout(()=>{render();requestAnimationFrame(()=>$('scene-fade').classList.remove('active'));setTimeout(()=>transitioning=false,380);},380);
    }else render();
  }
  function enter(id){engine.enter(state,id);commit();}
  function renderVisuals(){
    if(!playing)return;
    const scene=engine.scenes[state.scene];
    $('scene-visuals').hidden=state.view==='map';
    window.VNVisuals.render($('scene-visuals'),{...scene,background:sceneBackground(scene)},state,{
      ready:app.dataset.typing!=='true',
      act:id=>{if(engine.act(state,id))commit();},
      choose:id=>{if(engine.choose(state,id))commit();}
    });
  }
  const archNotes=['Три неизвестные руны','Четыре надписи без перевода','Чаша: сухой стебель','Пустое гнездо','Малыш интересуется проёмом.'];
  function archJournal(written=true){
    const book=el('div','arch-journal');
    book.setAttribute('aria-label','Раскрытый дневник Джервиса');
    const sketch=el('img','arch-journal-sketch');
    sketch.src='assets/story/journal/stone_arch.png';sketch.alt='Карандашная зарисовка древней арки';
    const notes=el('div','arch-journal-notes');
    notes.append(el('strong','','Арка'));
    for(const note of archNotes)notes.append(el('p','',note));
    notes.hidden=!written;
    book.append(sketch,notes);
    return book;
  }
  function renderArchJournal(){
    const conversation=$('conversation');
    const active=playing&&state.view!=='map'&&(state.scene==='ch02.arch_intro'&&[5,6].includes(state.line)||state.scene==='ch03.bed'&&[3,4].includes(state.line)||state.scene==='ch07.after_sources'&&[2,3].includes(state.line));
    conversation.classList.toggle('arch-writing',active);
    let book=conversation.querySelector('.arch-journal');
    if(!active){book?.remove();return;}
    if(!book){book=archJournal(state.scene!=='ch02.arch_intro'||state.line===6);conversation.insertBefore(book,$('dialogue-card'));}
    book.querySelector('.arch-journal-notes').hidden=state.scene==='ch02.arch_intro'&&state.line!==6;
  }
  function render(){
    renderToken++;stopWriter();
    app.classList.remove('reading-book','mirror-puzzle','book-dismissed');
    $('book-toggle').hidden=true;
    $('choices').classList.remove('mirror-actions');
    $('story-art').hidden=true;
    $('scene-visuals').hidden=true;
    for(const id of ['title-screen','end-screen','map-screen','conversation','world','overview-footer'])$(id).hidden=true;
    $('topbar').hidden=!playing;$('map-button').hidden=true;
    $('journal-button').hidden=!playing||!state.journal?.length;
    renderArchJournal();
    if(!playing){visibleScene='';renderTitle();return;}
    const s=engine.scenes[state.scene];
    visibleScene=s.id;
    app.dataset.scene=state.scene;app.dataset.line=state.line;app.dataset.mode=s.type;
    app.classList.toggle('visual-hub',s.type==='hub'&&!s.id.startsWith('ch01.'));
    app.classList.toggle('portal-open',s.id==='ch07.arch_open'?state.line>=3:s.id.startsWith('ch07.arch')&&!!state.flags.portal_open);
    app.classList.toggle('moonlit',/night/.test(s.background||''));
    app.classList.toggle('candlelit',s.id==='ch09.cake_intro'&&state.line>=4||s.id==='ch09.wish');
    app.classList.toggle('photo-flash',s.id==='ch09.photo'&&state.line===7);
    const chapter=D.chapters[state.chapter];
    $('chapter-label').textContent='ГЛАВА '+chapter.number+' · '+(chapter.phaseLabels?.[state.phase]||chapter.title);
    $('location-title').textContent=s.title||D.locations[s.location]?.name||D.chapters[state.chapter].title;
    setBackground(backgroundFor(s),s.type==='overview'||s.backgroundFit==='contain');
    const art=$('story-art');
    const runeMatch=s.id.match(/^ch04\.rune_(life|light|bond)$/);
    const storyArt={
      'ch02.edge_hub':'assets/story/herbology/hellebore.png','ch02.flower1':'assets/story/herbology/hellebore.png','ch02.flower2':'assets/story/herbology/hellebore.png','ch02.flower3':'assets/story/herbology/hellebore.png',
      'ch02.clearing_hub':'assets/story/creatures/mooncalf_baby.png','ch02.clearing_arrival':'assets/story/creatures/mooncalf_baby.png','ch02.crystal_found':'assets/story/crystals/crystal_uncharged.png',
      'ch05.plant':'assets/story/herbology/fluxweed_young.png','ch07.grow':'assets/story/herbology/fluxweed_adult.png','ch07.moon_greenhouse':'assets/story/herbology/fluxweed_adult.png',
      'ch08.family_intro':'assets/story/creatures/mooncalf_adult.png','ch08.family_feed':'assets/story/creatures/mooncalf_adult.png','ch08.sanctuary_hub':'assets/story/creatures/mooncalf_baby.png'
    };
    const artPath=s.id.startsWith('ch01.')?(runeMatch?`assets/story/books_runes/rune_${runeMatch[1]}.png`:storyArt[s.id]):null;
    if(artPath){art.src=artPath;art.hidden=false;}
    if(state.view==='map'){renderMap(s);return;}
    if(s.type==='overview')renderOverview(s);
    else if(s.type==='dialogue')renderDialogue(s);
    else if(s.type==='hub')renderHub(s);
    else if(s.type==='end')renderEnd(s);
    renderVisuals();
    queueNearby(s);
  }
  function renderTitle(){
    app.dataset.mode='title';$('title-screen').hidden=false;$('topbar').hidden=true;
    setBackground(D.assets.backgrounds.bedroom_day);
    $('continue-game').hidden=!hasSave;$('new-game').className=hasSave?'secondary':'primary';
    $('new-game').firstChild.textContent=hasSave?'Новая история ':'Начать историю ';
  }
  function goTitle(){save();playing=false;render();}
  function start(){playing=true;state=engine.initial();engine.enter(state,state.scene);commit();}
  function askRestart(){
    if(!hasSave&&!rawSave){start();return;}
    modal('Начать заново?','Сохранённая история будет заменена. Настройки останутся прежними.',[
      ['Оставить текущую историю',closeModal,'secondary'],['Начать заново',()=>{closeModal();start();},'primary']]);
  }
  function resizeWorld(){
    const img=$('background'),w=$('world');if(w.hidden||!img.naturalWidth)return;
    const scale=Math.min(app.clientWidth/img.naturalWidth,app.clientHeight/img.naturalHeight),width=img.naturalWidth*scale,height=img.naturalHeight*scale;
    Object.assign(w.style,{width:width+'px',height:height+'px',left:(app.clientWidth-width)/2+'px',top:(app.clientHeight-height)/2+'px'});
  }
  function renderOverview(s){
    const l=D.locations[s.location];$('world').hidden=false;$('world').replaceChildren();$('overview-footer').hidden=false;
    $('overview-caption').textContent=l.subtitle;
    $('overview-hint').textContent='Коснитесь фигурки, чтобы поговорить';
    $('open-map').hidden=!canMap();$('map-button').hidden=!canMap();
    for(const n of l.npcs.filter(n=>M.matches(state,n.conditions))){
      const c=D.characters[n.character],visited=!!M.get(state,n.visited);
      const b=el('button','npc '+n.pose+(visited?' visited':''));b.dataset.npc=n.character;b.setAttribute('aria-label',`Поговорить: ${c.name}${visited?' (уже встречались)':''}`);
      Object.assign(b.style,{left:n.x*100+'%',top:n.y*100+'%',height:n.height*100+'%'});
      const im=el('img');im.src=c.sprite;im.alt='';b.append(im,el('span','name-tag',c.name));
      if(n.pose==='sofa_notebook'||n.pose==='reading')b.append(el('span','notebook'));
      b.onclick=()=>enter(visited?n.repeat:n.scene);$('world').append(b);
    }
    if(l.foreground){const im=el('img','foreground');im.src=l.foreground;im.alt='';$('world').append(im);}
    resizeWorld();
  }
  function canMap(){const s=engine.scenes[state.scene];return playing&&(s.allowMap||(s.type==='overview'&&M.matches(state,D.map.conditions)));}
  function openMap(){if(!canMap())return;
    if(engine.scenes[state.scene].type==='overview'&&D.map.intro&&!state.flags.map_intro_seen){state.flags.map_origin=state.scene;state.flags.map_pending=true;enter(D.map.intro);return;}
    state.view='map';commit();}
  function closeMap(){state.view='scene';commit();}
  function renderMap(s){
    $('world').hidden=true;$('map-screen').hidden=false;app.dataset.mode='map';$('map-button').hidden=true;
    const points=$('map-points'),destinations=$('map-destinations'),hub=s.type==='hub';
    points.replaceChildren();destinations.replaceChildren();
    destinations.classList.toggle('hub-destinations',hub);
    $('map-content').scrollTop=0;
    $('location-title').textContent=hub?s.title:'Утренние встречи';
    $('map-current-label').textContent=hub?'Текущая сцена:':'Вы здесь:';
    $('map-current').textContent=hub?s.title:D.locations[s.location].name;
    if(hub){
      destinations.setAttribute('aria-label','Доступные действия');
      const actions=(s.actions||[]).filter(a=>M.matches(state,a.conditions)&&!a.text.startsWith('Посмотреть'));
      for(const a of actions){
        const b=el('button','map-destination');b.dataset.action=a.id;
        b.append(el('strong','',a.text));b.setAttribute('aria-label',a.text);
        b.onclick=()=>{if(engine.act(state,a.id))commit();};destinations.append(b);
      }
      return;
    }
    destinations.setAttribute('aria-label','Доступные локации');
    const add=(id,l,point,breakfast=false)=>{
      const current=id===s.location,classes=(current?' current':'')+(breakfast?' breakfast':'');
      const visit=()=>breakfast?confirmBreakfast():enter(l.scene);
      const label=l.name+' · '+point.names+(current?' · Вы здесь':'');
      // Compact labels stay anchored to the original map coordinates.
      const pin=el('button','map-point'+classes);pin.dataset.location=id;
      pin.style.left=point.x*100+'%';pin.style.top=point.y*100+'%';
      pin.append(el('strong','',l.name));pin.setAttribute('aria-label',label);
      pin.onclick=visit;points.append(pin);
      // Full names remain readable and tappable below the complete map.
      const destination=el('button','map-destination'+classes);destination.dataset.location=id;
      destination.append(el('strong','',l.name),el('span','',point.names.split(' · ').join('\n')));
      destination.setAttribute('aria-label',label);
      if(current){pin.setAttribute('aria-current','location');destination.setAttribute('aria-current','location');}
      destination.onclick=visit;destinations.append(destination);
    };
    for(const [id,l] of Object.entries(D.locations))if(M.matches(state,l.conditions))add(id,l,l.map);
    const b=D.map.breakfast;if(M.matches(state,b.conditions))add('hall',b,b,true);
  }
  function confirmBreakfast(){
    const cancel=()=>{closeModal();closeMap();};
    modal('Отправиться на завтрак?','Утренние встречи станут недоступны.',[
      ['Ещё немного погулять',cancel,'secondary'],['Пойти на завтрак',()=>{closeModal();enter(D.map.breakfast.scene);},'primary']],()=>{closeModal();closeMap();});
  }
  function narratorHeading(scene){
    if(scene.id==='ch06.intro')return 'Зимний вечер';
    if(scene.id==='ch07.intro'||scene.id==='ch07.collect_fertilizer'||scene.id.startsWith('ch01.'))return 'Зимнее утро';
    if(/evening/.test(scene.background||''))return 'Зимний вечер';
    if(/night/.test(scene.background||''))return 'Зимняя ночь';
    return 'История';
  }
  function showBookControl(bookScene){const button=$('book-toggle');button.hidden=!bookScene;button.textContent='×';button.setAttribute('aria-label','Закрыть книгу');}
  function isBookScene(s){return /^ch04\.(creatures_book|rune|translation_|herbology_book)/.test(s.id)||s.id==='ch06.crystal_book';}
  function renderDialogue(s){
    const l=s.lines[state.line];if(!l)return;
    $('conversation').hidden=false;
    if(!backgroundFor(s))app.dataset.mode='interlude';
    const narrator=l.speaker==='narrator',thought=l.speaker==='thought',c=D.characters[l.speaker];
    $('speaker').textContent=narrator?narratorHeading(s):thought?'':c?.name||l.speaker;
    $('dialogue-card').classList.toggle('thought-only',thought);
    $('line-kind').textContent=narrator?'ИСТОРИЯ':thought?'МЫСЛИ':'';
    const bookScene=isBookScene(s)&&narrator&&!!l.bookPage;
    app.classList.toggle('reading-book',bookScene);showBookControl(bookScene);
    $('dialogue-card').className=(narrator?'narration':thought?'thought thought-only':'')+(bookScene?' book-page':'')+(bookScene&&l.bookQuote?' book-quote':'');
    if(bookScene&&narrator){$('speaker').textContent=l.bookTitle||'Справочник';$('line-kind').textContent='';}
    $('dialogue-card').querySelector('.book-header')?.remove();
    $('dialogue-card').querySelector('.book-illustrations')?.remove();
    if(bookScene){
      $('dialogue-card').insertBefore(bookHeader(l.bookSection,l.bookTitle),$('advance'));
      const rune=s.id.match(/^ch04\.(?:rune(?:_correct)?|translation)_(life|light|bond)$/);
      const pictures=rune?['books_runes/rune_'+rune[1]+'.png']:/herbology_book/.test(s.id)?['herbology/fluxweed_young.png','herbology/fluxweed_adult.png']:
        /creatures_book/.test(s.id)?['creatures/mooncalf_calm.png']:
        s.id==='ch06.crystal_book'?['crystals/crystal_mirrors_diagram.png']:
        ['books_runes/rune_life.png','books_runes/rune_light.png','books_runes/rune_bond.png'];
      const gallery=el('div','book-illustrations'+(rune?' single-rune':''));
      for(const picture of pictures){const img=el('img',picture.includes('rune_')?'rune-ink':'');img.src='assets/story/'+picture;img.alt='';gallery.append(img);}
      $('dialogue-card').insertBefore(gallery,$('advance'));
    }
    // Match Chapter 1 portrait behavior across all chapters: whoever speaks (including Jervis) shows their portrait.
    const actor=l.portraitActor||l.speaker;
    const cast=D.characters[actor];
    let emotion=l.speaker===actor?l.emotion:'neutral';
    if(s.id==='ch03.eli_first'&&actor==='eli'){
      if(state.line>=7&&state.line<=12)emotion='surprise';
      else if(state.line>=13&&state.line<=16)emotion='smile';
      else if(state.line>=19&&state.line<=24)emotion='thoughtful';
    }
    const offscreen=(s.id==='ch09.intro'&&state.line<3)||s.id==='ch09.photo';
    const portrait=offscreen?null:cast?.portraits[emotion]||cast?.portraits.neutral;
    const wrap=$('portrait-wrap'),p=$('portrait');
    wrap.className=cast?.style==='cameo'?'cameo':'';
    if(portrait){
      const token=renderToken;
      p.onload=()=>{if(token===renderToken)wrap.hidden=false;};
      p.onerror=()=>{
        if(token!==renderToken)return;
        const fallback=cast?.portraits.neutral;
        if(fallback&&p.getAttribute('src')!==fallback){p.src=fallback;return;}
        wrap.hidden=true;
      };
      if(p.getAttribute('src')!==portrait){wrap.hidden=true;p.src=portrait;}
      if(p.complete&&p.naturalWidth)wrap.hidden=false;
    }else{wrap.hidden=true;p.removeAttribute('src');}
    fullText=l.text;
    $('accessible-text').textContent=fullText;$('choices').replaceChildren();
    // Reserve the final text height so typewriter does not shift the panel/portrait.
    const text=$('line-text');text.style.minHeight='0';text.textContent=fullText;
    text.style.minHeight=text.getBoundingClientRect().height+'px';text.textContent='';
    $('advance').disabled=false;$('advance').setAttribute('aria-label','Показать реплику целиком');
    $('continue-hint').textContent='Коснитесь текста, чтобы прочитать целиком';
    app.dataset.typing='true';let pos=0;
    if(settings.speed===0||settings.reducedMotion){finishText();return;}
    typing=true;timer=setInterval(()=>{pos+=1;text.textContent=fullText.slice(0,pos);if(pos>=fullText.length)finishText();},settings.speed);
    requestAnimationFrame(positionPortrait);
  }
  function renderHub(s){
    $('conversation').hidden=false;
    $('map-button').hidden=!canMap();
    $('portrait-wrap').hidden=true;
    const bookScene=isBookScene(s);
    app.classList.toggle('reading-book',bookScene);showBookControl(bookScene);
    $('dialogue-card').querySelector('.book-header')?.remove();
    $('dialogue-card').querySelector('.book-illustrations')?.remove();
    $('dialogue-card').className='narration awaiting-choice hub-card'+(bookScene?' book-page':'');
    if(bookScene)$('dialogue-card').insertBefore(bookHeader(s.bookSection,s.bookTitle||s.title),$('advance'));
    $('speaker').textContent=s.title||'';
    $('line-kind').textContent='';
    $('line-text').style.minHeight='0';
    const mirrors=s.id==='ch06.mirrors';
    app.classList.toggle('mirror-puzzle',mirrors);
    let aligned=0;if(mirrors)for(let i=1;i<=3&&state.puzzles['mirror'+i];i++)aligned++;
    $('line-text').textContent=(s.text||'')+(mirrors?` Луч проходит ${aligned} из 3 зеркал.`:'');
    $('accessible-text').textContent=s.text||'';
    $('advance').disabled=true;
    $('continue-hint').textContent=s.id==='ch09.party_hub'?'Коснитесь фигурки, чтобы поговорить':'Выберите действие';
    $('choices').replaceChildren();$('choices').classList.toggle('mirror-actions',mirrors);
    if(s.id==='ch04.rune_hub')$('choices').append(runeProgress());
    if(mirrors){
      const beam=el('div','mirror-beam');beam.setAttribute('aria-label',`Путь луча: ${aligned} из 3 зеркал`);
      for(let i=0;i<5;i++){const seg=el('span',i===0||i<=aligned||i===4&&aligned===3?'lit':'');seg.textContent=i===0?'☾':i===4?'◆':String(i);beam.append(seg);}
      $('choices').append(beam);
    }
    for(const a of (s.actions||[]).filter(a=>M.matches(state,a.conditions))){
      if(s.id==='ch09.party_hub'&&/^ch09\.(talk_|repeat_)/.test(a.next||''))continue;
      const b=el('button','choice',a.text);b.dataset.action=a.id;
      if(mirrors&&a.text.startsWith('Повернуть зеркало ')){
        const n=Number(a.text.slice(-1)),part=['left','center','right'][n-1],position=state.puzzles['mirror'+n]?2:1;
        const img=el('img');img.src=`assets/story/mirrors/mirror_${part}_${position}.png`;img.alt='';b.prepend(img);b.classList.add('mirror-choice');
      }
      if(s.id==='ch04.rune_hub'&&/^ch04\.rune_(life|light|bond)$/.test(a.next||'')){
        const rune=a.next.split('_').pop(),img=el('img','rune-ink');img.src=`assets/story/books_runes/rune_${rune}.png`;img.alt='';b.prepend(img);b.classList.add('rune-choice');
      }
      b.onclick=()=>{if(engine.act(state,a.id))commit();};
      $('choices').append(b);
    }
    requestAnimationFrame(positionPortrait);
  }
  function bookHeader(section,title){
    const h=el('div','book-header');
    h.append(el('div','book-kicker','Справочник'+(section?' · '+section:'')));
    if(title)h.append(el('div','book-title',title));
    h.append(el('div','book-ornament','— ✦ —'));
    return h;
  }
  function runeReference(){
    const reference=el('div','rune-reference');reference.setAttribute('aria-label','Справочник рун');
    for(const [id,name] of [['life','Жизнь'],['light','Свет'],['bond','Связь']]){
      const item=el('div','');const img=el('img','rune-ink');img.src=`assets/story/books_runes/rune_${id}.png`;img.alt='';item.append(img,el('span','',name));reference.append(item);
    }
    return reference;
  }
  function runeProgress(){
    const row=el('div','rune-reference rune-progress');row.setAttribute('aria-label','Изученные знаки');
    const known=new Set(state.knowledge||[]);
    for(const [id,name] of [['life','Жизнь'],['light','Свет'],['bond','Связь']]){
      const ok=known.has(id);
      const item=el('div',ok?'known':'unknown');
      const img=el('img','rune-ink');img.src=`assets/story/books_runes/rune_${id}.png`;img.alt='';
      item.append(img,el('span','',ok?name:'?'));
      row.append(item);
    }
    return row;
  }
  function positionPortrait(){
    if($('conversation').hidden)return;
    if(app.classList.contains('book-dismissed')){$('conversation').style.removeProperty('--card-height');return;}
    const card=$('dialogue-card').getBoundingClientRect(),frame=app.getBoundingClientRect();
    $('conversation').style.setProperty('--card-height',Math.max(0,frame.bottom-card.top-12)+'px');
  }
  function finishText(){
    stopWriter();app.dataset.typing='false';$('line-text').textContent=fullText;
    const l=engine.scenes[state.scene]?.lines?.[state.line];if(!l)return;
    const choices=(l.choices||[]).filter(c=>M.matches(state,c.conditions));
    $('choices').replaceChildren();$('dialogue-card').classList.toggle('awaiting-choice',choices.length>0);
    if(/^ch04\.rune_(life|light|bond)$/.test(state.scene))$('choices').append(runeReference());
    $('advance').disabled=choices.length>0;
    $('advance').setAttribute('aria-label',choices.length?'Выберите ответ':'Следующая реплика');
    $('continue-hint').innerHTML=app.classList.contains('reading-book')?'Листать дальше <b>›</b>':'Коснитесь, чтобы продолжить <b>›</b>';
    for(const c of choices){const b=el('button','choice',c.text);b.dataset.choice=c.id;b.onclick=()=>{if(engine.choose(state,c.id)){if(state.scene==='ch09.free_hub'&&c.text==='Главное меню.')goTitle();else commit();}};$('choices').append(b);}
    renderVisuals();
    requestAnimationFrame(positionPortrait);
  }
  function advance(){
    if(!playing||transitioning||$('modal').open||$('conversation').hidden||app.classList.contains('book-dismissed'))return;
    if(typing){finishText();return;}if(engine.next(state))commit();
  }
  function renderEnd(s){if(s.next){enter(s.next);return;}$('topbar').hidden=true;$('end-screen').hidden=false;app.dataset.mode='end';$('end-screen').querySelector('h2').textContent=s.title;$('end-screen').querySelector('p').textContent=s.subtitle;}
  function closeModal(){cancelModal=null;$('modal').close();}
  function modal(title,text,actions,onCancel=null){
    if(typing)finishText();cancelModal=onCancel;
    const content=$('modal-content');content.replaceChildren();const h=el('h2','',title);h.id='modal-title';content.append(h);$('modal').setAttribute('aria-labelledby','modal-title');
    if(text)content.append(el('p','',text));
    const controls=el('div','modal-actions');for(const [label,fn,cls] of actions){const b=el('button',cls,label);b.onclick=fn;controls.append(b);}content.append(controls);
    if(!$('modal').open)$('modal').showModal();
  }
  function openMenu(){modal('Пауза','История сохраняется автоматически.',[
    ['Вернуться к истории',closeModal,'primary'],['Настройки',()=>openSettings(true),'secondary'],['Главное меню',()=>{closeModal();goTitle();},'secondary']]);}
  function openJournal(page=0){
    const pages=state.journal||[];if(!pages.length)return;
    page=Math.max(0,Math.min(page,pages.length-1));
    modal('Дневник Джервиса','',[]);
    const content=$('modal-content'),controls=content.querySelector('.modal-actions');
    const book=el('div','journal-page');
    book.tabIndex=0;book.setAttribute('aria-label','Страница '+(page+1)+' из '+pages.length);
    let touchStart=null;book.addEventListener('touchstart',e=>{touchStart={x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY};},{passive:true});
    book.addEventListener('touchend',e=>{if(!touchStart)return;const dx=e.changedTouches[0].clientX-touchStart.x,dy=e.changedTouches[0].clientY-touchStart.y;touchStart=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5){const target=page+(dx<0?1:-1);if(target>=0&&target<pages.length){closeModal();openJournal(target);}}},{passive:true});
    const entry=pages[page];
    const isArch=entry.includes('Зарисовка арки');
    const illustration=isArch?null:
      /лунтел|удобрени/i.test(entry)?'creatures/mooncalf_calm.png':
      /флюкс|Жизни/i.test(entry)?'herbology/fluxweed_adult.png':
      /кристалл|Света/i.test(entry)?'crystals/crystal_charged.png':
      /морозник/i.test(entry)?'herbology/hellebore.png':null;
    if(entry.includes('Зарисовка арки')){
      if(!state.flags.sketch_seen){state.flags.sketch_seen=true;save();}
    }
    if(isArch){book.classList.add('arch-journal-page');book.append(archJournal());}
    else{
      const isQuote=/^(Да обретут|Жизнь проходу|Свет |Связь |«)/i.test(entry.trim());
      let title='',body=entry.trim();
      if(isQuote){
        title='Надпись с арки';
      }else{
        const m=body.match(/^([^:—–]{3,32})[:—–]\s*(.+)$/s);
        if(m){title=m[1].trim();body=m[2].trim();if(body)body=body[0].toUpperCase()+body.slice(1);}
      }
      const hdr=el('div','journal-header');
      hdr.append(el('div','journal-kicker',isQuote?'Перевод надписи':'Запись '+(page+1)));
      if(title)hdr.append(el('div','journal-title',title));
      hdr.append(el('div','journal-ornament','— ✦ —'));
      book.append(hdr);
      if(illustration){const img=el('img','journal-illustration');img.src='assets/story/'+illustration;img.alt='Иллюстрация к записи';book.append(img);}
      const p=el('p',isQuote?'journal-quote':(illustration?'journal-body':'journal-body centered-note'),body);
      book.append(p);
      book.append(el('div','journal-folio','— '+(page+1)+' / '+pages.length+' —'));
    }
    content.insertBefore(book,controls);
    const count=el('span','journal-count',`${page+1} / ${pages.length}`);
    const prev=el('button','secondary','←');prev.disabled=page===0;prev.onclick=()=>{closeModal();openJournal(page-1);};
    const next=el('button','secondary','→');next.disabled=page===pages.length-1;next.onclick=()=>{closeModal();openJournal(page+1);};
    const close=el('button','secondary','Закрыть');close.onclick=closeModal;
    controls.append(prev,count,next,close);
  }
  function openSettings(fromGame=false){
    modal('Настройки','Читайте в своём темпе.',[]);
    const content=$('modal-content'),controls=content.querySelector('.modal-actions');
    const row=el('div','setting'),label=el('label','','Появление текста');label.htmlFor='text-speed';
    const select=el('select');select.id='text-speed';
    for(const [value,text] of [[40,'Медленно'],[24,'Обычно'],[12,'Быстро'],[0,'Сразу']]){const o=el('option','',text);o.value=value;select.append(o);}select.value=settings.speed;
    select.onchange=()=>{settings.speed=Number(select.value);write(PREFS,settings);};row.append(label,select);content.insertBefore(row,controls);
    for(const [key,text] of [['largeText','Крупный текст'],['reducedMotion','Без анимации']]){const r=el('div','setting'),lab=el('label','',text),input=el('input');input.type='checkbox';input.checked=settings[key];input.onchange=()=>{settings[key]=input.checked;applySettings();write(PREFS,settings);if(playing&&!$('conversation').hidden){$('line-text').style.minHeight='0';positionPortrait();}};lab.append(input);r.append(lab);content.insertBefore(r,controls);}
    const b=el('button','primary','Готово');b.onclick=()=>{closeModal();if(fromGame)positionPortrait();};controls.append(b);
  }
  $('new-game').onclick=askRestart;$('continue-game').onclick=()=>{playing=true;render();};$('title-settings').onclick=()=>openSettings();
  $('book-toggle').onclick=()=>{const closed=app.classList.toggle('book-dismissed');const b=$('book-toggle');b.textContent=closed?'Открыть книгу':'×';b.setAttribute('aria-label',closed?'Открыть книгу':'Закрыть книгу');requestAnimationFrame(positionPortrait);};
  $('advance').onclick=advance;$('menu-button').onclick=openMenu;$('map-button').onclick=openMap;$('open-map').onclick=openMap;$('close-map').onclick=closeMap;
  $('journal-button').onclick=()=>openJournal();
  $('end-menu').onclick=goTitle;$('end-restart').onclick=askRestart;
  $('modal').addEventListener('cancel',e=>{if(cancelModal){e.preventDefault();const fn=cancelModal;cancelModal=null;fn();}});
  window.addEventListener('pagehide',save);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){if(typing)finishText();save();}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!transitioning&&!$('modal').open&&playing){e.preventDefault();state.view==='map'?closeMap():openMenu();}if(e.code==='Space'&&e.target===document.body){e.preventDefault();advance();}});
  new ResizeObserver(()=>{resizeWorld();positionPortrait();}).observe(app);
  new ResizeObserver(positionPortrait).observe($('dialogue-card'));
  applySettings();render();
})();
