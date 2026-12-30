(() => {
  'use strict';
  const scene = document.querySelector('#entrance');
  const machine = scene.querySelector('.machine');
  const drums = [...scene.querySelectorAll('.reel')];
  const lever = document.querySelector('#lever');
  const gate = document.querySelector('#gate');
  const field = document.querySelector('#password');
  const visibility = document.querySelector('#show-pass');
  const submit = document.querySelector('#enter');
  const audioToggle = document.querySelector('#audio-toggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  const symbols = ['seven', 'star', 'diamond', 'devil', 'cherry'];
  const initial = ['seven', 'devil', 'diamond'];
  const pick = list => list[Math.floor(Math.random() * list.length)];
  let busy = false;
  let sound = true;
  let context;

  // A guest entry for the preview. Hosting permissions govern access to the private Site.
  const demoDigest = '84983c60f7daadc1cb8698621f802c0d9f9a3c3c295c810748fb048115c186ec';
  async function accepts(value) {
    if (!window.crypto?.subtle) throw new Error('insecure');
    const data = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
    return [...new Uint8Array(data)].map(n => n.toString(16).padStart(2, '0')).join('') === demoDigest;
  }

  // Short filtered noise bursts simulate the pawl and the mechanical stops.
  function enableAudio() {
    if (!sound || !window.AudioContext) return;
    try {
      context ??= new AudioContext();
      if (context.state === 'suspended') context.resume().catch(() => {});
    } catch { sound = false; }
  }
  function click(power, pitch = 1800, length = .033) {
    if (!sound || !context || context.state !== 'running') return;
    const start = context.currentTime;
    const noise = context.createBuffer(1, Math.floor(context.sampleRate * length), context.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    const source = context.createBufferSource();
    source.buffer = noise;
    const filter = context.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = pitch;
    filter.Q.value = 1.1;
    const gain = context.createGain();
    gain.gain.setValueAtTime(power, start);
    gain.gain.exponentialRampToValueAtTime(.0001, start + length);
    source.connect(filter).connect(gain).connect(context.destination);
    source.start();
  }
  audioToggle.addEventListener('click', () => {
    sound = !sound;
    enableAudio();
    audioToggle.setAttribute('aria-pressed', String(sound));
    audioToggle.querySelector('use').setAttribute('href', sound ? '#sound' : '#mute');
    click(.6);
  });

  // Bulb centres in the coordinates of the cabinet artwork.
  const arch = [[149,238],[191,191],[241,155],[297,128],[353,106],[411,89],
    [470,75],[529,65],[591,58],[655,54],[718,51],[782,51],[847,54],[910,61],
    [976,68],[1044,83],[1103,100],[1160,124],[1214,152],[1262,189],[1305,237]];
  const left = [337,402,472,543,615,687,755,824].map((y,i) => [[98,90,83,80,80,80,81,85][i], y]);
  const right = left.map(([x,y]) => [1437-x, y]);
  const bulbs = [...arch, ...right, ...left.reverse()];
  bulbs.forEach(([x,y],i) => {
    const b = document.createElement('i');
    b.style.cssText = 'left:'+ x/15.36 +'%;top:'+ y/10.24 +'%;--phase:'+ ((i % 8) / 8 - 1) * 3.3 +'s';
    document.querySelector('#bulbs').append(b);
  });

  // Project three visible positions onto a cylinder. Only five symbols per reel ever exist.
  const tracks = drums.map((element, i) => {
    const faces = Array.from({ length: 5 }, () => {
      const item = document.createElement('div');
      item.className = 'symbol';
      element.append(item);
      return item;
    });
    return { element, faces, strip: [symbols[(i+1)%5],initial[i],symbols[(i+4)%5]], current: initial[i] };
  });
  function paint(track, position) {
    const center = Math.round(position);
    track.faces.forEach((face, i) => {
      const slot = center + i - 2;
      const distance = position - slot;
      const kind = track.strip[slot];
      if (Math.abs(distance) > 1.36 || !kind) {
        face.hidden = true;
        return;
      }
      face.hidden = false;
      if (face.dataset.kind !== kind) face.dataset.kind = kind;
      const angle = distance * 1.05;
      const y = Math.sin(angle) * 61;
      const scale = Math.cos(angle);
      face.style.transform = 'translateY('+y+'%) scaleY('+scale+')';
      face.style.opacity = Math.min(1, scale * 1.22);
    });
  }
  function resetDrums() {
    tracks.forEach((track,i) => {
      track.current = initial[i];
      track.strip = [['cherry','star','seven'][i],initial[i],['star','diamond','cherry'][i]];
      paint(track,1);
    });
  }
  function spin(track, index, target) {
    const turns = 9 + index * 3;
    const duration = 1220 + index * 320;
    const strip = track.strip.slice(-3);
    for (let i = 0; i < turns-2; i++) {
      strip.push(pick(symbols.filter(id => id !== strip.at(-1))));
    }
    strip.push(pick(symbols.filter(id => id !== target && id !== strip.at(-1))), target,
      pick(symbols.filter(id => id !== target)));
    track.strip = strip;
    const finish = strip.length - 2;
    const stop = () => {
      track.current = target;
      paint(track,finish);
      track.element.classList.remove('rolling');
      track.element.style.filter = '';
      click(.83, 680, .115);
      setTimeout(() => click(.4, 2700), 43);
    };
    if (reduced.matches) return wait(110).then(stop);
    track.element.classList.add('rolling');
    return new Promise(resolve => {
      let passed = 1;
      const start = performance.now();
      function frame(now) {
        const t = Math.max(0, (now - start) / duration);
        if (t >= 1) {
          stop();
          resolve();
          return;
        }
        // A short acceleration, constant travel and a smooth coast into the detent.
        const travel = t < .14 ? t*t/.28 : t < .62 ? t-.07 : .74 - (1-t)**2/.76;
        const position = 1 + (finish - 1) * travel / .74 + (t > .9 ? .08*Math.sin((t-.9)*Math.PI*10) : 0);
        if (Math.floor(position) > passed) {
          click(.19, 1900 + index*260);
          passed = Math.floor(position);
        }
        track.element.style.filter = 'blur('+ (Math.min(1,t*7,(1-t)*3) * 2.7) +'px)';
        paint(track,position);
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }
  function miss() {
    const result = [];
    for (const track of tracks) {
      result.push(pick(symbols.filter(symbol => symbol !== track.current && !result.includes(symbol))));
    }
    return result;
  }

  const dust = document.querySelector('#dust');
  const brush = dust.getContext('2d');
  const particles = Array.from({length: 120}, () => ({
    x: Math.random()-.5, y: Math.random(), size: .3 + Math.random() * 1.1,
    rate: .002 + Math.random()*.013, phase: Math.random()*6.28
  }));
  let particleFrame;
  function float(now) {
    if (scene.hidden || reduced.matches) return;
    const w = dust.width, h = dust.height;
    brush.clearRect(0,0,w,h);
    const t = now/1000;
    brush.fillStyle = '#efdfff';
    particles.forEach(p => {
      const y = (p.y+t*p.rate)%1;
      const x = .5 + p.x*(.19+y*.58) + .012*Math.sin(t*.4+p.phase);
      brush.globalAlpha = (.27+.21*Math.sin(t+p.phase))*Math.sin(y*Math.PI);
      brush.beginPath();
      brush.arc(x*w, (.126+y*.62)*h, p.size, 0, Math.PI*2);
      brush.fill();
    });
    particleFrame = requestAnimationFrame(float);
  }
  function startDust() {
    cancelAnimationFrame(particleFrame);
    dust.width = dust.offsetWidth;
    dust.height = dust.offsetHeight;
    particleFrame = requestAnimationFrame(float);
  }
  window.addEventListener('resize', startDust);
  reduced.addEventListener('change', startDust);

  function mask(show) {
    visibility.setAttribute('aria-pressed',String(show));
    field.type = show ? 'text' : 'password';
    visibility.setAttribute('aria-label', tr(show ? 'hidePass' : 'showPass'));
  }
  visibility.addEventListener('click', () => {
    mask(field.type === 'password');
    field.focus({preventScroll:true});
  });
  function message(id = '') {
    gate.dataset.status = id;
    document.querySelector('#status').textContent = id ? tr(id) : '';
    field.setAttribute('aria-invalid',String(Boolean(id)));
  }
  function label() {
    field.placeholder = tr('password');
    field.setAttribute('aria-label',tr('password'));
    audioToggle.setAttribute('aria-label',tr('sound'));
    lever.setAttribute('aria-label',tr('pull'));
    message(gate.dataset.status);
    mask(field.type === 'text');
    submit.textContent = tr(submit.dataset.i18n);
  }
  function state(id) {
    busy = id !== 'enter';
    submit.disabled = lever.disabled = visibility.disabled = field.readOnly = busy;
    submit.dataset.i18n = id;
    submit.textContent = tr(id);
    gate.setAttribute('aria-busy', String(busy));
  }
  field.addEventListener('input', () => {
    gate.classList.remove('invalid');
    message();
  });
  gate.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy) return;
    if (!field.value) {
      message('empty');
      field.focus();
      return;
    }
    enableAudio();
    click(.86,600,.16);
    message();
    state('spinning');
    gate.classList.remove('invalid');
    mask(false);
    field.blur();
    machine.classList.add('pulling');
    let valid;
    try {
      valid = await accepts(field.value);
    } catch {
      machine.classList.remove('pulling');
      state('enter');
      message('secure');
      return;
    }
    const target = valid ? Array(3).fill('devil') : miss();
    if (!reduced.matches) await wait(205);
    await Promise.all(tracks.map((track,i) => spin(track,i,target[i])));
    machine.classList.remove('pulling');
    field.value = '';
    if (valid) {
      state('success');
      machine.classList.add('won');
      await wait(reduced.matches ? 280 : 775);
      scene.classList.add('leaving');
      await wait(reduced.matches ? 0 : 480);
      scene.hidden = true;
      cancelAnimationFrame(particleFrame);
      openClub();
    } else {
      state('enter');
      gate.classList.add('invalid');
      message('wrong');
      field.focus({preventScroll:true});
    }
  });
  function setup() {
    scene.hidden = false;
    machine.classList.remove('won');
    scene.classList.remove('leaving','lit');
    field.value = '';
    resetDrums();
    state('enter');
    message();
    label();
    startDust();
    scene.classList.add('lit');
  }
  window.addEventListener('language', label);
  window.addEventListener('logout', setup);
  setup();
})();
