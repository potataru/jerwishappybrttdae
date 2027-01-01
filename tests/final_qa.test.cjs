const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
global.window={};for(const p of ['data/registry.js',...Array.from({length:9},(_,i)=>'data/chapters/ch0'+(i+1)+'.js'),'js/scene_visuals.js'])vm.runInThisContext(fs.readFileSync(p,'utf8'));
const M=require('../js/model.js'),e=M.create(window.JERVIS),V=window.VNVisuals;
window.VNModel=M;
const available=s=>(e.scenes[s.scene].actions||[]).filter(a=>M.matches(s,a.conditions));
function go(id){const s=e.initial();e.enter(s,id);return s}
function untilHub(s){for(let i=0;i<100&&e.scenes[s.scene].type!=='hub';i++){const l=e.scenes[s.scene].lines[s.line];assert(l);const choice=(l.choices||[]).find(c=>M.matches(s,c.conditions));if(choice)e.choose(s,choice.id);else e.next(s)}assert.equal(e.scenes[s.scene].type,'hub')}
function act(s,id){const a=available(s).find(a=>a.next===id);assert(a,id);e.act(s,a.id);untilHub(s)}
// Exhaustible actions, with a repeatable soothing action only when genuinely needed.
let s=go('ch02.clearing_hub');
for(const id of ['sit','talk','hand','approach','pet','wait']){act(s,'ch02.baby_'+id);assert(!available(s).some(a=>a.next==='ch02.baby_'+id))}
s.flags.baby_frightened=true;assert(available(s).some(a=>a.next==='ch02.baby_wait'));
act(s,'ch02.baby_wait');act(s,'ch02.arch_intro');
assert.equal(s.scene,'ch02.arch_hub');act(s,'ch02.clearing_hub');assert(!available(s).some(a=>a.next==='ch02.arch_intro'));assert(available(s).some(a=>a.next==='ch02.arch_hub'));assert(available(s).some(a=>a.next==='ch02.take_baby'));
assert.equal(e.scenes['ch02.tracks'].lines[0].choices.length,1);
// On the way to the bedroom no creature or props are revealed.
for(const [who,cut,bg] of [['adi',6,'corridor_day'],['eli',6,'corridor_day'],['ses',8,'corridor_day'],['lina',7,'corridor_day']]){
 const s=go('ch03.'+who+'_first'),sc=e.scenes[s.scene];
 while(s.line<cut){assert.equal(sc.lines[s.line].background,bg);assert(!V.specs(sc,s).some(x=>x.key==='baby'));e.next(s);}
 assert.equal(sc.background,'bedroom_day');assert(s.line>=cut);assert(V.specs(sc,s).some(x=>x.key==='baby'));
}
// All three meanings already known: no re-asking or redundant hint.
s=go('ch04.rune_hub');s.knowledge=['life','light','bond'];assert.deepEqual(available(s).map(a=>a.next),['ch04.rune_complete']);
// Surprise timing and four guests; cake/photograph staged after the matching events.
s=go('ch09.party_intro');const sc=e.scenes[s.scene];for(let i=0;i<4;i++){assert.equal(sc.lines[s.line].background,'corridor_day');assert.equal(V.specs(sc,s).length,0);e.next(s)}
assert.equal(V.specs(sc,s).filter(x=>x.key.startsWith('guest-')).length,5);
s=go('ch09.party_hub');assert.deepEqual(available(s).filter(a=>a.next.startsWith('ch09.talk_')).map(a=>a.next),['ch09.talk_adi','ch09.talk_eli','ch09.talk_ses','ch09.talk_lina','ch09.talk_wendy']);
for(const [who,signature] of [['eli','Люблю-обнимаю!!! ❤️'],['ses','Schiaffo!'],['lina','С днём рождения 💜'],['wendy','Тихих вечеров и весёлых приключений иногда, чтобы совсем не заскучал']])assert(e.scenes['ch09.talk_'+who].lines.some(l=>l.text.includes(signature)));
for(const who of ['izzy','thea']){const old={...go('ch09.party_hub'),version:2,scene:'ch09.talk_'+who,line:4};assert.equal(e.restore(old).scene,'ch09.party_hub')}
const previous={...go('ch09.talk_eli'),version:2,line:3,firstHelper:'eli',flags:{eli_knows_baby:true}};assert.equal(e.restore(previous).line,6);
s=go('ch09.photo');assert(V.specs(e.scenes[s.scene],s).some(x=>x.key==='birthday-cake'));assert.equal(V.specs(e.scenes[s.scene],s).filter(x=>x.key.startsWith('guest-')).length,5);
s=go('ch07.after_sources');assert(V.specs(e.scenes[s.scene],s).filter(x=>x.key==='baby').length<=1);
assert(fs.readFileSync('js/scene_visuals.js','utf8').includes('rune-glow'));
assert(fs.readFileSync('style.css','utf8').includes("url('assets/story/books_runes/textbook.png')"));
console.log('PASS final QA: one-time actions, invitation backgrounds, known runes, surprise timing, four guests, greetings, old saves, photograph, rays, book art');
