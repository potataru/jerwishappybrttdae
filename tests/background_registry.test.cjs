const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const context = {window: {JERVIS: {chapters: {}}}};
vm.createContext(context);
for (const file of ['data/registry.js', ...Array.from({length: 9}, (_, i) => `data/chapters/ch${String(i + 1).padStart(2, '0')}.js`)]) {
  vm.runInContext(fs.readFileSync(file, 'utf8'), context, {filename: file});
}
const data = context.window.JERVIS;
const actual = data.assets.backgrounds;
const pending = data.backgroundSlots;
for (const [id, path] of Object.entries(actual)) {
  assert(fs.existsSync(path), `Registered background ${id} is missing: ${path}`);
}
for (const id of ['corridor_day','forest_edge_day','hidden_clearing_day','hidden_clearing_night','sanctuary_day','birthday_room_evening']) {
  assert.equal(pending[id]?.status, 'ready', `${id} must use the delivered artwork`);
  assert.equal(actual[id], pending[id].path, `${id} registry path mismatch`);
}
assert(actual.birthday_room_dialogue_evening, 'Birthday dialogue angle is missing');
for (const chapter of Object.values(data.chapters)) {
  for (const scene of Object.values(chapter.scenes)) {
    if (!scene.background || scene.background === 'interlude') continue;
    assert(actual[scene.background] || pending[scene.background]?.status === 'pending', `${scene.id}: unresolved background ${scene.background}`);
  }
}
for (const id of ['bedroom_night', 'greenhouse_overview_night']) assert(actual[id], `${id} must use its existing image`);
for (const id of ['ch06.intro', 'ch06.crystal_book', 'ch06.moon', 'ch06.mirrors', 'ch06.mirror_success', 'ch06.night', 'ch06.sleep']) {
  assert.equal(data.chapters.ch06.scenes[id].background, 'bedroom_night', id);
}
for (const id of ['ch07.intro', 'ch07.collect_fertilizer']) assert.equal(data.chapters.ch07.scenes[id].background, 'bedroom_day', id);
for (const id of ['ch07.moon_greenhouse', 'ch07.take_flux']) assert.equal(data.chapters.ch07.scenes[id].background, 'greenhouse_overview_night', id);
console.log('PASS background registry: all nine chapters and six completed slots resolve to image files');
