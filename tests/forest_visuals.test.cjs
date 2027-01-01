const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
class Node{
 constructor(tag){this.tagName=String(tag).toUpperCase();this.children=[];this.dataset={};this.style={};this.attrs={}}
 append(n){n.parent=this;this.children.push(n)}
 remove(){this.parent.children=this.parent.children.filter(x=>x!==this)}
 replaceChildren(){this.children=[]}
 setAttribute(k,v){this.attrs[k]=v}
 removeAttribute(k){delete this.attrs[k]}
 get firstElementChild(){return this.children[0]||null}
 get nextElementSibling(){const c=this.parent?.children||[];return c[c.indexOf(this)+1]||null}
 insertBefore(n,ref){if(n.parent)n.remove();n.parent=this;const i=ref?this.children.indexOf(ref):-1;if(i<0)this.children.push(n);else this.children.splice(i,0,n)}
}
global.window={};
for(const p of ['data/registry.js',...Array.from({length:9},(_,i)=>'data/chapters/ch0'+(i+1)+'.js'),'js/scene_visuals.js'])vm.runInThisContext(fs.readFileSync(p,'utf8'));
global.document={createElement:tag=>new Node(tag)};
const M=require('../js/model.js'),e=M.create(window.JERVIS),V=window.VNVisuals;window.VNModel=M;
for(const order of [['left','right'],['right','left']]){
 const state=e.initial(),layer=new Node('div'),handlers={ready:true,act:id=>e.act(state,id),choose:id=>e.choose(state,id)};
 const draw=()=>V.render(layer,e.scenes[state.scene],state,handlers);
 const byKey=k=>layer.children.find(n=>n.dataset.visual===k);
 const finish=()=>{while(state.scene!=='ch02.edge_hub'){const before=byKey('flower-'+order[1])||byKey('tracks');e.next(state);draw();if(before&&byKey(before.dataset.visual))assert.equal(byKey(before.dataset.visual),before);}};
 e.enter(state,'ch02.edge_hub');draw();
 const other=byKey('flower-'+order[1]),first=byKey('flower-'+order[0]);assert(first&&other);
 draw();assert.equal(byKey('flower-'+order[0]),first);
 first.onclick();draw();assert(!byKey('flower-'+order[0]));assert.equal(byKey('flower-'+order[1]),other);
 draw();assert.equal(byKey('flower-'+order[1]),other);finish();assert.equal(byKey('flower-'+order[1]),other);
 other.onclick();draw();assert(!byKey('flower-'+order[1]));assert(!byKey('tracks'));finish();
 const third=byKey('flower-third');assert(third);third.onclick();draw();
 assert.deepEqual(layer.children.map(n=>n.dataset.visual),['tracks']);
 const tracks=byKey('tracks');draw();assert.equal(byKey('tracks'),tracks);
 finish();assert.equal(byKey('tracks'),tracks);assert.equal(tracks.disabled,false);tracks.onclick();draw();assert.equal(state.scene,'ch02.tracks');assert.equal(byKey('tracks'),tracks);
}
const app=fs.readFileSync('js/app.js','utf8');assert(app.includes("scene-visuals"));
console.log('PASS forest visuals: both flower orders, stable DOM images, no overlap, clickable tracks, no repeated creation.');
