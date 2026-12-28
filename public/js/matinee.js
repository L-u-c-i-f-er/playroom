/* =====================================================================
   MATINEE — Playroom's own film-naming card game, with two decks: people of
   Telugu cinema (matinee-telugu.js), or things films are made of: a place, a
   person, a thing, a moment, a song, a twist.
   On your turn play a card and name one film that has both your card and
   the one on screen. The table votes; a tie goes to the player. Turned
   down: the card comes back and you draw one. A film counts once a round.
   No idea? Draw a card, and your turn ends. First empty hand wins the round
   and a point for every card the others still hold.
   Cards 0..107 are the six reels, 108..119 the specials, 200+ the host's own, 300+ Telugu cinema.
   ===================================================================== */
const MT = (() => {
  const REELS = [
    {name:'Place', hex:'#1f7a6d', cards:'🏡 Village|🎓 College|🚂 Train|🚌 Bus|🛕 Temple|⚖️ Courtroom|⛓️ Jail|🏥 Hospital|✈️ Airport|🏖️ Beach|🏰 Palace|🏭 Factory|🚓 Police station|🧺 Market|🌳 Forest|⛰️ Hills|🌍 Foreign city|🌆 Rooftop'},
    {name:'Person', hex:'#c2562a', cards:'👯 Long-lost twin|👨‍🦳 Strict father|🧓 Village head|🕴️ Corrupt minister|🤝 Loyal friend|🤡 Comic uncle|👮 Tough cop|👹 Gang boss|🩺 Doctor|🎒 Student|👵 Grandmother|🌾 Farmer|🎖️ Army officer|🧸 Orphan|👻 Ghost|📰 Reporter|💼 Rich boss|🥷 Thief'},
    {name:'Thing', hex:'#9a6a10', cards:'🏍️ Motorbike|🗡️ Sword|💌 Love letter|🖼️ Old photograph|📱 Phone call|💰 Bag of cash|📔 Diary|📿 Locket|🔫 Gun|🕶️ Sunglasses|🥥 Coconut|🚚 Truck|💐 Flowers|☂️ Umbrella|📻 Radio|🐎 Horse|💣 Bomb|🏆 Trophy'},
    {name:'Moment', hex:'#b3264a', cards:'💒 Wedding|🏎️ Car chase|🚶 Slow-motion entry|🎤 Big speech|⚰️ Funeral|💍 Proposal|👋 Tearful goodbye|🖐️ A slap|👊 One against many|👶 A birth|📝 Exam|🪔 Festival|🏏 Sports match|🫂 Reunion|🏃 Great escape|🎂 Birthday|🍛 Family dinner|🌧️ Caught in the rain'},
    {name:'Song', hex:'#6a3fb0', cards:'☔ Rain song|🎊 Festival song|🥁 Wedding song|💔 Sad song|💞 Love duet|❄️ Snow song|🌟 Entry song|🕺 Dance battle|🌙 Lullaby|🪩 Party song|🪘 Drum song|💃 Classical dance|🧑‍🤝‍🧑 Friendship song|🛣️ Travel song|🙏 Devotional song|🎙️ Rap|🌽 Harvest song|🗼 Song shot abroad'},
    {name:'Twist', hex:'#26599c', cards:'⏪ Flashback|🔥 Revenge|❓ Mistaken identity|🎭 Double role|🌀 Memory loss|🤫 Secret past|🐍 Betrayal|⏳ Time jump|🕯️ Sacrifice|🥸 Disguise|🏚️ Family feud|🗺️ Hidden treasure|♻️ Rebirth|✉️ Blackmail|🚐 Kidnapping|🗳️ Election|📈 Rags to riches|😢 Sad ending'},
  ];
  const split = t => { const i = t.indexOf(' '); return {icon:t.slice(0, i), name:t.slice(i + 1)}; };
  const DECK = REELS.flatMap((r, k) => r.cards.split('|').map(t => ({...split(t), reel:k})));
  const SPECIAL = {
    full:{icon:'🎟️', name:'Houseful', desc:'The next player draws 2.'},
    skip:{icon:'🍿', name:'Interval', desc:'The next player misses a turn.'},
    reel:{icon:'🎞️', name:'Reel Change', desc:'Swap the card on screen for a new one.'},
  };
  for (const act of Object.keys(SPECIAL)) for (let i = 0; i < 4; i++) DECK.push({...SPECIAL[act], act});
  const TEL_REELS = {Hero:'#b3264a', Heroine:'#8a3fa8', Comedy:'#c2562a', Character:'#1f7a6d', Music:'#26599c', Director:'#7a5a10'};
  const TEL = [...MT_TELUGU, ...MT_EASY_MORE].map(([reel, name, img, by, lic, file]) => ({name, reelName:reel, hex:TEL_REELS[reel], img, by, lic, file, ini:name.split(/[ .]+/).filter(Boolean).map(w => w[0]).join('').slice(0, 3)}));
  const TEL0 = 300, OWN = 200, VOTE_MS = 30000, OWN_MAX = 60;
  const cfg = {deck:1, sp:1, hand:5, custom:store.get('mt-custom', [])};   // deck: 3 Easy, 2 Medium, 1 Advanced (all Telugu cinema), 0 film moments; sp: play with the special cards
  const idsIn = films => [...new Set(films.flat())].map(n => TEL0 + TEL.findIndex(c => c.name === n));
  const FILMS = [...MT_FILMS, ...MT_EASY_FILMS], MEDIUM = idsIn(MT_FILMS), EASY = idsIn(FILMS).filter(id => /^Hero/.test(TEL[id - TEL0]?.reelName));   // Hero and Heroine
  const deckOf = c => [...(c.deck === 3 ? EASY : c.deck === 2 ? MEDIUM : c.deck ? MT_TELUGU.map((_, i) => TEL0 + i) : DECK.flatMap((x, i) => x.act ? [] : [i])), ...(c.sp ? DECK.flatMap((x, i) => x.act ? [i] : []) : []), ...(c.custom || []).map((_, i) => OWN + i)];
  const linked = (a, b) => FILMS.some(f => f.includes(TEL[a - TEL0]?.name) && f.includes(TEL[b - TEL0]?.name));
  const card = (s, id) => id >= TEL0 ? TEL[id - TEL0] : id >= OWN ? {icon:'⭐', name:s?.cfg?.custom?.[id - OWN] || 'Own card', own:true} : DECK[id];
  // The host's own cards: one per line or comma, 2–28 characters, no repeats, at most 60.
  const cleanCards = t => {
    const seen = new Set(), out = [];
    for (const raw of String(t || '').split(/[,\n]/)){
      const w = raw.replace(/\s+/g, ' ').trim().slice(0, 28), k = w.toLowerCase();
      if (w.length < 2 || seen.has(k)) continue;
      seen.add(k); out.push(w); if (out.length >= OWN_MAX) break;
    }
    return out;
  };
  const cleanFilm = t => String(t ?? '').replace(/\s+/g, ' ').trim().slice(0, 60);
  const filmKey = t => t.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, '');

  /* ----- rules ----- */
  // New places every round: a different order round the table, and never the same player starting twice running.
  function reseat(seats, first){
    const ring = a => { const ids = a.map(p => p.id), i = ids.indexOf(seats[0].id); return [...ids.slice(i), ...ids.slice(0, i)].join('|'); };
    const was = ring(seats); let out;
    do out = shuffle([...seats]); while (seats.length > 2 && ring(out) === was);
    if (out[0].id === first) out.push(out.shift());
    return out;
  }
  function newGame(seats, extra = {}){
    if (extra.round) seats = reseat(seats, extra.first);
    const c = {...cfg, ...(extra.cfg || {})};
    const s = {...extra, cfg:c, totals:{...(extra.totals || {})}, round:(extra.round || 0) + 1, phase:'play', step:'play', gid:rid(8), ack:extra.ack || {}, log:[], ln:0,
      players:seats.map(p => ({id:p.id, name:p.name, hand:[]})), deck:[], pile:[], used:[], claim:null, winner:null, gain:0, last:null};
    s.deck = shuffle(deckOf(c));
    const n = Math.max(3, Math.min(8, c.hand || 5, Math.floor((s.deck.length - 13) / s.players.length)));   // a small deck deals fewer, so there's always something to draw
    for (let i = 0; i < n; i++) s.players.forEach(p => p.hand.push(s.deck.pop()));
    // Easy and Medium: the first card on screen shares a famous film with a card the first player holds.
    const i = c.deck >= 2 ? s.deck.findIndex(id => s.players[0].hand.some(h => h !== id && linked(h, id))) : -1;
    s.top = i < 0 ? fresh(s) : s.deck.splice(i, 1)[0];
    s.turn = 0; s.first = s.players[0].id;
    log(s, `Round ${s.round}. ${s.round > 1 ? 'Places shuffled. ' : ''}On screen: ${card(s, s.top).name}. ${s.players[s.turn].name} starts`, 'turn');
    return s;
  }
  function refill(s){
    if (s.deck.length || !s.pile.length) return;
    s.deck = shuffle(s.pile, reseed(s)); s.pile = []; log(s, 'The played cards were shuffled into a new deck');
  }
  function take(s, p, n){ let got = 0; for (; got < n; got++){ refill(s); if (!s.deck.length) break; p.hand.push(s.deck.pop()); } return got; }
  // The next card films can be matched to; specials that come up go under the deck.
  function fresh(s){
    refill(s);
    const i = s.deck.findLastIndex(id => !card(s, id).act);
    return i < 0 ? null : s.deck.splice(i, 1)[0];
  }
  const after = (s, k = 1) => (s.turn + k) % s.players.length;
  function advance(s, k = 1){
    s.turn = after(s, k); s.step = 'play'; s.claim = null;
    log(s, `${s.players[s.turn].name}’s turn`, 'turn');
  }
  const voters = s => s.players.filter(p => p.id !== s.claim?.by).map(p => p.id);
  function settle(s, good){
    const c = s.claim, p = P(s, c.by), name = card(s, c.card).name, on = card(s, s.top).name;
    s.last = {by:c.by, film:c.film, a:on, b:name, good};
    if (!good){
      p.hand.push(c.card); take(s, p, 1);
      log(s, `The table turned down “${c.film}”. ${p.name} takes the card back and draws one`, 'big', {title:'Cut!', sub:`“${c.film}” didn’t count`});
      tell(s, [p.id], 'The table said no. You drew a card');
      return advance(s);
    }
    s.pile.push(s.top); s.top = c.card;
    s.used.push(c.film); s.usedK = [...(s.usedK || []), filmKey(c.film)];
    log(s, `“${c.film}” counts: ${on} + ${name}`, 'good');
    if (p.hand.length) return advance(s);
    s.gain = s.players.reduce((a, q) => a + q.hand.length, 0);
    s.totals[p.id] = (s.totals[p.id] || 0) + s.gain;
    s.winner = p.id; s.phase = 'over'; s.step = 'play'; s.claim = null;
    log(s, `${p.name} played every card and scores ${s.gain}`, 'win', {title:`${p.name} wins the round!`, sub:`“${c.film}” · +${s.gain}`});
  }
  // Decided as soon as the rest can't change it. A tie goes to the player.
  function count(s){
    const n = voters(s).length, yes = Object.values(s.claim.votes).filter(Boolean).length, no = Object.keys(s.claim.votes).length - yes;
    if (no * 2 > n) settle(s, false); else if (yes * 2 >= n) settle(s, true);
  }
  function apply(s, pid, a){
    if (!a || typeof a !== 'object') return 'That move was not understood';
    const p = P(s, pid); if (!p) return 'You’re watching this game';
    if (s.phase !== 'play') return 'This round is over';
    if (s.step === 'vote'){
      if (a.t === 'table' && s.local) return settle(s, !!a.yes);   // one device: the table decides out loud
      if (a.t !== 'vote') return 'The table is still deciding on the last film';
      if (pid === s.claim.by) return 'The others decide on your film';
      if (pid in s.claim.votes) return 'You already voted';
      s.claim.votes[pid] = !!a.yes;
      return count(s);
    }
    if (a.t === 'vote' || a.t === 'table') return;   // a vote that arrived just after it was decided: nothing to do
    if (p !== s.players[s.turn]) return 'It’s not your turn';
    if (a.t === 'draw'){
      log(s, take(s, p, 1) ? `${p.name} drew a card` : `${p.name} had no card left to draw`);
      return advance(s);
    }
    if (a.t === 'play'){
      const i = p.hand.indexOf(a.card); if (i < 0) return 'Pick a card from your hand';
      const c = card(s, a.card);
      if (c.act){
        if (p.hand.length === 1) return 'You can’t finish on a special card. Draw instead';
        p.hand.splice(i, 1); s.pile.push(a.card);
        const nx = s.players[after(s)];
        log(s, `${p.name} played ${c.name}`, 'big', {title:c.name, sub:c.act === 'full' ? `${nx.name} draws 2` : c.act === 'skip' ? `${nx.name} misses a turn` : 'A new card on screen'});
        if (c.act === 'full'){ take(s, nx, 2); tell(s, [nx.id], `${p.name} played Houseful. You drew 2`); }
        if (c.act === 'skip') tell(s, [nx.id], `${p.name} played Interval. You miss a turn`);
        if (c.act === 'reel'){ const t = fresh(s); if (t != null){ s.pile.push(s.top); s.top = t; } }
        return advance(s, c.act === 'skip' ? 2 : 1);
      }
      const film = cleanFilm(a.film), key = filmKey(film);
      if (!key) return 'Name a film that has both cards';
      if ((s.usedK || []).includes(key)) return `“${film}” was already used this round. Name another film`;
      p.hand.splice(i, 1);
      s.step = 'vote'; s.claim = {by:pid, card:a.card, film, votes:{}, until:s.local ? null : Date.now() + VOTE_MS};
      log(s, `${p.name} says “${film}” has ${card(s, s.top).name} and ${c.name}`);
      return;
    }
    return 'That move was not understood';
  }
  const needs = s => s.phase !== 'play' ? [] : s.step !== 'vote' ? [s.players[s.turn].id] : s.local ? [s.claim.by] : voters(s).filter(id => !(id in s.claim.votes));
  // Out of time (or voted out): let the film through, or draw a card.
  const timeout = s => s.step === 'vote' ? {t:'vote', yes:true} : {t:'draw'};
  // Someone put their phone down: after 30 seconds the votes that are in decide.
  function tick(s){
    if (s.step !== 'vote' || !s.claim?.until || Date.now() < s.claim.until) return false;
    const v = Object.values(s.claim.votes), yes = v.filter(Boolean).length;
    settle(s, yes >= v.length - yes); return true;
  }
  // A film to judge: bring the vote into view, for anyone scrolled down to their hand.
  const onEvents = (fresh, s) => { if (s.step === 'vote' && needs(s).includes(me)) document.querySelector('.mt-claim')?.scrollIntoView({block:'nearest'}); };
  const carry = s => ({first:s.first, ...(s.local ? {local:true} : {})});

  /* ----- client ----- */
  function face(s, id, o = {}){
    const c = card(s, id), r = c.hex ? {name:c.reelName, hex:c.hex} : REELS[c.reel];
    return `<div class="mt-card ${c.act ? 'sp' : c.img ? 'ph' : ''} ${o.cls || ''}" ${o.cid ? `data-cid="${id}"` : ''} style="--c:${c.act ? '#17131f' : c.own ? '#8a2f6b' : r.hex}">
      <span class="mt-reel">${c.act ? 'Special' : c.own ? 'Our own' : r.name}</span>${c.img ? `<img class="mt-photo" src="${c.img}" alt="" draggable="false" referrerpolicy="no-referrer" onerror="this.outerHTML='<span class=mt-ini>${c.ini}</span>'">` : c.ini ? `<span class="mt-ini" aria-hidden="true">${c.ini}</span>` : `<span class="mt-ic" aria-hidden="true">${c.icon}</span>`}<b>${esc(c.name)}</b>${c.act ? `<small>${c.desc}</small>` : ''}</div>`;
  }
  const backHTML = () => '<div class="mt-card mt-back"><i>🎬</i></div>';
  const at = n => { const i = TEL.findIndex(c => c.name === n); return i < 0 ? DECK.findIndex(c => c.name === n) : TEL0 + i; };
  const art = () => `<div class="mt-art">${['Mahesh Babu', 'Samantha', 'Brahmanandam', 'Houseful', 'S. S. Rajamouli'].map((n, i) => `<div style="--i:${i - 2}">${face(null, at(n))}</div>`).join('')}</div>`;
  const rules = () => sheet(`<div class="eyebrow">How to play</div><h2>Matinee rules</h2><ul class="rules">
      <li><b>Goal</b><span>Be first to play every card in your hand.</span></li>
      <li><b>Your turn</b><span>Pick a card and name one film that has both your card and the card on screen. Any language, any year.</span></li>
      <li><b>The vote</b><span>Everyone else says yes or no. More than half must say no to turn a film down, so a tie goes to you. Votes close after 30 seconds.</span></li>
      <li><b>Turned down</b><span>Your card comes back, you draw one more and your turn ends.</span></li>
      <li><b>One film, one use</b><span>A film that counted can’t be named again until the next round.</span></li>
      <li><b>Stuck?</b><span>Draw a card. That ends your turn.</span></li>
      <li><b>Easy</b><span>${EASY.length} Telugu cinema cards: only heroes and heroines who share famous films. The first player always starts with a match.</span></li>
      <li><b>Medium</b><span>${MEDIUM.length} Telugu cinema cards: heroes, heroines, directors and a few music directors from famous recent films. The first player starts with a match here too.</span></li>
      <li><b>Advanced</b><span>${MT_TELUGU.length} Telugu cinema cards: adds comedians, character actors, singers and more, all well known since 2000. In all three, name a film the two people worked on.</span></li>
      <li><b>Film moments</b><span>Any language: places, people, things, songs and twists. The host picks.</span></li>
      <li><b>Special cards</b><span>Houseful: the next player draws 2. Interval: the next player misses a turn. Reel Change: a new card goes on screen. They need no film, but you can’t finish on one. The host can leave them out.</span></li>
      <li><b>Scoring</b><span>The winner gets a point for every card left in the other hands.</span></li>
      <li><b>New places</b><span>Places are shuffled as players join and again for each new round, and a different player starts.</span></li>
      <li><b>Your own cards</b><span>The host can add up to ${OWN_MAX} of the group’s own cards before the game, such as favourite actors, directors or places.</span></li>
    </ul><details class="mt-credits"><summary>Photo credits</summary><p>From Wikimedia Commons, cropped to fit the cards.</p><ul>${TEL.filter(c => c.img).map(c => `<li><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(c.file)}" target="_blank" rel="noopener">${esc(c.name)}</a>: ${esc(c.by)}, ${esc(c.lic)}</li>`).join('')}</ul></details><div class="acts"><button class="btn gold" data-do="closemodal">Got it</button></div>`);
  const VERSIONS = {3:['Easy', 'Only heroes and heroines who share famous Telugu films.'], 2:['Medium', 'Heroes, heroines, directors and a few music directors from famous recent Telugu films.'], 1:['Advanced', 'All of Telugu cinema since 2000, with comedians, character actors and singers too.'], 0:['Film moments', 'Places, people, things, songs and twists. Any language.']};
  const ver = c => VERSIONS[c.deck] ? +c.deck : 1;
  const options = (c, id) => `<div class="field"><label>Version</label><div class="row">${[3, 2, 1, 0].map(v => `<button class="btn small ${v === ver(c) ? 'gold' : ''}" data-do="mtset" data-k="deck" data-v="${v}" aria-pressed="${v === ver(c)}">${VERSIONS[v][0]}</button>`).join('')}</div><span class="muted">${VERSIONS[ver(c)][1]}</span>
      <div class="row"><button class="btn small" data-do="mtset" data-k="sp" data-v="${c.sp ? 0 : 1}" aria-pressed="${!!c.sp}">Special cards: ${c.sp ? 'on' : 'off'}</button></div></div>
    <div class="field"><label for="${id}-hand">Cards each</label><div class="row">${capInput(id + '-hand', 'hand', c.hand ?? cfg.hand, [4, 5, 6, 7], 3, 8)}<span class="muted">3 to 8</span></div></div>
    <div class="field"><label for="${id}-cards">Your own cards (optional)</label><textarea id="${id}-cards" data-mtcards rows="2" maxlength="2000" placeholder="Favourite actors, directors, places… separate with commas">${esc((c.custom || []).join(', '))}</textarea>
    <span class="muted">${(c.custom || []).length} of ${OWN_MAX} added · ${deckOf(c).length} cards in all</span></div>`;
  function home(){
    const saved = store.get('matinee-local');
    while (form.locals.length < 2) form.locals.push('');
    const locals = form.locals.map((n, i) => `<div class="row"><input class="grow" id="mp${i}" data-local="${i}" value="${esc(n)}" placeholder="Player ${i + 1}" maxlength="18" aria-label="Player ${i + 1} name">${form.locals.length > 2 ? `<button class="tool" data-do="lrem" data-i="${i}">Remove</button>` : ''}</div>`).join('');
    return `<div class="home">
      <button class="btn small backlink" data-do="hub">← All games</button>
      <section class="hero">
        <div>
          <div class="eyebrow">Name that film</div>
          <h1>Mati<em>nee</em></h1>
          <p>A hero on screen, a music director in your hand. Which film has both? Name one, convince the table and empty your hand first.</p>
          <div class="facts"><span class="fact"><b>2–8</b> players</span><span class="fact"><b>${deckOf(cfg).length}</b> cards</span><span class="fact"><b>Easy</b>, <b>Medium</b> or <b>Advanced</b></span><span class="fact">Add your own cards</span></div>
        </div>
        <div class="fan" aria-hidden="true">${art()}</div>
      </section>
      <section class="panels">
        <div class="panel">
          <div class="eyebrow">Online</div><h2>Play with friends</h2>
          <div class="field"><label for="nm">Your name</label><input id="nm" data-f="name" value="${esc(form.name)}" maxlength="18" placeholder="e.g. Priya" autocomplete="nickname"></div>
          ${net.ready ? `<button class="btn gold" data-do="host">Host a new table</button>
          <div class="field"><label for="cd">Or join with a code</label><div class="row"><input id="cd" class="grow code-in" data-f="code" value="${esc(form.code)}" maxlength="5" placeholder="ABCDE" autocomplete="off"><button class="btn" data-do="join">Join</button></div></div>`
          : '<p class="note">Can’t reach the game server right now, so online play is off. Pass &amp; play still works.</p>'}
        </div>
        <div class="panel">
          <div class="eyebrow">One device</div><h2>Pass &amp; play</h2>
          <p>Hands stay hidden behind a pass screen. The table decides on each film out loud.</p>
          <div class="names">${locals}</div>
          ${options(cfg, 'mth')}
          <div class="row">${form.locals.length < 8 ? '<button class="btn small" data-do="ladd8">Add player</button>' : ''}<button class="btn gold" data-do="mtlocal" style="margin-left:auto">Start game</button></div>
          ${saved?.phase === 'play' ? `<button class="btn small" data-do="mtresume">Resume saved game (${saved.players.map(p => esc(p.name)).join(', ')})</button>` : ''}
        </div>
        <div class="panel">
          <div class="eyebrow">New here?</div><h2>How it works</h2>
          <p>Match your card to the one on screen by naming a film that has both. The table votes. Can’t think of one? Draw.</p>
          <button class="btn" data-do="rules">Read the rules</button>
        </div>
      </section>
    </div>`;
  }

  function stage(s, meP){
    const c = s.claim;
    if (s.step !== 'vote') return '';
    const by = P(s, c.by), v = c.votes, canVote = !s.local && meP && c.by !== me && !(me in v);
    const chips = s.local ? '' : `<div class="mt-votes">${voters(s).map(id => `<span class="${id in v ? v[id] ? 'yes' : 'no' : ''}">${esc(P(s, id).name)} ${id in v ? v[id] ? '✓' : '✗' : '…'}</span>`).join('')}</div>`;
    return `<section class="mt-claim" aria-live="polite"><span class="muted">${esc(by.name)} says</span><h2>“${esc(c.film)}”</h2>
      <p>has <b>${esc(card(s, s.top).name)}</b> and <b>${esc(card(s, c.card).name)}</b></p>${chips}
      ${s.local ? '<p class="muted">Ask the table: does it count?</p>' : ''}
      ${canVote || s.local ? `<div class="acts"><button class="btn danger" data-do="${s.local ? 'mttable' : 'mtvote'}" data-yes="">No, cut!</button><button class="btn gold" data-do="${s.local ? 'mttable' : 'mtvote'}" data-yes="1">Yes, it counts</button></div>`
        : `<p class="muted">${c.by === me ? 'The table is deciding on your film.' : 'Waiting for the other votes.'}</p>`}</section>`;
  }
  function view(s){
    const meP = P(s, me), cur = s.players[s.turn], myTurn = s.phase === 'play' && s.step === 'play' && cur.id === me;
    const i = s.players.findIndex(p => p.id === me), others = i < 0 ? s.players : [...s.players.slice(i + 1), ...s.players.slice(0, i)];
    const on = mode === 'local' ? null : live().add(me);
    return `<div class="game mt-room"><div class="main">
      <header class="top">
        <div class="brand">Mati<em>nee</em></div>
        <div class="turn">${avatar(s, cur, 'sm')}<span><b>${cur.id === me ? 'Your' : esc(cur.name) + '’s'}</b> turn</span></div>
        <span class="sync">Round ${s.round} · ${VERSIONS[ver(s.cfg)][0]}</span>
        <div class="tools">${s.code ? `<span class="codechip">${esc(s.code)}</span>` : ''}<button class="tool" data-do="rules">Rules</button><button class="tool" data-do="mute">${muted ? 'Sound off' : 'Sound on'}</button><button class="tool" data-do="leave">Leave</button></div>
      </header>
      <section class="mt-seats">${others.map(p => `<div class="mt-seat ${p === cur && s.phase === 'play' ? 'up' : ''}" data-pid="${esc(p.id)}">${avatar(s, p)}<div><b>${esc(p.name)}</b><small><span class="dot ${!on || on.has(p.id) ? 'on' : ''}"></span>${p.hand.length} card${p.hand.length === 1 ? '' : 's'} · ${s.totals[p.id] || 0} pts</small></div></div>`).join('')}</section>
      <section class="mt-table">
        <div class="mt-spot" id="deck"><div class="mt-card mt-back"><i>🎬</i></div><span>${s.deck.length} left</span></div>
        <div class="mt-spot">${s.top == null ? '' : face(s, s.top, {cid:true, cls:'big'})}<span>On screen</span></div>
        ${s.claim ? `<div class="mt-plus" aria-hidden="true">+</div><div class="mt-spot">${face(s, s.claim.card, {cid:true, cls:'big'})}<span>${esc(P(s, s.claim.by).name)}’s card</span></div>` : ''}
      </section>
      ${stage(s, meP)}
      ${meP ? mine(s, meP, myTurn) : '<p class="spect">You’re watching this game.</p>'}
      ${s.used.length ? `<details class="mt-used" ${ui.mtused ? 'open' : ''}><summary data-do="mtused">Films used this round (${s.used.length})</summary><p>${s.used.map(esc).join(' · ')}</p></details>` : ''}
    </div></div>${modal(s)}${curtain(s)}`;
  }
  function mine(s, meP, myTurn){
    const sel = myTurn && meP.hand.includes(ui.mtsel) ? ui.mtsel : null, c = sel == null ? null : card(s, sel);
    const say = !myTurn ? (s.step === 'vote' ? 'The table is voting.' : `${esc(s.players[s.turn].name)} is thinking of a film.`)
      : c ? '' : 'Pick a card that shares a film with the one on screen, or draw to end your turn.';
    return `<section class="mine ${myTurn ? 'is-turn' : ''}" data-pid="${esc(me)}">
      <div class="mine-head">${avatar(s, meP)}<b>${esc(meP.name)}</b><span class="muted">${mode === 'local' ? '' : '(you) · '}${meP.hand.length} card${meP.hand.length === 1 ? '' : 's'} · ${s.totals[me] || 0} pts</span></div>
      <div class="mt-hand">${meP.hand.map(id => `<button class="mt-slot ${id === sel ? 'sel' : ''}" data-do="mtsel" data-id="${id}" ${myTurn ? '' : 'disabled'} aria-pressed="${id === sel}">${face(s, id, {cid:true})}</button>`).join('')}</div>
      ${c && !c.act ? `<div class="mt-say"><label for="mt-film">A film with <b>${esc(card(s, s.top).name)}</b> and <b>${esc(c.name)}</b></label><div class="row"><input id="mt-film" maxlength="60" autocomplete="off" placeholder="Film name" enterkeyhint="send"><button class="btn gold" data-do="mtplay">Play</button></div></div>` : ''}
      <div class="ractions"><span class="hint">${c?.act ? c.desc : say}</span>${c?.act ? `<button class="btn gold" data-do="mtplay">Play ${c.name}</button>` : ''}
        ${myTurn ? '<button class="btn" data-do="mtdraw">Draw a card</button>' : ''}</div>
    </section>`;
  }
  function modal(s){
    if (ui.modal === 'rules') return rules();
    if (s.phase !== 'over') return '';
    const w = P(s, s.winner), rows = [...s.players].sort((a, b) => (s.totals[b.id] || 0) - (s.totals[a.id] || 0));
    return sheet(`<div class="eyebrow">Round ${s.round}</div><h2>${esc(w.name)} wins the round!</h2><p class="lede">The last film was “${esc(s.last.film)}”.</p>
      <div class="rres">${rows.map(p => `<div class="rr ${p === w ? 'win' : ''}"><b>${esc(p.name)}</b><span class="num">${p === w ? '+' + s.gain : `${p.hand.length} left`}</span><span class="num muted">${s.totals[p.id] || 0} pts</span></div>`).join('')}</div>
      <div class="acts"><button class="btn" data-do="leave">Back to menu</button>${mode === 'guest' ? '<span class="muted">The host starts the next round.</span>' : '<button class="btn gold" data-do="again">Next round</button>'}</div>`);
  }
  function curtain(s){
    if (mode !== 'local' || s.phase !== 'play' || ui.revealed === me) return '';
    const p = P(s, me);
    return `<div class="curtain"><div><div class="eyebrow">Pass the device</div><h2>${avatar(s, p)} ${esc(p.name)}</h2><p class="muted">Your turn</p><br><button class="btn gold" data-do="reveal">I’m ${esc(p.name)}. Show my cards</button></div></div>`;
  }

  const playSel = () => {
    const s = viewState(), id = ui.mtsel; if (!P(s, me)?.hand.includes(id)) return;
    send({t:'play', card:id, film:document.getElementById('mt-film')?.value || ''});
  };
  Object.assign(H, {
    mtsel:d => { ui.mtsel = ui.mtsel === +d.id ? null : +d.id; render(); if (ui.mtsel != null) document.getElementById('mt-film')?.focus({preventScroll:true}); },
    mtplay:playSel,
    mtdraw:() => send({t:'draw'}),
    mtset:d => {
      const k = d.k === 'sp' ? 'sp' : 'deck'; cfg[k] = k === 'sp' ? +d.v ? 1 : 0 : ver({deck:+d.v}); store.set(`cap-matinee-${k}`, cfg[k]);
      if (mode === 'host' && G?.phase === 'lobby'){ G.cfg = {...G.cfg, [k]:cfg[k]}; G.v++; persist(); }
      render();
    },
    mtmix:() => { if (mode !== 'host' || G?.phase !== 'lobby') return; const was = G.players.map(p => p.id).join(); do shuffle(G.players); while (G.players.length > 1 && G.players.map(p => p.id).join() === was); G.v++; persist(); render(); },
    mtvote:d => send({t:'vote', yes:!!d.yes}),
    mttable:d => send({t:'table', yes:!!d.yes}),
    mtused:() => { ui.mtused = !ui.mtused; },   // the browser opens it; this only remembers it for the next redraw
    mtlocal:() => {
      const names = form.locals.map(n => n.trim()).filter(Boolean);
      if (names.length < 2) return toast('Add at least two player names');
      mode = 'local'; ui = freshUI(); seenLog = -1;
      G = {...newGame(names.map((name, i) => ({id:'p' + i, name})), {game:'matinee', local:true}), v:1};
      store.set('matinee-local', G); screen = 'game'; render();
    },
    mtresume:() => { G = store.get('matinee-local'); if (!G) return; mode = 'local'; ui = freshUI(); seenLog = -1; screen = 'game'; render(); },
  });
  if (typeof app !== 'undefined'){
    app.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'mt-film' && !e.isComposing){ e.preventDefault(); playSel(); } });
    app.addEventListener('change', e => {
      if (e.target.dataset.mtcards == null) return;
      cfg.custom = cleanCards(e.target.value); store.set('mt-custom', cfg.custom); typed.delete(e.target.id);
      if (mode === 'host' && G?.phase === 'lobby'){ G.cfg = {...G.cfg, custom:cfg.custom}; G.v++; persist(); }
      render();
    });
  }
  const late = {unit:'points', why:'a fresh start', score:() => 0};
  return {name:'Matinee', min:2, max:8, cfg, late, carry, timeout, tick, onEvents, newGame, apply, needs, home, view, rules, art, backHTML, dealFrom:'#deck .mt-card', DECK, TEL, EASY, MEDIUM, linked, mix:true, card, cleanCards,
    lobby:(s, host) => host ? `<div class="row"><span class="muted grow">Places shuffle when someone joins</span><button class="btn small" data-do="mtmix" ${s.players.length < 2 ? 'disabled' : ''}>Shuffle places</button></div>${options(s.cfg || cfg, 'mtl')}` : `<p class="muted">${VERSIONS[ver(s.cfg || cfg)][0]} version · ${s.cfg?.hand ?? cfg.hand} cards each${s.cfg?.custom?.length ? ` · plus ${s.cfg.custom.length} of the host’s own cards` : ''}</p>`};
})();
ENG.matinee = MT;
