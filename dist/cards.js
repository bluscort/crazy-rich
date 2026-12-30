(() => {
  'use strict';
  const cards = club.querySelector('.cards');
  const viewer = document.querySelector('#level-view');
  const flip = viewer.querySelector('.flip');
  const back = viewer.querySelector('.reverse');
  const front = viewer.querySelector('.flip-front');
  const periods = club.querySelectorAll('[data-cycle]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let period = 'month';
  let selected, origin, motion, closing = false;

  const euros = value => '€' + value.toString().replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');
  const imagePath = level => 'assets/collection/'+level.name.toLowerCase()+'.svg';
  const price = (level, cycle) =>
    `<b>${euros(level[cycle])}</b> / ${tr(cycle === 'year' ? 'perYear' : 'perMonth')}`;

  function renderPrices() {
    periods.forEach(item => item.setAttribute('aria-pressed', String(item.dataset.cycle === period)));
    levels.forEach((level,i) => {
      const button = cards.children[i];
      button.querySelector('.rate').innerHTML = price(level, period);
      button.setAttribute('aria-label', tr('flip')+' '+level.name+', '+button.querySelector('.rate').textContent);
    });
  }
  function tableValue(cell) {
    if (typeof cell === 'boolean') {
      return `<span class="sr-only">${tr(cell?'yes':'no')}</span><span aria-hidden="true" class="${cell?'check':'dash'}">${cell?'✓':'–'}</span>`;
    }
    return Array.isArray(cell) ? localized(cell) : euros(cell);
  }
  function renderComparison() {
    const rows = comparison.map(([label,...values]) => [localized(label), ...values]);
    for (const cycle of ['month','year']) rows.push([tr(cycle),...levels.map(level => level[cycle])]);
    const table = club.querySelector('.comparison table');
    table.parentElement.setAttribute('aria-label', tr('compare'));
    table.innerHTML = `
      <thead><tr><td></td>${levels.map(level=>'<th scope="col" lang="en">'+level.name+'</th>').join('')}</tr></thead>
      <tbody>${rows.map(([label,...cells])=>`<tr><th scope="row">${label}</th>${cells.map(value=>'<td>'+tableValue(value)+'</td>').join('')}</tr>`).join('')}</tbody>`;
  }
  function update() {
    club.querySelector('.period').setAttribute('aria-label',tr('period'));
    renderComparison();
    renderPrices();
  }

  // Track the pointer against a stationary hit area. Only the inner face tilts.
  function tilt(button) {
    const plate = button.querySelector('.plate');
    const art = button.querySelector('.card-art');
    const reset = () => {
      button.classList.remove('tracking');
      art.style.removeProperty('transform');
    };
    button.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch' || reduced.matches || viewer.open) return;
      const rect = plate.getBoundingClientRect();
      const x = (e.clientX-rect.left)/rect.width, y = (e.clientY-rect.top)/rect.height;
      if (y>1 || y<0) return reset();
      button.classList.add('tracking');
      art.style.setProperty('--light-x', x*100+'%');
      art.style.setProperty('--light-y', y*100+'%');
      art.style.transform = `rotateX(${(0.5-y)*20}deg) rotateY(${(x-0.5)*25}deg) scale(1.04)`;
    });
    button.addEventListener('pointerleave', reset);
    button.addEventListener('pointercancel', reset);
    button.addEventListener('blur', reset);
    button.addEventListener('click', () => {
      showCard(button);
      reset();
    });
  }
  function drawBack(level) {
    viewer.dataset.tier = level.name;
    front.src = imagePath(level);
    back.querySelector('#level-name').textContent = level.name;
    back.querySelector('.price-list').innerHTML = ['month','year'].map(cycle =>
      `<p class="${cycle === period ? 'primary' : ''}">${price(level,cycle)}</p>`).join('');
    back.querySelector('h3').textContent = level.role;
    back.querySelector('.level-description').textContent = localized(level.description);
    const sample = localized(level.example);
    back.querySelector('blockquote').innerHTML = `<small>${tr('example')}</small>${isRu()?'«'+sample+'»':'“'+sample+'”'}`;
    back.querySelector('.features').innerHTML = level.features.map(line=>'<li>'+localized(line)+'</li>').join('');
    back.querySelector('.tag').textContent = level.limited ? 'Limited membership' : level.tagline;
    back.querySelector('#join-level').textContent = (isRu() ? 'Выбрать ' : 'Choose ') + level.name;
  }

  // Match the physical card's centre and width before turning it towards the reader.
  function turn(from, returning = false) {
    motion?.cancel();
    if (reduced.matches) return;
    const to = viewer.getBoundingClientRect();
    const dx = from.left + from.width/2 - to.left - to.width/2;
    const dy = from.top + from.height/2 - to.top - to.height/2;
    const size = from.width / to.width;
    motion = flip.animate([
      { transform:`translate3d(${dx}px,${dy}px,0) scale(${size}) rotateY(0deg)` },
      { transform:`translate3d(${dx*.25}px,${dy*.25}px,0) scale(${.67+size*.33}) rotateY(90deg)`,offset:.48 },
      { transform:'translate3d(0,0,0) scale(1) rotateY(180deg)' }
    ], { duration:returning ? 425:620, easing:'cubic-bezier(.34,.04,.16,1)', direction:returning?'reverse':'normal',fill:'both' });
    return motion.finished.catch(() => {});
  }
  function showCard(button) {
    if (viewer.open) return;
    selected = levels[Number(button.dataset.level)];
    origin = button;
    const start = origin.querySelector('.card-art').getBoundingClientRect();
    drawBack(selected);
    origin.classList.add('viewing');
    viewer.showModal();
    back.scrollTop = 0;
    turn(start);
  }
  async function hideCard() {
    if (closing || !viewer.open) return;
    closing = true;
    viewer.classList.add('returning');
    await turn(origin.querySelector('.plate').getBoundingClientRect(), true);
    motion?.cancel();
    viewer.close();
    viewer.classList.remove('returning');
    origin.classList.remove('viewing');
    origin.focus({ preventScroll:true });
    closing = false;
  }
  viewer.addEventListener('cancel', event => { event.preventDefault(); hideCard(); });
  viewer.addEventListener('click', event => {
    if (event.target === viewer || event.target.closest('.dismiss')) hideCard();
  });
  back.querySelector('#join-level').addEventListener('click', async () => {
    if (closing) return;
    const name = selected.name;
    const draft = isRu()
      ? 'Хочу вступить в Crazy Rich на уровне '+name+' с оплатой '+(period === 'year' ? 'за год.' : 'за месяц.')
      : 'I’d like to join Crazy Rich at the '+name+' level with '+(period === 'year' ? 'annual' : 'monthly')+' billing.';
    await hideCard();
    openDraft(name, draft);
  });
  levels.forEach((level,i) => {
    const button = document.createElement('button');
    button.className = 'member-card';
    button.dataset.level = i;
    button.setAttribute('aria-haspopup','dialog');
    button.innerHTML = `
      <span class="plate"><span class="card-art"><img src="${imagePath(level)}" alt="" draggable="false"></span></span>
      <span class="card-caption"><strong lang="en">${level.name}</strong><span class="rate"></span></span>
      <span class="motto" lang="en">${level.kind}${level.limited ? ' · Limited membership':''}</span>`;
    cards.append(button);
    tilt(button);
  });
  periods.forEach(button => button.addEventListener('click', () => {
    period = button.dataset.cycle;
    renderPrices();
  }));
  window.addEventListener('language',update);
  window.addEventListener('logout',() => { period = 'month'; renderPrices(); });
  update();
})();
