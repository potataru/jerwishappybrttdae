const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
global.window={};require('../data/registry.js');
const D=window.JERVIS;
class Element{
 constructor(tag,cls='',text=''){this.tag=tag;this.className=cls;this.textContent=text;this.children=[];this.dataset={};this.style={};this.attributes={};this.classList={toggle:()=>{}};}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(){this.children=[]}
 setAttribute(k,v){this.attributes[k]=v}
}
const ids=new Map(),$=id=>{if(!ids.has(id))ids.set(id,new Element(id));return ids.get(id);};
const calls=[],state={};const code=fs.readFileSync('js/app.js','utf8');
const renderMap=code.slice(code.indexOf('  function renderMap(s){'),code.indexOf('  function confirmBreakfast()'));
const ctx={$,D,state,app:{dataset:{}},M:{matches:()=>true},el:(...args)=>new Element(...args),enter:id=>calls.push(id),confirmBreakfast:()=>calls.push('confirm'),engine:{act:(s,id)=>{calls.push(id);return true}},commit:()=>calls.push('commit')};
vm.createContext(ctx);vm.runInContext(renderMap,ctx);
ctx.renderMap({type:'overview',location:'common_room'});
const pins=$('map-points').children, cards=$('map-destinations').children;
assert.equal(pins.length,6);assert.equal(cards.length,6);
assert.equal(pins[0].attributes['aria-current'],'location');assert.equal(cards[0].attributes['aria-current'],'location');
for(let i=0;i<6;i++){assert.equal(pins[i].dataset.location,cards[i].dataset.location);assert.equal(pins[i].attributes['aria-label'],cards[i].attributes['aria-label']);assert.equal(pins[i].children.length,1);assert.equal(cards[i].children.length,2);}
pins[1].onclick();cards[1].onclick();pins.at(-1).onclick();cards.at(-1).onclick();
assert.deepEqual(calls,[D.locations.stadium.scene,D.locations.stadium.scene,'confirm','confirm']);
ctx.renderMap({type:'hub',title:'Друзья',actions:[{id:'one',text:'Пригласить друга'},{id:'two',text:'Посмотреть дневник'}]});
assert.equal($('map-points').children.length,0);assert.equal($('map-destinations').children.length,1);$('map-destinations').children[0].onclick();assert.deepEqual(calls.slice(-2),['one','commit']);
const css=fs.readFileSync('style.css','utf8');const html=fs.readFileSync('index.html','utf8');
assert(css.includes('#map-canvas{position:relative;width:100%;height:100%;aspect-ratio:16 / 9;'));
assert(!html.includes('id="map-left"'));assert(!code.includes('map-scroll\').scrollLeft'));
console.log('PASS compact map: all six labels, full-name destinations, same navigation, breakfast confirmation, consultation hub.');
