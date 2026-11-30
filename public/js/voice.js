/* =====================================================================
   VOICE CHAT — talk to the others at an online table.
   Tap 🎤 (above the chat button) to join: the mic turns on and this phone opens a direct audio link (WebRTC)
   to everyone else in voice. Only the short handshakes go through the server (room.signal in net.js); the
   audio itself goes phone to phone. Who's in voice rides in presence (vc: this voice session's id, vm:1 while
   muted). Who's talking is measured on each phone from the sound it plays, so nothing extra is sent for it.

   Links belong to players, not to connections to the game server: when that connection blips (weak signal,
   a phone waking up) the audio carries on untouched. A link is rebuilt only when that player starts voice
   afresh (a reload gives a new session id), and when a phone changes network (Wi-Fi to mobile data) the
   link reconnects in place (an ICE restart) instead of going quiet.
   Two phones behind strict networks (common on mobile data) can't reach each other directly: with a TURN relay set
   on the server (see /api/ice in server.js) their audio goes through it. A link that won't come up is re-dialled,
   and a phone that blocks autoplay asks for one tap.
   ===================================================================== */
const Voice = (() => {
  const STUN = [{urls:['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478']}];
  let ICE = STUN, relay = false;   // the server's list (/api/ice): with a TURN relay, phones that can't reach each other directly still connect
  const getIce = () => fetch('/api/ice', {signal:AbortSignal.timeout?.(4000)}).then(r => r.json()).then(j => j.iceServers?.length ? j.iceServers : STUN).catch(() => STUN);
  const TRIES = 4;   // re-dials for a link that won't come up, before it's marked as unreachable
  // Phones may refuse to play sound until the screen is tapped: the next tap anywhere starts every waiting voice.
  const blocked = new Set();
  const play = a => a.play().then(() => blocked.delete(a)).catch(() => { if (!blocked.size) toast('Tap here to hear voice chat', 'tap', unblock); blocked.add(a); });
  const unblock = () => { ac?.resume?.().catch(() => {}); [...blocked].forEach(play); };
  addEventListener('pointerdown', () => { if (blocked.size) unblock(); }, true);
  const TALK = .035;      // sound level that counts as talking
  const GONE = 60000;     // a player missing from the table this long (and not connected) is let go
  // Light on the network, so voice never slows the game: nothing is sent while you're silent (Opus DTX),
  // each voice stream is capped at 24 kbps (clear speech), and voice packets ask the network to go first.
  const lean = d => ({type:d.type, sdp:d.sdp.replace(/(a=fmtp:\d+ [^\r\n]*useinbandfec=1)(?![^\r\n]*usedtx)/g, '$1;usedtx=1')});
  const cap = pc => pc.getSenders().forEach(sd => { try { const p = sd.getParameters(); if (!p.encodings?.length) return; Object.assign(p.encodings[0], {maxBitrate:24000, priority:'high', networkPriority:'high'}); sd.setParameters(p).catch(() => {}); } catch {} });
  let on = false, muted = false, stream = null, room = null, vs = '', ac = null, unsig = null, meter = 0, warned = {}, myLevel = null;
  const links = new Map();   // player id -> {pc, audio, level, q, vs (their voice session), sock (their current server connection), name, vm, ever, gone, rt}
  const heard = {};          // player id -> when they were last heard talking (keeps the glow from flickering)

  const box = Object.assign(document.createElement('div'), {className:'vc'});
  box.innerHTML = '<div class="vc-who"></div><div class="vc-btns"></div>';
  chatEl.prepend(box);
  const [who, btns] = box.children;

  const peers = () => room?.peers() || net.room?.peers() || [];
  // Everyone else in voice right now, by player id (the latest entry wins if a player briefly shows twice).
  const inVoice = () => { const m = new Map(); for (const p of peers()){ const pr = p.presence || {}; if (!p.isMe && pr.vc && pr.pid && pr.pid !== me) m.set(pr.pid, {sock:p.peer, vs:String(pr.vc), name:String(pr.name || 'Player'), vm:!!pr.vm}); } return m; };
  const leader = pid => me < pid;   // the one with the smaller player id makes the calls, so two calls never cross
  const send = (l, data) => room?.signal(l.sock, {...data, vs, to:l.vs});
  // How loud a stream is right now, 0 to 1.
  function levelOf(src){
    const an = ac.createAnalyser(); an.fftSize = 512; ac.createMediaStreamSource(src).connect(an);
    const buf = new Uint8Array(an.fftSize);
    return () => { an.getByteTimeDomainData(buf); let s = 0; for (const v of buf) s += (v - 128) ** 2; return Math.sqrt(s / buf.length) / 128; };
  }

  async function start(){
    if (!navigator.mediaDevices?.getUserMedia || !window.RTCPeerConnection) return toast('Voice chat doesn’t work in this browser');
    if (!net.room || on) return;
    ac = new (window.AudioContext || window.webkitAudioContext)(); ac.resume?.().catch(() => {});   // made inside the tap, so phones allow it
    const iceP = getIce();
    try { stream = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true, noiseSuppression:true, autoGainControl:true}}); }
    catch { ac.close().catch(() => {}); ac = null; return toast('Allow the microphone to use voice chat'); }
    ICE = await iceP; relay = ICE.some(s => [].concat(s.urls).some(u => /^turns?:/.test(u)));
    on = true; muted = false; room = net.room; warned = {};
    vs = Math.random().toString(36).slice(2, 10);
    try { myLevel = levelOf(stream); } catch { myLevel = null; }
    unsig = room.onSignal(got);
    room.presence({vc:vs, vm:null}).catch(() => {});
    meter = setInterval(() => { prune(); draw(); }, 150);
    sync();
  }
  function stop(){
    if (!on) return;
    on = false;
    [...links.keys()].forEach(drop);
    stream?.getTracks().forEach(t => t.stop()); stream = null;
    unsig?.(); clearInterval(meter); ac?.close().catch(() => {}); ac = null;
    if (room === net.room) room?.presence({vc:null, vm:null}).catch(() => {});
    room = null; draw();
  }
  function mute(){
    muted = !muted; stream.getAudioTracks().forEach(t => { t.enabled = !muted; });
    room.presence({vm:muted ? 1 : null}).catch(() => {}); draw();
  }
  function drop(pid){
    const l = links.get(pid); if (!l) return;
    links.delete(pid); clearTimeout(l.rt); l.pc.close(); l.audio.remove(); blocked.delete(l.audio);
  }
  // A link that isn't through yet (or lost its path): the leader dials again with a fresh route search (ICE restart),
  // and the other side asks it to. After a few tries it's marked unreachable (a red ring), and keeps quietly retrying.
  function retry(pid, l){
    if (links.get(pid) !== l || !on || l.pc.connectionState === 'connected') return;
    if (++l.tries === TRIES + 1){
      l.dead = true; draw();
      if (!warned[pid]){ warned[pid] = 1; toast(`Can’t reach ${l.name} for voice${relay ? '. Their connection may be too weak' : '. Their network blocks direct calls'}`); }
    }
    if (leader(pid)) offer(l, true); else send(l, {want:1});
    watch(pid, l, Math.min(30000, 6000 + 3000 * l.tries));
  }
  const watch = (pid, l, ms) => { clearTimeout(l.rt); l.rt = setTimeout(() => retry(pid, l), ms); };
  // The leader sends an offer: the first one, or an ICE restart to reconnect a link that lost its path.
  function offer(l, restart){
    l.q = l.q.then(async () => { await l.pc.setLocalDescription(lean(await l.pc.createOffer(restart ? {iceRestart:true} : {}))); send(l, {sdp:l.pc.localDescription.toJSON()}); }).catch(() => {});
  }
  function link(pid, s){
    const pc = new RTCPeerConnection({iceServers:ICE});
    const l = {pc, audio:Object.assign(document.createElement('audio'), {autoplay:true, hidden:true}), level:null, q:Promise.resolve(), vs:s.vs, sock:s.sock, name:s.name, vm:s.vm, ever:false, gone:0, rt:0, tries:0, dead:false};
    l.audio.setAttribute('playsinline', ''); document.body.append(l.audio);
    links.set(pid, l);
    stream.getTracks().forEach(t => pc.addTrack(t, stream));
    pc.onicecandidate = e => e.candidate && send(l, {ice:e.candidate.toJSON()});
    pc.ontrack = e => { l.audio.srcObject = e.streams[0]; play(l.audio); try { l.level = levelOf(e.streams[0]); } catch {} };
    pc.onconnectionstatechange = () => {
      const st = pc.connectionState;
      if (st === 'connected'){ clearTimeout(l.rt); Object.assign(l, {ever:true, tries:0, dead:false}); cap(pc); if (l.audio.paused && l.audio.srcObject) play(l.audio); }
      if (st === 'disconnected') watch(pid, l, 2500);   // lost the path (e.g. Wi-Fi to mobile data): a moment, then reconnect in place
      if (st === 'failed') retry(pid, l);
      draw();
    };
    if (leader(pid)) offer(l);
    watch(pid, l, 10000);   // not through in 10 seconds (say a handshake got lost): dial again
    return l;
  }
  // A handshake from another player: handled one at a time per link, so a candidate never arrives before its offer.
  function got(from, d){
    if (!on || (d.to && d.to !== vs)) return;   // meant for an earlier voice session of ours
    const pr = peers().find(p => p.peer === from)?.presence;
    if (!pr?.vc || !pr.pid || pr.pid === me) return;
    const theirs = String(d.vs || pr.vc);
    let l = links.get(pr.pid);
    if (l && l.vs !== theirs){ drop(pr.pid); l = null; }   // they started voice afresh (a reload): a new link
    l ||= link(pr.pid, {sock:from, vs:theirs, name:String(pr.name || 'Player'), vm:!!pr.vm});
    l.sock = from;
    if (d.want){ if (leader(pr.pid)) offer(l, true); return; }   // their side isn't through: dial again
    l.q = l.q.then(async () => {
      if (d.sdp){
        await l.pc.setRemoteDescription(d.sdp);
        if (d.sdp.type === 'offer'){ await l.pc.setLocalDescription(lean(await l.pc.createAnswer())); send(l, {sdp:l.pc.localDescription.toJSON()}); }
      } else if (d.ice) await l.pc.addIceCandidate(d.ice);
    }).catch(() => {});
  }
  // Called whenever the table's players change.
  function sync(){
    if (on && net.room !== room) return stop();   // left the table
    if (on){
      const now = Date.now(), seen = inVoice(), atTable = new Set(peers().map(p => p.presence?.pid));
      for (const [pid, l] of [...links]){
        const s = seen.get(pid);
        if (s && s.vs !== l.vs){ drop(pid); continue; }   // a new voice session: link afresh below
        if (s){
          const moved = s.sock !== l.sock;
          Object.assign(l, {sock:s.sock, name:s.name, vm:s.vm, gone:0});
          // Back on a new server connection while the audio path is down: the leader reconnects now.
          if (moved && l.ever && l.pc.connectionState !== 'connected' && leader(pid)) offer(l, true);
        }
        else if (atTable.has(pid)) drop(pid);   // still at the table but left voice
        else l.gone ||= now;                    // missing from the list (a connection blip, ours or theirs): the audio carries on
      }
      for (const [pid, s] of seen) if (!links.has(pid)) link(pid, s);
    }
    draw();
  }
  // Let go of players who have been missing a long time, or whose audio link is gone too.
  function prune(){
    const now = Date.now();
    for (const [pid, l] of [...links]) if (l.gone && (now - l.gone > GONE || ['failed', 'closed'].includes(l.pc.connectionState))) drop(pid);
  }

  const MIC = '<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 10.5a6.5 6.5 0 0 0 13 0M12 17v3.5"/>';
  const svg = (body, fill) => `<svg viewBox="0 0 24 24" ${fill ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${body}</svg>`;
  const ICON = {mic:svg(MIC), off:svg(MIC + '<path d="M4 4l16 16"/>'),
    end:svg('<path d="M12 9.5c-3 0-5.8.6-8.2 1.9-.6.3-.9.9-.9 1.6v2.1c0 .8.8 1.4 1.6 1.2l3-.8c.6-.2 1-.7 1-1.3v-1.5c1.1-.3 2.3-.4 3.5-.4s2.4.1 3.5.4v1.5c0 .6.4 1.1 1 1.3l3 .8c.8.2 1.6-.4 1.6-1.2V13c0-.7-.3-1.3-.9-1.6-2.4-1.3-5.2-1.9-8.2-1.9z"/>', true)};
  const SHOW = 5;   // avatars shown in the dock; the rest fold into "+n"

  let lastWho = '', lastBtns = '';
  function draw(){
    const now = Date.now(), seen = inVoice();
    if (on) for (const [pid, l] of links) if (!seen.has(pid)) seen.set(pid, {name:l.name, vm:l.vm});   // still talking through a blip
    const others = [...seen].map(([pid, s]) => ({pid, ...s}));
    const talking = (pid, lvl) => { if (lvl > TALK) heard[pid] = now; return now - (heard[pid] || 0) < 350; };
    const chips = !on ? [] : [{pid:me, name:'You', m:muted, ok:true, talk:!muted && talking(me, myLevel?.() || 0)},
      ...others.map(o => { const l = links.get(o.pid); return {pid:o.pid, name:o.name, m:o.vm, ok:l?.pc.connectionState === 'connected', dead:!!l?.dead, talk:!o.vm && talking(o.pid, l?.level?.() || 0)}; })];
    const extra = chips.slice(SHOW);
    const w = chips.slice(0, SHOW).map(c => `<span class="vc-chip ${c.talk ? 'talk' : ''} ${c.ok ? '' : c.dead ? 'dead' : 'wait'}" style="--pc:${G?.players ? seatColor(G, c.pid) : '#5a7'}" title="${esc(c.name)}${c.m ? ' (muted)' : c.ok ? '' : c.dead ? ' (can’t connect)' : ' (connecting…)'}">
        <span class="vc-av">${esc((c.pid === me ? form.name.trim() || 'You' : c.name).slice(0, 1).toUpperCase())}</span>${c.m ? `<i class="vc-m">${ICON.off}</i>` : ''}</span>`).join('')
      + (extra.length ? `<span class="vc-chip vc-more ${extra.some(c => c.talk) ? 'talk' : ''}" title="${esc(extra.map(c => c.name).join(', '))}"><span class="vc-av">+${extra.length}</span></span>` : '')
      // Phones show this one chip instead of the list (it would cover the game): who's talking now, or how many are in voice.
      + (() => { const t = chips.find(c => c.talk && c.pid !== me) || chips.find(c => c.talk);
          return chips.length ? `<span class="vc-chip vc-sum ${t ? 'talk' : ''}" style="--pc:${t && G?.players ? seatColor(G, t.pid) : 'rgba(255,255,255,.16)'}" title="${esc(chips.map(c => c.name).join(', '))}"><span class="vc-av">${t ? esc((t.pid === me ? form.name.trim() || 'You' : t.name).slice(0, 1).toUpperCase()) : chips.length}</span></span>` : ''; })();
    const b = on ? `<button class="vc-btn ${muted ? 'off' : 'live'}" data-v="mute" aria-pressed="${muted}" aria-label="${muted ? 'Unmute' : 'Mute'} your mic" title="${muted ? 'Unmute' : 'Mute'}">${muted ? ICON.off : ICON.mic}</button><button class="vc-btn end" data-v="end" aria-label="Leave voice chat" title="Leave voice">${ICON.end}</button>`
      : `<button class="vc-btn ${others.length ? 'invite' : ''}" data-v="join" aria-label="Join voice chat${others.length ? ` (${others.length} in voice)` : ''}" title="Voice chat">${ICON.mic}${others.length ? `<b class="vc-n">${others.length}</b>` : ''}</button>`;
    box.classList.toggle('in', on);
    box.classList.toggle('busy', others.length > 0);   // phones show the mic only when someone's in voice (otherwise it's in the chat panel)
    if (w === lastWho && b === lastBtns) return;
    if (w !== lastWho) who.innerHTML = lastWho = w;
    if (b !== lastBtns) btns.innerHTML = lastBtns = b;
    placeChat();   // the dock changed size: keep it on screen where the player put the chat button
  }
  box.addEventListener('click', e => {
    const v = e.target.closest('[data-v]')?.dataset.v;
    if (v === 'join') start(); else if (v === 'mute') mute(); else if (v === 'end') stop();
  });
  return {sync, stop, start, on:() => on};
})();
