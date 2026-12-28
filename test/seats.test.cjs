// Places: shuffled between rounds, everyone leads once a lap, nobody leads twice running, and the chip games only move seats after a full lap.
const fs = require('fs'), path = require('path'), assert = require('assert');
const js = f => fs.readFileSync(path.join(__dirname, '..', 'public', 'js', f), 'utf8');
const stub = `const store={get:(k,d)=>d,set(){}};const rid=n=>Math.random().toString(36).slice(2,2+n);const H={};const ENG={};const app={addEventListener(){}},document=app;const addEventListener=()=>{};
let ui={},GID='',G=null,mode=null,me='',form={locals:[]},net={},muted=false,screen='';const esc=s=>s,sheet=x=>x,avatar=()=>'',send=()=>{},render=()=>{},toast=()=>{},freshUI=()=>({}),sfx=()=>{};let seenLog=0;`;
const {reseat, ENG, newGame} = new Function(js('dealmaker-rules.js') + stub + ['bingo', 'leastcount', 'rummy', 'poker', 'teenpatti', 'uno'].map(f => js(f + '.js')).join('\n') + '\nreturn {reseat, ENG, newGame};')();
const seats = n => Array.from({length:n}, (_, i) => ({id:'p' + i, name:'P' + i}));
const ring = a => { const ids = a.map(p => p.id), i = ids.indexOf('p0'); return [...ids.slice(i), ...ids.slice(0, i)].join(); };

for (const laps of [false, true]) for (let n = 2; n <= 10; n++){
  let s = seats(n), led = ['p0']; const leads = ['p0'];
  for (let r = 1; r < n * 12; r++){
    const x = reseat(s, led, {laps});
    assert.deepStrictEqual(x.seats.map(p => p.id).sort(), seats(n).map(p => p.id).sort(), 'nobody is lost');
    assert.strictEqual(x.moved, !laps || r % n === 0, 'the chip games shuffle only when everyone has dealt');
    if (n > 2) assert.strictEqual(ring(x.seats) !== ring(s), x.moved);
    if (x.moved) assert.strictEqual(x.seats[0].id, x.led.at(-1));
    leads.push(x.led.at(-1)); assert.notStrictEqual(leads.at(-1), leads.at(-2), 'never the same leader twice running');
    ({seats:s, led} = x);
  }
  for (let i = 0; i < leads.length; i += n) assert.strictEqual(new Set(leads.slice(i, i + n)).size, n, 'everyone leads once a lap');
}
// Someone out of the game never leads, even as the last one left in, and a newcomer gets a turn too.
for (let k = 0; k < 200; k++) for (const laps of [false, true]){
  const s = seats(5), live = s.filter(p => p.id !== 'p2');
  assert.notStrictEqual(reseat(s, ['p0', 'p1'], {live, laps}).led.at(-1), 'p2');
  assert.strictEqual(reseat(s, ['p0', 'p1', 'p3'], {live, laps}).led.at(-1), 'p4');
  assert.strictEqual(reseat(s, ['p1'], {live:[s[1]], laps}).led.at(-1), 'p1');
  assert(reseat(s, ['gone'], {live, laps}).led.length === 2);
}
// Each game really starts with (or gives the deal to) the leader it is told.
for (let k = 0; k < 60; k++) for (const lead of ['p0', 'p1', 'p2', 'p3']){
  const x = {round:k, led:['p9', lead]}, id = (s, i) => s.players[i].id;
  for (const g of ['leastcount', 'rummy']){ const s = ENG[g].newGame(seats(4), x); assert.strictEqual(id(s, s.turn), lead, g); }
  assert.strictEqual(id(...(s => [s, s.btn])(ENG.poker.newGame(seats(4), x))), lead);
  assert.strictEqual(id(...(s => [s, s.dealer])(ENG.teenpatti.newGame(seats(4), x))), lead);
  assert.strictEqual(id(...(s => [s, s.turn])(newGame(seats(4), x))), lead);
  for (const g of ['uno', 'unoflip', 'unonm']) assert(ENG[g].newGame(seats(4), x).log.some(l => l.text.includes(`P${lead[1]} deals`)), g);
  const b = ENG.bingo.newGame(seats(4), x); for (const p of b.players) ENG.bingo.apply(b, p.id, {t:'grid', grid:Array.from({length:25}, (_, i) => i + 1)}); assert.strictEqual(id(b, b.turn), lead);
}
assert(ENG.poker.sits(0) && !ENG.poker.sits(5) && ENG.teenpatti.sits(5, {boot:10}) && ENG.rummy.sits(101, {pool:101}) && !ENG.rummy.sits(500, {pool:0}) && ENG.leastcount.sits(100, {limit:100}));
console.log('ok: seats — new places, fair turns to start, and chip games shuffle once a lap');
