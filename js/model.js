/* Pure state transitions. No DOM, assets, chapter-specific IDs or network calls. */
(function(root) {
  'use strict';
  const VERSION = 3;
  const own = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
  const pathParts = path => {
    if(typeof path !== 'string' || !path || path.split('.').some(k=>['__proto__','constructor','prototype'].includes(k))) throw new Error('Invalid state path');
    return path.split('.');
  };
  function get(obj,path) { return pathParts(path).reduce((v,k)=>v != null && own(v,k) ? v[k] : undefined,obj); }
  function put(obj,path,value) { const keys=pathParts(path),last=keys.pop(); let at=obj; for(const k of keys) { if(!at[k] || typeof at[k]!=='object') at[k]={}; at=at[k]; } at[last]=value; }
  function matches(state,condition) {
    if(!condition) return true;
    if(condition.all) return condition.all.every(c=>matches(state,c));
    if(condition.any) return condition.any.some(c=>matches(state,c));
    if(condition.not) return !matches(state,condition.not);
    if(condition.eq) return get(state,condition.eq[0])===condition.eq[1];
    if(condition.gte) return Number(get(state,condition.gte[0]))>=condition.gte[1];
    if(condition.includes) return (get(state,condition.includes[0])||[]).includes(condition.includes[1]);
    throw new Error('Unknown condition');
  }
  function effects(state,list=[]) {
    for(const e of list) {
      if(!matches(state,e.conditions)) continue;
      if(e.set) put(state,e.set,copy(e.value));
      else if(e.toggle) put(state,e.toggle,!get(state,e.toggle));
      else if(e.increment) put(state,e.increment,(Number(get(state,e.increment))||0)+(e.by??1));
      else if(e.add) {const arr=get(state,e.add)||[];if(!arr.includes(e.value))put(state,e.add,[...arr,e.value]);}
      else if(e.remove) {const arr=get(state,e.remove)||[];put(state,e.remove,arr.filter(v=>v!==e.value));}
      else throw new Error('Unknown effect');
    }
  }
  function copy(v) {return v===undefined ? undefined : JSON.parse(JSON.stringify(v));}
  function initial(chapter) {return {version:VERSION,chapter:chapter.id,day:1,phase:chapter.initialPhase||'morning',scene:chapter.start,line:0,view:'scene',flags:{},visits:{},decisions:{},knowledge:[],journal:[],inventory:[],firstHelper:null,trust:{},puzzles:{}};}
  function create(data) {
    const resolve=(state,target)=>typeof target==='string'&&target.startsWith('$') ? get(state,target.slice(1)) : target;
    const scenes=Object.assign({},...Object.values(data.chapters).map(c=>c.scenes));
    function skip(state) {const s=scenes[state.scene];while(s.lines && state.line<s.lines.length && !matches(state,s.lines[state.line].conditions))state.line++;}
    function enter(state,id,depth=0) {
      if(depth>16 || !scenes[id])throw new Error('Invalid transition: '+id);
      const chapter=id.split('.')[0],changed=state.chapter!==chapter;
      state.scene=id;state.line=0;state.view='scene';
      const s=scenes[id];state.chapter=chapter;if(changed)state.phase=data.chapters[chapter].initialPhase||'story';effects(state,s.enterEffects);
      const redirect=(s.redirects||[]).find(r=>matches(state,r.conditions));
      if(redirect)return enter(state,redirect.next,depth+1);
      skip(state);return state;
    }
    function next(state) {
      const s=scenes[state.scene],l=s.lines?.[state.line];
      if(!l || l.choices?.some(c=>matches(state,c.conditions)))return false;
      effects(state,l.effects); state.line++;skip(state);
      if(state.line>=s.lines.length) {effects(state,s.effects);if(s.next)enter(state,resolve(state,s.next));}
      return true;
    }
    function choose(state,id) {
      const s=scenes[state.scene],l=s.lines?.[state.line];
      const c=l?.choices?.find(c=>c.id===id && matches(state,c.conditions));if(!c)return false;
      effects(state,c.effects);
      if(c.next==='@next') {
        state.line++;skip(state);
        if(state.line>=s.lines.length) {effects(state,s.effects);if(s.next)enter(state,resolve(state,s.next));}
      } else {effects(state,s.effects);enter(state,resolve(state,c.next));}
      return true;
    }
    function act(state,id) {
      const s=scenes[state.scene];
      if(s.type!=='hub')return false;
      const action=(s.actions||[]).find(a=>a.id===id&&matches(state,a.conditions));
      if(!action)return false;
      effects(state,action.effects);
      if(action.next)enter(state,resolve(state,action.next));
      return true;
    }
    function restore(raw) {
      if(!raw || typeof raw!=='object' || !data.chapters[raw.chapter])return null;
      if(raw.version===1){
        const migrated=initial(data.chapters[raw.chapter]);
        for(const field of ['visits','decisions','knowledge','journal','inventory','firstHelper','trust','puzzles'])if(own(raw,field))migrated[field]=copy(raw[field]);
        const known=['ch01.common_room','ch01.stadium','ch01.greenhouse','ch01.library','ch01.courtyard'];
        migrated.scene=raw.phase==='breakfast'?'ch01.hall':raw.phase==='after_lesson'?'ch01.end':known.includes(raw.scene)?raw.scene:data.chapters[raw.chapter].start;
        migrated.phase=raw.phase==='breakfast'?'breakfast':raw.phase==='after_lesson'?'chapter_complete':'morning';
        migrated.flags={...(raw.flags||{}),map_unlocked:!!raw.flags?.map_unlocked};
        for(const loc of ['stadium','greenhouse','library','courtyard'])if(raw.visits && Object.keys(raw.visits).length)migrated.flags['intro_'+loc]=true;
        migrated.flags.visited_greenhouse=!!raw.visits?.ses;
        return migrated;
      }
      if(![2,VERSION].includes(raw.version) || !scenes[raw.scene])return null;
      const d=initial(data.chapters[raw.chapter]);
      for(const k of Object.keys(d))if(own(raw,k))d[k]=copy(raw[k]);
      if(!['scene','map'].includes(d.view)||!Number.isInteger(d.line)||d.line<0||typeof d.phase!=='string')return null;
      for(const k of ['flags','visits','decisions','trust','puzzles'])if(!d[k]||typeof d[k]!=='object'||Array.isArray(d[k]))return null;
      for(const k of ['knowledge','journal','inventory'])if(!Array.isArray(d[k]))return null;
      d.version=VERSION;
      const s=scenes[d.scene];
      if(s.legacyRedirect)return enter(d,s.legacyRedirect);
      if(raw.version===2&&s.legacyLineMap){if(s.legacyLineMap[d.line]===undefined)return null;d.line=s.legacyLineMap[d.line];}
      if(s.lines && d.line>=s.lines.length)return null;
      if(d.view==='map' && !(s.allowMap||(s.type==='overview'&&matches(d,data.map.conditions))))d.view='scene';
      skip(d);return d;
    }
    return {scenes,initial:()=>initial(Object.values(data.chapters)[0]),enter,next,choose,act,restore};
  }
  const api={VERSION,get,matches,effects,create};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.VNModel=api;
})(typeof window!=='undefined'?window:globalThis);
