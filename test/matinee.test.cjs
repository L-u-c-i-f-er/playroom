// Matinee: the deck, film claims and votes, special cards, scoring, own cards, and random games for 2 to 8 players.
const fs = require('fs'), path = require('path'), assert = require('assert');
const js = f => fs.readFileSync(path.join(__dirname, '..', 'public', 'js', f), 'utf8');
const stub = `const store={get:(k,d)=>d,set(){}};const rid=n=>Math.random().toString(36).slice(2,2+n);const H={};const ENG={};`;
const {MT} = new Function(js('dealmaker-rules.js') + stub + js('matinee-telugu.js') + js('matinee.js') + '\nreturn {MT};')();
const seats = n => Array.from({length:n}, (_, i) => ({id:'p' + i, name:'P' + i}));
const ok = (s, pid, a) => assert.strictEqual(MT.apply(s, pid, a), undefined, JSON.stringify(a));
const all = s => [...s.deck, ...s.pile, s.top, ...(s.claim ? [s.claim.card] : []), ...s.players.flatMap(p => p.hand)];
const act = k => MT.DECK.findIndex(c => c.act === k);
// A table where p0 holds exactly these cards and "Village" (0) is on screen.
function setup(n, hand, extra){
  const s = MT.newGame(seats(n), {cfg:{deck:0}, ...extra}), pool = all(s).filter(id => !hand.includes(id) && id !== 0);
  s.top = 0; s.pile = []; s.players.forEach((p, i) => { p.hand = i ? pool.splice(0, 5) : [...hand]; }); s.deck = pool;
  return s;
}

