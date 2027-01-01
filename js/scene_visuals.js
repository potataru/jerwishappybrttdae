/* Visual composition is derived from story state; no extra save data is needed. */
(function(root){
  'use strict';
  const A='assets/story/';
  const P=(name)=>A+'props/'+name+'.png';
  const C=(name)=>A+'creatures/'+name+'.png';
  const H=(name)=>A+'herbology/'+name+'.png';
  const R=(name)=>A+'books_runes/'+name+'.png';
  const X=(name)=>A+'crystals/'+name+'.png';
  const V=(name)=>A+'mirrors/'+name+'.png';
  const S=(name)=>'assets/sprites/'+name+'.png';
  const add=(items,key,src,x,y,w,opts={})=>items.push({key,src,x,y,w,...opts});
  const isForestScene=id=>/^ch02\.(edge_arrival|edge_hub|flower[123]|tracks|track_follow|track_return|return_hub)$/.test(id||'');
  const isStableScene=id=>isForestScene(id)||/^ch02\.(arch_hub|crystal_found)$/.test(id||'')||/^ch06\.find_(crystal|glow|take)$/.test(id||'');
  function specs(s,state){
    const id=s.id,f=state.flags||{},p=state.puzzles||{},items=[];
    // Line offsets follow the shipped chapter data, including skipped conditional lines.
    const line=state.line;
    const background=s.lines?.[line]?.background||s.background;
    const at=(first,last=Infinity)=>line>=first&&line<=last;
    const put=(key,src,x,y,w,opts={})=>add(items,key,src,x,y,w,opts);
    const baby=(x,y,w,pose='calm',opts={})=>{if(pose==='peek'||pose==='nose')return;put('baby',C('mooncalf_'+pose),x,y,w,{interactive:true,...opts,className:['grounded',opts.className].filter(Boolean).join(' ')});};
    const notebook=()=>{}; // The actual diary is rendered as a book by app.js.
    const water=()=>put('water-bowl',P('stone_bowl'),49,66,11,{className:'grounded'});
    // The model commits these flags on exit, after the corresponding action is shown.
    const lifeInstalled=f.life_installed||id==='ch07.install_life';
    const lightInstalled=f.light_installed||id==='ch07.install_light';
    const archLit=id==='ch07.arch_open'?at(2):f.portal_open;
    const portalVisible=id==='ch07.arch_open'?at(3):f.portal_open;
    if(isForestScene(id)){
      // Collected plants leave the snow immediately. Tracks become visible only
      // after the third collection; the scenery never contains both at once.
      const tracks=f.flower3||/^ch02\.(flower3|tracks|track_follow|track_return|return_hub)$/.test(id);
      if(tracks){
        put('tracks',P('hoofprints'),53,63,46,{className:'snow-tracks',actionText:'Осмотреть следы'});
      }else{
        if(!f.flowerA)put('flower-left',H('hellebore'),27,58,15,{actionText:'Собрать морозник слева'});
        if(!f.flowerB)put('flower-right',H('hellebore'),76,54,15,{actionText:'Собрать морозник справа'});
        if(f.flowerA&&f.flowerB&&id==='ch02.edge_hub')put('flower-third',H('hellebore'),52,47,15,{actionText:'Собрать третий морозник'});
      }
      return items;
    }
    if(/^ch02\.(ses_handoff|ses_choice|ses_cloak|cloak_choice|ses_finish|ses_no_cloak)/.test(id))
      put('handed-flowers',H('hellebore'),79,63,15,{className:'grounded'});
    const clearing=/^ch02\.(clearing|baby_|arch_|crystal_found|take_baby)/.test(id)||/^ch06\.(find_|find_crystal)/.test(id)||/^ch07\.(arch|install_|after_sources)/.test(id)||/^ch09\.(intro|adi_gate|adi_knows|adi_sketch|adi_unaware|adi_common|adi_intro_choice|adi_after)/.test(id);
    if(clearing){
      if(root.JERVIS.backgroundSlots?.[background]?.status!=='ready')put('arch',P('ancient_arch'),50,40,80,{className:'ancient-arch'});
      for(const [rune,x,y,active] of [['life',22,44,lifeInstalled],['light',78,44,lightInstalled],['bond',50,22,archLit]])if(active)put('glow-'+rune,null,x,y,16,{className:'rune-glow '+rune});
      if(/^ch07\./.test(id)||/^ch09\./.test(id)){
        if(lifeInstalled)put('arch-fluxweed',H('fluxweed_adult'),21,57,17,{className:'arch-source lit'});
        if(lightInstalled)put('arch-crystal',X('crystal_charged'),82,56,15,{className:'arch-source lit'});
        if(portalVisible)put('portal',null,50,41,37,{className:'portal-light'});
      }
      if(id==='ch02.clearing_arrival'){
        put('tracks',P('hoofprints'),51,71,55,{className:'snow-tracks'});
        if(at(3))baby(64,60,at(3,3)?19:26,'frightened');
      }else if(/^ch02\.(clearing_hub|baby_|take_baby)/.test(id)&&!(id==='ch02.take_baby'&&at(2))){
        const afraid=f.baby_frightened||!f.gentle_wait&&id!=='ch02.baby_wait';
        baby(id==='ch02.baby_hand'&&at(1)?57:62,67,30,afraid?'frightened':'calm',{actionText:'Подождать и успокоить'});
      }
      if(id==='ch02.arch_intro'&&at(5,6)||id==='ch07.after_sources'&&at(2,3))notebook();
      if(id==='ch07.after_sources'&&at(6))baby(58,72,27);
      if(/^ch07\.arch_choice/.test(id))baby(at(1)?54:57,69,26);
      if(id==='ch07.arch_open'&&!at(7))baby(51,at(1)?61:66,at(1)?22:26,at(6)?'joyful':'calm');
      if((id==='ch02.crystal_found'&&at(0,3))||id==='ch06.find_glow')
        put('lost-crystal',X('crystal_uncharged'),73,69,10,{className:'grounded revelio',next:id==='ch06.find_glow'?'ch06.find_take':null});
    }
    if(id.startsWith('ch03.')&&background==='bedroom_day'){
      if(id==='ch03.intro'){
        if(at(0,0))baby(44,68,23);
      }else if(!id.includes('_seek')){
        water();
        if(id==='ch03.eli_first'){
          if(at(6,7))baby(44,68,23);
          if(at(8,8))baby(44,68,23,'frightened');
        }else if(id==='ch03.adi_first'&&at(6)){
          baby(44,68,23);
        }else if(id==='ch03.bed'){
          if(at(2,2))baby(44,68,23);
        }else if(id==='ch03.adi_common'&&at(8)||id==='ch03.ses_first'&&at(8)||id==='ch03.ses_common'||id==='ch03.baby_check'){
          baby(44,68,23);
        }else if(id==='ch03.lina_first'&&at(7)){
          baby(44,68,23,at(7,13)?'frightened':'calm');
        }
      }
    }
    if(id==='ch04.intro'&&s.lines?.[line]?.text.includes('разложил на столе блокнот'))notebook(62,54);
    if(id==='ch04.book_take'&&at(6))put('book-cover',R('textbook'),58,54,49,{className:'book-illustration'});
    const plantScene=/^ch05\.(plant|ses|deduce)/.test(id)||/^ch07\.(greenhouse|grow|moon_greenhouse|take_flux)/.test(id);
    if(plantScene&&!(id==='ch07.greenhouse'&&!at(2))&&!(id==='ch07.moon_greenhouse'&&!at(1))){
      const night=/moon_greenhouse|take_flux/.test(id);
      const grown=night||id==='ch07.grow'&&at(1);
      const x=night?76:24,y=night?66:68;
      put('plant-pot',P('terracotta_pot'),x,y,night?13:15,{className:'grounded'});
      if(id!=='ch07.take_flux')put('fluxweed',H(grown?'fluxweed_adult':'fluxweed_young'),x,y-5,grown?21:17,{
        className:'grounded fluxweed'+(id==='ch07.grow'&&at(1,2)?' growing':''),
        next:id==='ch07.greenhouse'?'ch07.grow':id==='ch07.moon_greenhouse'?'ch07.take_flux':null
      });
      if(id==='ch07.grow'&&at(0,0))put('fertilizer',C('mooncalf_silver_dung'),x,y-5,8,{className:'grounded'});
      if(id==='ch05.plant'&&at(1,3)||id==='ch07.grow'&&at(3,4))notebook(67,49,37);
    }
    if(/^ch05\.(bedroom|take_food|feeding)/.test(id)){
      water();
      if(id==='ch05.bedroom'&&!f.feed_taken)
        put('food-bag',P('feed_bag'),36,19.5,8,{className:'grounded',next:'ch05.take_food'});
      if(id==='ch05.bedroom'&&at(0,0))notebook(65,50,34);
      if(id==='ch05.feeding')baby(43,68,23,'calm');
      if(id==='ch05.feeding_action'||id.startsWith('ch05.feeding_choice')){
        put('food-bowl',P('feed_bowl'),36,63,12,{className:'grounded'});
        const eating=id!=='ch05.feeding_action'||at(1);
        baby(eating?44:50,eating?61.5:61,eating?23:21,eating?(id==='ch05.feeding_choice1'?'calm':'feeding'):'calm');
      }
      if(id==='ch05.feeding_end')baby(45,67,25,at(1)?'sleeping':'calm');
    }
    if(id.startsWith('ch06.')){
      if(id==='ch06.intro')put('crystal-manual',R('textbook'),78,58,29,{className:'book-illustration',next:'ch06.crystal_book'});
      if(id==='ch06.intro')baby(45,67,25,'sleeping');
      if(id==='ch06.moon'&&at(1)||/^ch06\.(night|sleep)/.test(id))
        baby(45,67,25,'sleeping');
      const mirrored=/^ch06\.mirror/.test(id)||id==='ch06.moon'&&at(5);
      if(mirrored&&!(id==='ch06.mirror_success'&&at(1))){
        for(let i=1;i<=3;i++)put('mirror'+i,V('mirror_'+['right','center','left'][i-1]+'_'+(p['mirror'+i]?2:1)),[76,50,24][i-1],[35,39,35][i-1],23,{className:'mirror-object'+(Array.from({length:i},(_,j)=>p['mirror'+(j+1)]).every(Boolean)?' mirror-lit':''),actionText:'Повернуть зеркало '+i});
        put('uncharged-crystal',X('crystal_uncharged'),52,57,15,{className:'puzzle-crystal'});
      }
      if(id==='ch06.mirror_success'&&at(1)){
        put('charged-crystal',X('crystal_charged'),at(3)?61:52,at(3)?43:57,at(3)?17:15,{className:'charged-crystal'});
        if(at(4))baby(38,62,22,'calm');
      }
    }
    if(id==='ch07.intro'){
      if(at(2))baby(at(5)?43:45,67,24);
      if(at(5)&&!f.fertilizer_collected)put('silver-fertilizer',C('mooncalf_silver_dung'),34,67,10,{className:'grounded fertilizer',next:'ch07.collect_fertilizer'});
    }
    if(id==='ch07.collect_fertilizer'&&at(1))baby(44,69,28);
    if(/^ch07\.(wait_|return_baby|pet_baby)/.test(id))baby(id==='ch07.wait_baby'&&at(0,0)?34:43,68,28,id==='ch07.wait_sit'?'sleeping':'calm');
    if(id.startsWith('ch08.')||id==='ch09.free_family'){
      if(id==='ch08.slab')put('memorial',P('stone_slab'),50,40,70,{className:'memorial'});
      else if(id==='ch08.bowtruckles')put('twig',C('twig_creature'),50,40,44,{className:'sanctuary-creature'});
      else if(id==='ch08.puffskein')put('puff',C('puffskein'),50,43,53,{className:'sanctuary-creature'});
      else if(id==='ch08.diricawls')put('diricawl',C('diricawl'),50,40,48,{className:'sanctuary-creature diricawl'});
      else if(/family|farewell/.test(id)||id==='ch09.free_family'){
        put('adult-left',C('mooncalf_adult_clean'),26,42,36,{className:'family-adult'});
        put('adult-right',C('mooncalf_adult_clean'),76,42,33,{className:'family-adult reflected'});
        put('baby',C('mooncalf_joyful'),50,56,29);
        if(id==='ch08.family_feed')put('family-bowl',P('feed_bowl'),54,62,30);
      }else{
        put('sanctuary-baby',C('mooncalf_calm'),52,49,26,{className:'sanctuary-creature',next:'ch08.family_intro'});
        put('sanctuary-twig',C('twig_creature'),17,37,21,{className:'sanctuary-creature',next:'ch08.bowtruckles'});
        put('sanctuary-puff',C('puffskein'),79,54,22,{className:'sanctuary-creature',next:'ch08.puffskein'});
        put('sanctuary-bird',C('diricawl'),46,35,16,{className:'sanctuary-creature diricawl',next:'ch08.diricawls'});
        put('sanctuary-slab',P('stone_slab'),23,57,22,{className:'sanctuary-creature',next:'ch08.slab'});
      }
    }
    const partyRevealed=id!=='ch09.party_intro'||state.line>=4;
    if(partyRevealed&&/^ch09\.(party|talk_|repeat_|cake_intro|wish|candles|photo|credits|free_hub)/.test(id)){
      if(id==='ch09.photo'){put('birthday-cake',P('birthday_cake_unlit'),50,51,22,{className:'birthday-cake'});for(const [who,x,y,w] of [['izzy',49,73,10],['thea',34,72,10],['adi',37,48,12],['lina',60,48,9.5],['wendy',81,50,9.5],['eli',22,64,15.5],['ses',74,66,11.5]])put('guest-'+who,S(who),x,y,w,{className:'party-guest party-sprite grounded'});}
      else{
        const gathering=/^ch09\.party/.test(id)||id==='ch09.free_hub';
        if(!/^ch09\.(talk_|repeat_|credits)/.test(id))put('birthday-cake',P(f.candles_out||!(id==='ch09.wish'||id==='ch09.cake_intro'&&at(4))?'birthday_cake_unlit':'birthday_cake_lit'),50,51,/cake_intro|wish|candles/.test(id)?34:22,{className:'birthday-cake',next:'ch09.cake_intro'});
        if(gathering||id==='ch09.cake_intro'||id==='ch09.candles'){
          for(const [who,x,y,w] of [['izzy',49,73,10],['thea',34,72,10],['adi',37,48,12],['lina',60,48,9.5],['wendy',81,50,9.5],['eli',22,64,15.5],['ses',74,66,11.5]]){
            if(s.lines?.[line]?.speaker===who)continue;
            put('guest-'+who,S(who),x,y,w,{className:'party-guest party-sprite grounded',next:['ch09.talk_'+who,'ch09.repeat_'+who]});
          }
          if(id==='ch09.party_intro'&&at(4,6))put('party-confetti',P('party_confetti'),50,50,100,{className:'party-confetti'});
        }
      }
    }
    return items;
  }
  function render(layer,s,state,handlers){
    // The arch backgrounds are 9:16 and cover the frame. Follow their horizontal crop.
    layer.classList?.toggle('arch-framing',/^hidden_clearing_(day|night)$/.test(s.background||''));
    const nodes=new Map(Array.from(layer.children,node=>[node.dataset.visual,node]));
    const order=[];
    function use(key,create){
      const node=nodes.get(key)||create();
      node.dataset.visual=key;
      nodes.delete(key);
      order.push(node);
      return node;
    }
    const available=s.type==='hub'?(s.actions||[]):(handlers.ready?s.lines?.[state.line]?.choices||[]:[]);
    for(const item of specs(s,state)){
      const targets=Array.isArray(item.next)?item.next:[item.next];
      const action=available.find(a=>root.VNModel.matches(state,a.conditions)&&
        (item.actionText?a.text===item.actionText:item.next&&targets.includes(a.next)));
      // An object's artwork survives when typing enables or disables its action.
      const node=use(item.key,()=>document.createElement(item.interactive||item.next||item.actionText?'button':'div'));
      node.className='visual-object '+(item.className||'')+(action?' visual-hit':'');
      Object.assign(node.style,{left:item.x+'%',top:item.y+'%',width:item.w+'%'});
      if(item.src){
        let img=node.firstElementChild;
        if(!img){img=document.createElement('img');img.alt='';img.draggable=false;node.append(img);}
        if((img.getAttribute?img.getAttribute('src'):img.src)!==item.src)img.src=item.src;
      }else node.firstElementChild?.remove();
      if(node.tagName==='BUTTON'){
        node.type='button';
        node.disabled=!action;
        if(action){
          node.setAttribute('aria-label',action.text);
          node.dataset.visualAction=action.id;
          node.onclick=()=>s.type==='hub'?handlers.act(action.id):handlers.choose(action.id);
        }else{
          node.removeAttribute('aria-label');
          delete node.dataset.visualAction;
          node.onclick=null;
        }
      }
    }
    if(s.id==='ch08.slab'){
      const inscription=use('inscription',()=>document.createElement('div'));
      inscription.className='stone-inscription';
      if(!inscription.dataset.filled){
        inscription.dataset.filled='1';
        inscription.textContent=(s.lines||[]).slice(1,5).map(l=>l.text).join('\n\n');
      }
    }
    if(s.id==='ch09.party_intro'&&state.line>=5&&state.line<=7){
      const burst=use('confetti-burst',()=>{
        const wrap=document.createElement('div');
        wrap.className='confetti-burst';
        for(let i=0;i<28;i++){
          const p=document.createElement('span');
          p.className='confetti-piece';
          p.style.left=((i*37+11)%96+2)+'%';
          p.style.animationDelay=((i%7)*0.14)+'s';
          p.style.animationDuration=(2.1+(i%5)*0.32)+'s';
          p.style.background=['#f4d27a','#e88b5a','#86cfa3','#f6ebd2','#7fb8e6','#d96b78'][i%6];
          wrap.append(p);
        }
        return wrap;
      });
      burst.className='confetti-burst';
    }
    if(s.id==='ch09.credits'||(s.id==='ch09.photo'&&state.line>=7)){
      const frame=use('final-photo',()=>{
        const card=document.createElement('figure');
        card.className='final-photo-frame';
        const img=document.createElement('img');
        img.src='assets/story/illustrations/final_group_photo.webp';
        img.alt='Общее праздничное фото друзей';
        const cap=document.createElement('figcaption');
        cap.textContent='С днём рождения, Джервис! ✦ Зимний вечер';
        card.append(img,cap);
        return card;
      });
      frame.className='final-photo-frame';
    }
    for(const node of nodes.values())node.remove();
    let before=layer.firstElementChild;
    for(const node of order){
      if(node===before)before=before.nextElementSibling;
      else layer.insertBefore(node,before);
    }
  }
  root.VNVisuals={render,specs,isForestScene,isStableScene};
})(window);
