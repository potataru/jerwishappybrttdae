const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..');global.window={};for(const f of ['data/registry.js','data/chapters/ch01.js'])vm.runInThisContext(fs.readFileSync(path.join(root,f),'utf8'));
const D=window.JERVIS,M=require('../js/model.js'),E=M.create(D),C=E.scenes;let checks=0;function ok(x,msg){assert.ok(x,msg);checks++}
for(const [id,s]of Object.entries(C)){ok(id===s.id,'scene ID');if(s.next&&!s.next.startsWith('$'))ok(C[s.next],'next '+id);for(const l of s.lines||[]){ok(l.text!==undefined&&l.speaker&&l.id,'line '+id);for(const c of l.choices||[])ok(C[c.next],'choice '+c.next)}for(const r of s.redirects||[])ok(C[r.next],'redirect '+r.next)}
function enter(state,id){E.enter(state,'ch01.'+id)}
function finish(state,choice=0){const heard=[];for(let n=0;n<100;n++){const s=C[state.scene];if(s.type==='overview'||s.type==='end')return heard;const l=s.lines[state.line];heard.push(l.text);const options=(l.choices||[]).filter(c=>M.matches(state,c.conditions));if(options.length)E.choose(state,options[Math.min(choice,options.length-1)].id);else E.next(state)}throw Error('loop')}
function talk(state,id,choice=0){enter(state,id);return finish(state,choice)}
// Every authored choice has exactly one branch, then rejoins the next shared scene.
for(const [id,s]of Object.entries(C))for(const l of s.lines||[])for(const c of l.choices||[]){const target=C[c.next];ok(target,'target '+c.next);if(target.type==='dialogue')ok(target.lines.length>0||target.redirects,'branch content '+c.next)}
let routes=0;
for(const introOrder of [['eli','izzy'],['izzy','eli']])for(const adiFirst of [false,true])for(const firstChoice of [0,1,2])for(const breakfast of [0,1,2])for(const breakfastChoice of [0,1,2])for(const greenhouse of [false,true]){
 const s=E.initial();enter(s,'intro');finish(s);ok(s.scene==='ch01.common_room','intro arrival');
 if(adiFirst){talk(s,'adi',firstChoice);ok(!s.flags.message_delivered,'no early message')}
 for(const id of introOrder)talk(s,id,firstChoice);
 ok(s.flags.izzy_request,'Izzy request');
 if(adiFirst){const lines=talk(s,'adi_repeat');ok(lines.includes('Я вам не сова.'),'late delivery');ok(s.flags.message_delivered,'late flag');ok(!talk(s,'adi_repeat').includes('Я вам не сова.'),'one-time late delivery')}
 else{const lines=talk(s,'adi',firstChoice);ok(lines.includes('Я вам не сова.'),'immediate delivery');ok(s.flags.message_delivered,'immediate flag');ok(!talk(s,'adi_repeat').includes('Я вам не сова.'),'one-time immediate delivery')}
 if(greenhouse){enter(s,'greenhouse');ok(s.flags.visited_greenhouse,'greenhouse visit');finish(s);talk(s,'ses',0);ok(s.flags.offered_ses_help,'help flag')}
 const mapOrigin=s.scene;s.flags.map_origin=mapOrigin;enter(s,'map_intro');finish(s);ok(s.flags.map_intro_seen&&s.scene===mapOrigin,'map thought returns');
 enter(s,'hall');let heard=[];for(let n=0;n<20&&s.scene==='ch01.hall';n++){const l=C[s.scene].lines[s.line];heard.push(l.text);if(l.choices)E.choose(s,l.choices[breakfast].id);else E.next(s)}
 const group=['group_a','group_b','alone'][breakfast];ok(s.scene==='ch01.'+group,'breakfast choice');
 heard=finish(s,breakfastChoice);ok(s.scene==='ch01.end','ending');ok(s.flags.chapter_complete,'end flag');
 if(group==='group_a')ok(heard.includes('Подтверждаю. Сам видел.')===greenhouse,'greenhouse condition');
 ok(JSON.stringify(E.restore(JSON.parse(JSON.stringify(s))))===JSON.stringify(s),'save roundtrip');routes++;
}
// All optional morning options and repeats.
for(const [id,choices]of [['eli',3],['izzy',3],['adi',3],['wendy',2],['lina',3],['ses',3],['thea',2]])for(let i=0;i<choices;i++){
 const s=E.initial();s.flags.map_unlocked=true;talk(s,id,i);ok(s.visits[id]===true,'visit '+id+i);ok(talk(s,id+'_repeat').length>0,'repeat '+id+i);
}
// Two independent snowball/snowman choices.
for(let a=0;a<2;a++)for(let b=0;b<2;b++){const s=E.initial();enter(s,'thea');for(let n=0;n<40&&s.scene!=='ch01.courtyard';n++){const l=C[s.scene].lines[s.line];if(l.choices)E.choose(s,l.choices[s.scene==='ch01.thea'?a:b].id);else E.next(s)}ok(s.visits.thea,'Thea route')}
// Old save migration cannot resume in the middle of a rewritten line.
const old={...E.initial(),version:1,scene:'ch01.stadium',line:8,visits:{adi:true},flags:{map_unlocked:true}};const migrated=E.restore(old);ok(migrated.version===M.VERSION&&migrated.line===0&&migrated.visits.adi,'migration');
for(const c of Object.values(D.characters))for(const img of Object.values(c.portraits||{}))ok(fs.existsSync(path.join(root,img)),'portrait '+img);
console.log(JSON.stringify({routes,checks,result:'PASS'}));
