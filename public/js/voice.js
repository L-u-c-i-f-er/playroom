/* =====================================================================
   VOICE CHAT — talk to the others at an online table.
   Tap 🎤 (above the chat button) to join: the mic turns on and this phone opens a direct audio link (WebRTC)
   to everyone else in voice. Only the short handshakes go through the server (room.signal in net.js); the
   audio itself goes phone to phone. Who's in voice rides in presence (vc:1, and vm:1 while muted). Who's
   talking is measured on each phone from the sound it plays, so nothing extra is sent for it.
   ponytail: no relay (TURN) server, so a phone on a strict carrier network may not connect; add one if friends can't hear each other.
   ===================================================================== */
const Voice = (() => {
  const ICE = [{urls:['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302']}];
  const TALK = .035;   // sound level that counts as talking
  let on = false, muted = false, stream = null, room = null, myId = null, ac = null, unsig = null, meter = 0, warned = {}, myLevel = null;
  const links = new Map();   // the other player's connection id -> {pc, audio, level, q}
  const heard = {};          // pid -> when they were last heard talking (keeps the glow from flickering)

  const box = Object.assign(document.createElement('div'), {className:'vc'});
  box.innerHTML = '<div class="vc-who"></div><div class="vc-btns"></div>';
  chatEl.prepend(box);
  const [who, btns] = box.children;

  const peers = () => room?.peers() || net.room?.peers() || [];
  const nameOf = id => peers().find(p => p.peer === id)?.presence?.name || 'a player';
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
    try { stream = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true, noiseSuppression:true, autoGainControl:true}}); }
    catch { ac.close().catch(() => {}); ac = null; return toast('Allow the microphone to use voice chat'); }
    on = true; muted = false; room = net.room; myId = room.me(); warned = {};
    try { myLevel = levelOf(stream); } catch { myLevel = null; }
    unsig = room.onSignal(got);
    room.presence({vc:1, vm:null}).catch(() => {});
    meter = setInterval(draw, 150);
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
  function drop(id){
    const l = links.get(id); if (!l) return;
    links.delete(id); l.pc.close(); l.audio.remove();
  }
  // One direct link to each other player in voice. The one with the smaller connection id makes the call, so two calls never cross.
  function link(id){
    const pc = new RTCPeerConnection({iceServers:ICE});
    const l = {pc, audio:Object.assign(document.createElement('audio'), {autoplay:true, hidden:true}), level:null, q:Promise.resolve()};
    l.audio.setAttribute('playsinline', ''); document.body.append(l.audio);
    links.set(id, l);
    stream.getTracks().forEach(t => pc.addTrack(t, stream));
    pc.onicecandidate = e => e.candidate && room.signal(id, {ice:e.candidate.toJSON()});
    pc.ontrack = e => { l.audio.srcObject = e.streams[0]; l.audio.play().catch(() => {}); try { l.level = levelOf(e.streams[0]); } catch {} };
    pc.onconnectionstatechange = () => {
      if (pc.connectionState === 'failed' && !warned[id]){ warned[id] = 1; toast(`Couldn’t connect voice with ${nameOf(id)}. Their network may block it`); }
      draw();
    };
    if (myId < id) l.q = l.q.then(async () => { await pc.setLocalDescription(await pc.createOffer()); room.signal(id, {sdp:pc.localDescription.toJSON()}); }).catch(() => {});
    return l;
  }
  // A handshake from another player: handled one at a time per link, so a candidate never arrives before its offer.
  function got(from, d){
    if (!on || !peers().some(p => p.peer === from && p.presence?.vc)) return;
    const l = links.get(from) || link(from);
    l.q = l.q.then(async () => {
      if (d.sdp){
        await l.pc.setRemoteDescription(d.sdp);
        if (d.sdp.type === 'offer'){ await l.pc.setLocalDescription(await l.pc.createAnswer()); room.signal(from, {sdp:l.pc.localDescription.toJSON()}); }
      } else if (d.ice) await l.pc.addIceCandidate(d.ice);
    }).catch(() => {});
  }
  // Called whenever the table's players change: link to whoever joined voice, drop whoever left.
  function sync(){
    if (on && net.room !== room) return stop();   // left the table
    if (on){
      if (room.me() !== myId){ [...links.keys()].forEach(drop); myId = room.me(); }   // reconnected: everyone links to us afresh
      const want = new Set(peers().filter(p => !p.isMe && p.presence?.vc).map(p => p.peer));
      for (const id of [...links.keys()]) if (!want.has(id)) drop(id);
      for (const id of want) if (!links.has(id)) link(id);
    }
    draw();
  }

  let lastWho = '', lastBtns = '';
  function draw(){
    const now = Date.now(), others = peers().filter(p => !p.isMe && p.presence?.vc && p.presence.pid);
    const talking = (pid, lvl) => { if (lvl > TALK) heard[pid] = now; return now - (heard[pid] || 0) < 350; };
    const chips = !on ? [] : [{pid:me, name:'You', m:muted, ok:true, talk:!muted && talking(me, myLevel?.() || 0)},
      ...others.map(p => { const l = links.get(p.peer); return {pid:p.presence.pid, name:String(p.presence.name || 'Player'), m:!!p.presence.vm, ok:l?.pc.connectionState === 'connected', talk:!p.presence.vm && talking(p.presence.pid, l?.level?.() || 0)}; })];
    const w = chips.map(c => `<span class="vc-chip ${c.talk ? 'talk' : ''} ${c.ok ? '' : 'wait'}" style="--pc:${G?.players ? seatColor(G, c.pid) : '#5a7'}" title="${esc(c.name)}${c.m ? ' (muted)' : c.ok ? '' : ' (connecting…)'}">${esc((c.pid === me ? form.name.trim() || 'You' : c.name).slice(0, 1).toUpperCase())}${c.m ? '<i>🔇</i>' : ''}</span>`).join('');
    const b = on ? `<button class="vc-btn ${muted ? 'off' : 'live'}" data-v="mute" aria-pressed="${muted}" aria-label="${muted ? 'Unmute' : 'Mute'} your mic">${muted ? '🔇' : '🎤'}</button><button class="vc-btn end" data-v="end" aria-label="Leave voice chat">✕</button>`
      : `<button class="vc-btn" data-v="join" aria-label="Join voice chat${others.length ? ` (${others.length} talking)` : ''}">🎤${others.length ? `<b class="chat-n">${others.length}</b>` : ''}</button>`;
    if (w !== lastWho) who.innerHTML = lastWho = w;
    if (b !== lastBtns) btns.innerHTML = lastBtns = b;
  }
  box.addEventListener('click', e => {
    const v = e.target.closest('[data-v]')?.dataset.v;
    if (v === 'join') start(); else if (v === 'mute') mute(); else if (v === 'end') stop();
  });
  return {sync, stop, on:() => on};
})();