assert.strictEqual(MT.DECK.length, 120);
assert.strictEqual(new Set(MT.DECK.filter(c => !c.act).map(c => c.name)).size, 108, 'no two cards alike');
assert.strictEqual(MT.max, 8);
{
  const s = MT.newGame(seats(8), {cfg:{hand:8, deck:0}});
  assert(s.players.every(p => p.hand.length === 8)); assert.strictEqual(new Set(all(s)).size, 120); assert(!MT.card(s, s.top).act);
}
{ // a film goes through on a tie, and can't be used twice
  const s = setup(3, [1, 2, 3]);
  assert(MT.apply(s, 'p1', {t:'draw'}).includes('not your turn'));
  assert(MT.apply(s, 'p0', {t:'play', card:1, film:' !! '}).includes('Name a film'));
  ok(s, 'p0', {t:'play', card:1, film:'Test Film'});
  assert.deepStrictEqual(MT.needs(s), ['p1', 'p2']);
  assert(MT.apply(s, 'p0', {t:'vote', yes:true}).includes('others decide'));
  assert(MT.apply(s, 'p1', {t:'table', yes:true}), 'online tables can’t skip the vote');
  ok(s, 'p1', {t:'vote', yes:false}); assert.strictEqual(s.step, 'vote');
  ok(s, 'p2', {t:'vote', yes:true});
  assert.strictEqual(s.top, 1); assert.strictEqual(s.turn, 1);
  ok(s, 'p1', {t:'vote', yes:false}); assert.strictEqual(s.top, 1, 'a late vote changes nothing');
  assert(MT.apply(s, 'p1', {t:'play', card:s.players[1].hand.find(id => !MT.card(s, id).act), film:'test  film!'}).includes('already used'));
}
{ // turned down: the card comes back with one more, and the film can be tried again
  const s = setup(3, [1, 2, 3]);
  ok(s, 'p0', {t:'play', card:1, film:'Nope'}); ok(s, 'p1', {t:'vote', yes:false}); ok(s, 'p2', {t:'vote', yes:false});
  assert.strictEqual(s.top, 0); assert.strictEqual(s.players[0].hand.length, 4); assert(s.players[0].hand.includes(1)); assert.deepStrictEqual(s.used, []);
}
{ // specials
  let s = setup(4, [act('full'), 1]); ok(s, 'p0', {t:'play', card:act('full')});
  assert.strictEqual(s.players[1].hand.length, 7); assert.strictEqual(s.turn, 1); assert.strictEqual(s.top, 0);
  s = setup(4, [act('skip'), 1]); ok(s, 'p0', {t:'play', card:act('skip')}); assert.strictEqual(s.turn, 2);
  s = setup(4, [act('reel'), 1]); ok(s, 'p0', {t:'play', card:act('reel')}); assert.notStrictEqual(s.top, 0); assert(!MT.card(s, s.top).act);
  s = setup(4, [act('skip')]); assert(MT.apply(s, 'p0', {t:'play', card:act('skip')}).includes('can’t finish'));
}
{ // drawing ends the turn; going out scores the cards the others hold
  const s = setup(3, [1]);
  ok(s, 'p0', {t:'draw'}); assert.strictEqual(s.players[0].hand.length, 2); assert.strictEqual(s.turn, 1);
  const w = setup(3, [1]); ok(w, 'p0', {t:'play', card:1, film:'Last One'}); ok(w, 'p1', {t:'vote', yes:true});
  assert.strictEqual(w.phase, 'over'); assert(w.step !== 'vote', 'the vote closes with the round: the results screen has no claim to show'); assert.strictEqual(w.totals.p0, 10); assert.deepStrictEqual(MT.needs(w), []);
}
{ // the vote closes by itself; one device decides out loud
  const s = setup(4, [1, 2]); ok(s, 'p0', {t:'play', card:1, film:'Slow'}); ok(s, 'p1', {t:'vote', yes:false});
  assert.strictEqual(MT.tick(s), false); s.claim.until = 1; assert.strictEqual(MT.tick(s), true); assert.strictEqual(s.top, 0);
  const l = setup(2, [1, 2], {local:true}); ok(l, 'p0', {t:'play', card:1, film:'Loud'}); assert.deepStrictEqual(MT.needs(l), ['p0']);
  ok(l, 'p0', {t:'table', yes:true}); assert.strictEqual(l.top, 1); assert.deepStrictEqual(MT.carry(l), {first:'p0', local:true});
}
{ // the group's own cards join the deck
  assert.deepStrictEqual(MT.cleanCards('Goa trip,  goa  TRIP, x\nBig  boss'), ['Goa trip', 'Big boss']);
  const s = MT.newGame(seats(2), {cfg:{custom:['Goa trip', 'Big boss']}});
  assert.strictEqual(all(s).length, 122); assert.strictEqual(MT.card(s, 201).name, 'Big boss');
}
{ // the Telugu cinema deck: 108 different people, six reels of 18, every photo credited; specials can be left out
  assert.strictEqual(new Set(MT.TEL.map(c => c.name)).size, 108);
  const reels = {}; for (const c of MT.TEL){ reels[c.reelName] = (reels[c.reelName] || 0) + 1; assert(c.hex && c.ini); if (c.img) assert(c.img.startsWith('https://') && c.by && c.lic && c.file, c.name + ' needs a credit'); }
  assert.deepStrictEqual(Object.values(reels), [18, 18, 18, 18, 18, 18]);
  const s = MT.newGame(seats(8)); assert.strictEqual(all(s).length, 120); assert(s.top >= 300);
  assert.strictEqual(all(MT.newGame(seats(8), {cfg:{sp:0}})).length, 108);
}
// places shuffle every round: everyone stays, the order round the table changes, and nobody starts twice running
for (let n = 2; n <= 8; n++){
  let s = MT.newGame(seats(n)); assert.deepStrictEqual(s.players.map(p => p.id), seats(n).map(p => p.id));
  const ring = s => { const a = s.players.map(p => p.id), i = a.indexOf('p0'); return [...a.slice(i), ...a.slice(0, i)].join(); };
  for (let r = 2; r < 40; r++){
    const x = MT.newGame(s.players.map(({id, name}) => ({id, name})), {round:s.round, totals:{p0:7}, cfg:s.cfg, ...MT.carry(s)});
    assert.strictEqual(x.round, r); assert.strictEqual(x.totals.p0, 7);
    assert.deepStrictEqual(x.players.map(p => p.id).sort(), seats(n).map(p => p.id));
    assert.notStrictEqual(x.players[x.turn].id, s.first); if (n > 2) assert.notStrictEqual(ring(x), ring(s));
    s = x;
  }
}
let moves = 0;
for (let g = 0; g < 400; g++){
  const n = 2 + g % 7, s = MT.newGame(seats(n), {cfg:{hand:3 + g % 6, deck:g % 2, sp:g % 3 ? 1 : 0}}), size = all(s).length;
  for (let k = 0; s.phase === 'play'; k++, moves++){
    assert(k < 20000, 'a game must end');
    const id = MT.needs(s)[0], p = s.players.find(q => q.id === id);
    if (Math.random() < .1) ok(s, id, MT.timeout(s, id));
    else if (s.step === 'vote') ok(s, id, {t:'vote', yes:Math.random() < .75});
    else {
      const c = p.hand[Math.random() * p.hand.length | 0], special = MT.card(s, c).act;
      if (special && p.hand.length === 1 || Math.random() < .2) ok(s, id, MT.timeout(s, id));
      else ok(s, id, {t:'play', card:c, film:'Film ' + g + '-' + k});
    }
    const ids = all(s); assert.strictEqual(ids.length, size); assert.strictEqual(new Set(ids).size, size, 'no card lost or doubled');
  }
  assert.strictEqual(s.players.find(p => p.id === s.winner).hand.length, 0);
}
console.log(`ok: matinee — claims, votes, specials and scoring verified; 400 random games for 2–8 players over ${moves} moves`);
