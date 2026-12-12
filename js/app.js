/* =========================================================
   COGO TOURS & TRAVELS — APP ENGINE
========================================================= */
(function () {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const C  = window.COGO;
  const WA = n => `https://wa.me/${C.phone}?text=${encodeURIComponent(n)}`;

  /* ---------------- toast ---------------- */
  let toastT;
  function toast(msg, bad) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.toggle('bad', !!bad);
    t.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('show'), 3200);
  }

  function openWA(msg) {
    const w = window.open(WA(msg), '_blank', 'noopener');
    if (!w) { location.href = WA(msg); }
  }

  /* ---------------- validation ---------------- */
  function validate(ids) {
    let first = null;
    let ok = true;
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const field = el.closest('.field');
      const empty = !String(el.value || '').trim();
      if (field) field.classList.toggle('err', empty);
      if (empty) { ok = false; if (!first) first = el; }
    });
    if (!ok) {
      toast('Please fill the highlighted fields.', true);
      if (first) { first.focus({ preventScroll: false }); }
    }
    return ok;
  }
  document.addEventListener('input', e => {
    const f = e.target.closest && e.target.closest('.field.err');
    if (f && String(e.target.value || '').trim()) f.classList.remove('err');
  });

  const val = id => (document.getElementById(id)?.value || '').trim();
  const line = (label, v) => (v ? `${label} ${v}\n` : '');

  /* =========================================================
     HEADER / NAV
  ========================================================= */
  const header = $('#siteHeader');
  const nav = $('#mainNav');
  const burger = $('#burger');

  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  nav.addEventListener('click', e => {
    if (e.target.closest('a')) {
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });

  const toTop = $('#toTop');
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 24);
    toTop.classList.toggle('show', y > 520);
    if (y < 300) $$('.nav-link').forEach(a => a.classList.remove('active'));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* scroll-spy */
  const spyIds = ['tours', 'packages', 'about', 'contact'];
  const spyMap = {};
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const href = spyMap[en.target.id] || '#' + en.target.id;
        $$('.nav-link').forEach(a => a.classList.toggle('active', a.getAttribute('href') === href));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    spyIds.forEach(id => { const el = document.getElementById(id); if (el) spy.observe(el); });
  }

  /* scroll buttons */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-scroll]');
    if (!b) return;
    const t = $(b.dataset.scroll);
    if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* =========================================================
     THEME
  ========================================================= */
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem('cogo-theme'); } catch (_) {}
  if (saved) root.setAttribute('data-theme', saved);
  else if (window.matchMedia('(prefers-color-scheme: dark)').matches) root.setAttribute('data-theme', 'dark');

  $('#themeToggle').addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('cogo-theme', next); } catch (_) {}
  });

  /* =========================================================
     RENDER: ONGOING TOURS
  ========================================================= */
  function renderTours() {
    const wrap = $('#toursGrid');
    const blocks = [['domestic', ''], ['international', 'intl']];
    wrap.innerHTML = blocks.map(([key, cls]) => {
      const d = window.ONGOING[key];
      const id = 'rail-' + key;
      const slides = d.slides.map((s, i) => `
        <div class="slide" role="button" tabindex="0" data-gal="${key}" data-i="${i}" aria-label="${s.name}">
          <img src="${s.img}" alt="${s.alt}" loading="lazy" decoding="async">
          <span class="tag ${s.tagType}">${s.tag}</span>
          <div class="slide-ov">
            <h4>${s.name}</h4>
            <p>${s.meta}</p>
          </div>
        </div>`).join('');
      return `
        <article class="tour-col ${cls} reveal">
          <h3><span class="dot"></span>${d.title}</h3>
          <p class="sub">${d.sub}</p>
          <div class="rail-wrap">
            <button class="arrow l" type="button" data-rail="${id}" data-dir="-1" aria-label="Scroll left">❮</button>
            <div class="rail" id="${id}">${slides}</div>
            <button class="arrow r" type="button" data-rail="${id}" data-dir="1" aria-label="Scroll right">❯</button>
          </div>
          <button class="btn ${cls ? 'btn-soft' : 'btn-primary'}" type="button" data-cat="${key === 'domestic' ? 'journey' : 'international'}">${d.cta}</button>
        </article>`;
    }).join('');
  }

  /* =========================================================
     RENDER: PACKAGES
  ========================================================= */
  function renderPackages() {
    $('#packGrid').innerHTML = window.PACKAGES.map(p => `
      <button class="pack reveal" type="button" data-cat="${p.key}" aria-label="${p.title} — view packages">
        <img src="${p.img}" alt="${p.title}" loading="lazy" decoding="async">
        <div class="pack-body">
          <span class="pack-ico" aria-hidden="true">${p.icon}</span>
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <span class="pack-cta">${p.cta || 'View Packages'}
            <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 8h9M8.5 4l4 4-4 4"/></svg>
          </span>
        </div>
      </button>`).join('');
  }

  /* fill the Tour dropdown from the same package list */
  function fillTourSelect() {
    const sel = $('#tourType');
    sel.innerHTML = '<option value="">Choose a package</option>' +
      window.PACKAGES.map(p => `<option value="${p.title}">${p.icon} ${p.title}</option>`).join('') +
      '<option value="Custom / Other">🧭 Custom / Other</option>';
  }

  /* rail arrows */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-rail]');
    if (!b) return;
    const rail = document.getElementById(b.dataset.rail);
    if (!rail) return;
    const step = rail.firstElementChild ? rail.firstElementChild.offsetWidth + 12 : 220;
    rail.scrollBy({ left: step * Number(b.dataset.dir), behavior: 'smooth' });
  });

  /* slide → lightbox gallery */
  document.addEventListener('click', e => {
    const s = e.target.closest('.slide');
    if (!s) return;
    openLightbox(window.ONGOING[s.dataset.gal].gallery, Number(s.dataset.i) || 0);
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const s = e.target.closest && e.target.closest('.slide');
    if (!s) return;
    e.preventDefault();
    openLightbox(window.ONGOING[s.dataset.gal].gallery, Number(s.dataset.i) || 0);
  });

  /* =========================================================
     BOOKING WIDGET TABS
  ========================================================= */
  $$('.bk-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.bk-tab').forEach(t => { t.classList.remove('is-active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      $$('.bk-pane').forEach(p => { p.classList.remove('is-active'); p.hidden = true; });
      const pane = $('#pane-' + tab.dataset.pane);
      pane.hidden = false;
      pane.classList.add('is-active');
    });
  });

  /* round-trip toggles return date */
  $$('input[name="tripType"]').forEach(r => r.addEventListener('change', () => {
    const round = $('input[name="tripType"]:checked').value === 'Round Trip';
    const inp = $('#flightReturnDate');
    inp.disabled = !round;
    if (!round) inp.value = '';
  }));

  /* today as date minimum */
  const today = new Date().toISOString().slice(0, 10);
  $$('input[type="date"]').forEach(d => d.min = today);

  /* =========================================================
     AUTOCOMPLETE COMBOS
  ========================================================= */
  function combo(inputId, listId, items, render, pick) {
    const input = $('#' + inputId);
    const box = $('#' + listId);
    if (!input || !box) return;
    let hl = -1;

    function paint(list) {
      box.innerHTML = list.length
        ? list.map((it, i) => `<div role="option" data-i="${i}">${render(it)}</div>`).join('')
        : '<div class="muted">No match — type your own</div>';
      box.classList.add('open');
      hl = -1;
      box._list = list;
    }
    function filter() {
      const q = input.value.toLowerCase().trim();
      paint(items.filter(it => pick(it).toLowerCase().includes(q)));
    }
    function choose(i) {
      const it = (box._list || [])[i];
      if (!it) return;
      input.value = render(it).replace(/<[^>]*>/g, '').trim();
      box.classList.remove('open');
      input.closest('.field')?.classList.remove('err');
    }

    input.addEventListener('focus', filter);
    input.addEventListener('input', filter);
    input.addEventListener('keydown', e => {
      const n = (box._list || []).length;
      if (!box.classList.contains('open') || !n) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        hl = (hl + (e.key === 'ArrowDown' ? 1 : -1) + n) % n;
        $$('div', box).forEach((d, i) => d.classList.toggle('hl', i === hl));
        $$('div', box)[hl]?.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter' && hl > -1) {
        e.preventDefault(); choose(hl);
      } else if (e.key === 'Escape') {
        box.classList.remove('open');
      }
    });
    box.addEventListener('mousedown', e => {
      const d = e.target.closest('[data-i]');
      if (d) { e.preventDefault(); choose(Number(d.dataset.i)); }
    });
    document.addEventListener('click', e => {
      if (!input.contains(e.target) && !box.contains(e.target)) box.classList.remove('open');
    });
  }

  /* =========================================================
     WHATSAPP SENDERS
  ========================================================= */
  const senders = {
    cab() {
      if (!validate(['pickupLocation', 'dropLocation', 'cabDate', 'cabTime', 'cabVehicle', 'cabPackage', 'cabName', 'cabMobile'])) return;
      const msg = `*Cab Booking Enquiry — Cogo Tours*\n` +
        `-------------------------------\n` +
        line('📍 Pickup:', val('pickupLocation')) +
        line('📍 Drop:', val('dropLocation')) +
        line('📅 Pickup Date:', val('cabDate')) +
        line('📅 Return Date:', val('cabReturnDate')) +
        line('⏰ Pickup Time:', val('cabTime')) +
        line('🚗 Vehicle:', val('cabVehicle')) +
        line('⏱️ Trip Pack:', val('cabPackage')) +
        line('👤 Name:', val('cabName')) +
        line('📞 Mobile:', val('cabMobile')) +
        line('✏️ Remarks:', val('cabRemarks'));
      openWA(msg);
      toast('Opening WhatsApp with your cab details…');
    },

    flight() {
      if (!validate(['departureCity', 'destinationCity', 'flightDate', 'flightTimeBand', 'flightName', 'flightMobile'])) return;
      const msg = `*Flight Booking Enquiry — Cogo Tours*\n` +
        `-------------------------------\n` +
        line('🌍 Type:', $('input[name="flightType"]:checked').value) +
        line('🔁 Trip:', $('input[name="tripType"]:checked').value) +
        line('🛫 From:', val('departureCity')) +
        line('🛬 To:', val('destinationCity')) +
        line('📅 Departure:', val('flightDate')) +
        line('📅 Return:', val('flightReturnDate')) +
        line('🕒 Time Band:', val('flightTimeBand')) +
        line('👤 Name:', val('flightName')) +
        line('📞 Mobile:', val('flightMobile')) +
        line('✏️ Remarks:', val('flightRemarks'));
      openWA(msg);
      toast('Opening WhatsApp with your flight request…');
    },

    visa() {
      if (!validate(['visaCountry', 'visaTravelDate', 'visaPax', 'visaName', 'visaMobile'])) return;
      const msg = `*Visa Assistance Enquiry — Cogo Tours*\n` +
        `-------------------------------\n` +
        line('🌐 Country:', val('visaCountry')) +
        line('📅 Travel Date:', val('visaTravelDate')) +
        line('📅 Return Date:', val('visaReturnDate')) +
        line('👥 Applicants:', val('visaPax')) +
        line('👤 Name:', val('visaName')) +
        line('📞 Mobile:', val('visaMobile')) +
        line('✏️ Remarks:', val('visaRemarks')) +
        `\nPlease share the required document checklist and visa process.`;
      openWA(msg);
      toast('Opening WhatsApp with your visa request…');
    },

    tour(viaEmail) {
      if (!validate(['tourType', 'tourName', 'tourMobile'])) return;
      const msg = `*Tour Package Enquiry — Cogo Tours*\n` +
        `-------------------------------\n` +
        line('🧳 Package:', val('tourType')) +
        line('📅 Travel Date:', val('tourDate')) +
        line('👥 Travellers:', val('tourPax')) +
        line('👤 Name:', val('tourName')) +
        line('📞 Mobile:', val('tourMobile')) +
        line('✏️ Notes:', val('tourRemarks'));
      if (viaEmail) {
        location.href = `mailto:${C.email}?subject=${encodeURIComponent('Tour Enquiry: ' + val('tourType'))}&body=${encodeURIComponent(msg)}`;
        toast('Opening your email app…');
      } else {
        openWA(msg);
        toast('Opening WhatsApp with your tour request…');
      }
    }
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-send]');
    if (!b) return;
    const k = b.dataset.send;
    if (k === 'tour-email') senders.tour(true);
    else if (senders[k]) senders[k]();
  });

  /* =========================================================
     CATEGORY MODAL
  ========================================================= */
  const modal = $('#modal');
  let activeService = 'General Journey Enquiry';
  let lastFocus = null;

  function renderTab(tab) {
    const gal = (tab.images && tab.images.length)
      ? `<div class="gal" id="modalGal">${tab.images.map((src, i) =>
          `<img src="${src}" alt="Tour preview ${i + 1}" data-gi="${i}" loading="lazy" decoding="async">`).join('')}</div>
         <p class="gal-hint">👉 Tap an image to zoom · swipe for more previews</p>`
      : '';
    $('#modalDyn').innerHTML = gal + (tab.content || '');
    $('#modalDyn')._imgs = tab.images || [];
  }

  function openCategory(key) {
    const data = window.CATEGORY_DATA[key] || window.CATEGORY_DATA.journey;
    activeService = data.title;

    $('#modalTitle').textContent = `${data.icon || ''} ${data.title}`.trim();
    $('#modalDesc').textContent = data.desc || '';

    const tabs = data.tabs || [];
    const bar = $('#subTabs');
    bar.innerHTML = tabs.length > 1
      ? tabs.map((t, i) => `<button class="sub-tab${i ? '' : ' is-active'}" type="button" role="tab" data-t="${i}">${t.name}</button>`).join('')
      : '';
    bar.style.display = tabs.length > 1 ? '' : 'none';
    bar.onclick = e => {
      const b = e.target.closest('[data-t]');
      if (!b) return;
      $$('.sub-tab', bar).forEach(x => x.classList.remove('is-active'));
      b.classList.add('is-active');
      renderTab(tabs[Number(b.dataset.t)]);
    };

    if (tabs[0]) renderTab(tabs[0]);
    else $('#modalDyn').innerHTML = '';

    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    $('#modalClose').focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  $('#modalClose').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    e.preventDefault();
    openCategory(b.dataset.cat);
  });

  /* gallery image → lightbox */
  $('#modalDyn').addEventListener('click', e => {
    const img = e.target.closest('[data-gi]');
    if (!img) return;
    openLightbox($('#modalDyn')._imgs, Number(img.dataset.gi));
  });

  /* modal enquiry submit */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-submit]');
    if (!b) return;
    if (!validate(['userName', 'userPhone'])) return;
    const msg = `*New Travel Enquiry - Cogo Tours*\n` +
      `-------------------------------\n` +
      `*Service/Package:* ${activeService}\n` +
      `*Customer Name:* ${val('userName')}\n` +
      `*Contact Number:* ${val('userPhone')}\n` +
      `*Notes/Preferences:* ${val('userQuery') || 'N/A'}`;
    if (b.dataset.submit === 'whatsapp') {
      openWA(msg);
      toast('Opening WhatsApp…');
    } else {
      location.href = `mailto:${C.email}?subject=${encodeURIComponent('Enquiry: ' + activeService)}&body=${encodeURIComponent(msg)}`;
      toast('Opening your email app…');
    }
  });

  /* =========================================================
     LIGHTBOX — zoom, drag, swipe
  ========================================================= */
  const lb = $('#lightbox');
  const lbImg = $('#lbImg');
  const lbStage = $('#lbStage');
  let list = [], idx = 0, scale = 1, tx = 0, ty = 0, drag = false, sx = 0, sy = 0, moved = false;

  function apply() {
    lbImg.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
    lbImg.classList.toggle('grabbing', drag);
  }
  function reset() { scale = 1; tx = 0; ty = 0; apply(); }

  function show(i) {
    idx = (i + list.length) % list.length;
    lbImg.src = list[idx];
    $('#lbCount').textContent = list.length > 1 ? `${idx + 1} / ${list.length}` : '';
    $('#lbPrev').style.display = $('#lbNext').style.display = list.length > 1 ? '' : 'none';
    reset();
  }

  function openLightbox(images, i) {
    if (!images || !images.length) return;
    list = images.slice();
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    show(i || 0);
  }
  function closeLightbox() {
    lb.hidden = true;
    if (modal.hidden) document.body.style.overflow = '';
  }

  $('#lbClose').addEventListener('click', closeLightbox);
  lb.addEventListener('click', e => { if (e.target === lb || e.target === lbStage) closeLightbox(); });
  $('#lbPrev').addEventListener('click', e => { e.stopPropagation(); show(idx - 1); });
  $('#lbNext').addEventListener('click', e => { e.stopPropagation(); show(idx + 1); });
  $('#lbIn').addEventListener('click', () => { scale = Math.min(4, scale + .25); apply(); });
  $('#lbOut').addEventListener('click', () => { scale = Math.max(1, scale - .25); if (scale === 1) { tx = ty = 0; } apply(); });
  $('#lbReset').addEventListener('click', reset);

  lb.addEventListener('wheel', e => {
    if (lb.hidden) return;
    e.preventDefault();
    scale = Math.min(4, Math.max(1, scale + (e.deltaY < 0 ? .22 : -.22)));
    if (scale === 1) { tx = ty = 0; }
    apply();
  }, { passive: false });

  lbImg.addEventListener('click', e => {
    e.stopPropagation();
    if (moved) { moved = false; return; }
    scale = scale === 1 ? 2 : 1;
    if (scale === 1) { tx = ty = 0; }
    apply();
  });

  lbImg.addEventListener('pointerdown', e => {
    if (scale <= 1) return;
    drag = true; moved = false;
    sx = e.clientX - tx; sy = e.clientY - ty;
    lbImg.setPointerCapture(e.pointerId);
    apply();
  });
  lbImg.addEventListener('pointermove', e => {
    if (!drag) return;
    tx = e.clientX - sx; ty = e.clientY - sy; moved = true; apply();
  });
  ['pointerup', 'pointercancel'].forEach(ev => lbImg.addEventListener(ev, () => { drag = false; apply(); }));

  /* swipe between images when not zoomed */
  let tsX = 0;
  lbStage.addEventListener('touchstart', e => { if (scale === 1) tsX = e.touches[0].clientX; }, { passive: true });
  lbStage.addEventListener('touchend', e => {
    if (scale !== 1 || list.length < 2) return;
    const dx = e.changedTouches[0].clientX - tsX;
    if (Math.abs(dx) > 55) show(idx + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* =========================================================
     KEYBOARD
  ========================================================= */
  document.addEventListener('keydown', e => {
    if (!lb.hidden) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
      if (e.key === '+' || e.key === '=') { scale = Math.min(4, scale + .25); apply(); }
      if (e.key === '-') { scale = Math.max(1, scale - .25); apply(); }
      return;
    }
    if (!modal.hidden && e.key === 'Escape') closeModal();
    if (!modal.hidden && e.key === 'Tab') {
      const f = $$('button, input, select, textarea, a[href]', modal).filter(el => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* =========================================================
     REVEAL ON SCROLL
  ========================================================= */
  function initReveal() {
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('in')); return; }
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((en, i) => {
        if (!en.isIntersecting) return;
        setTimeout(() => en.target.classList.add('in'), Math.min(i * 55, 280));
        obs.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    els.forEach(el => io.observe(el));
  }

  /* =========================================================
     BOOT
  ========================================================= */
  renderTours();
  renderPackages();
  fillTourSelect();
  initReveal();
  $('#yr').textContent = new Date().getFullYear();

  combo('visaCountry', 'sugVisa', window.VISA_COUNTRIES,
    c => `<span>${c.flag}</span> <span>${c.name}</span>`, c => c.name);
  combo('pickupLocation', 'sugPickup', window.CAB_PICKUPS, s => `<span>📍</span> <span>${s}</span>`, s => s);
  combo('dropLocation', 'sugDrop', window.CAB_DROPS, s => `<span>🏁</span> <span>${s}</span>`, s => s);

})();
