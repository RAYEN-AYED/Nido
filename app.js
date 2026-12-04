(function () {
  'use strict';

  /* ---------- Données de démonstration (agence et biens fictifs) ---------- */
  var PROPS = [
    { id: 'p1', title: 'Loft des Arts', type: 'Loft', district: 'Quartier des Arts', street: 'Rue des Ateliers', price: 412000, area: 96, rooms: 3, beds: 2, dpe: 'C', year: 1928, x: 58, y: 66, tags: ['Verrière', 'Hauteur 4 m', 'Terrasse'], reco: 1, desc: "Ancienne imprimerie réhabilitée : une verrière d'atelier, des poutres apparentes et une terrasse plein sud au calme d'une cour pavée." },
    { id: 'p2', title: 'Villa Belvédère', type: 'Villa', district: 'Belvédère', street: 'Chemin des Crêtes', price: 1080000, area: 214, rooms: 7, beds: 4, dpe: 'B', year: 2019, x: 66, y: 28, tags: ['Piscine', 'Vue dégagée', 'Domotique'], reco: 2, desc: "Architecture contemporaine sur trois niveaux, baies vitrées toute hauteur et piscine à débordement face à la vallée." },
    { id: 'p3', title: 'Appartement Rive Verte', type: 'Appartement', district: 'Rive Verte', street: 'Quai des Saules', price: 289000, area: 64, rooms: 3, beds: 2, dpe: 'B', year: 2016, x: 16, y: 58, tags: ['Balcon', 'Bord de rivière', 'Parking'], reco: 3, desc: "Trois pièces lumineux au quatrième étage, balcon filant sur la rivière et parking en sous-sol." },
    { id: 'p4', title: 'Maison des Hauts', type: 'Maison', district: 'Les Hauts', street: 'Allée des Tilleuls', price: 568000, area: 142, rooms: 6, beds: 4, dpe: 'C', year: 1964, x: 20, y: 18, tags: ['Jardin 600 m²', 'Garage', 'Cheminée'], reco: 4, desc: "Maison familiale rénovée avec jardin arboré, garage double et grand séjour autour d'une cheminée en pierre." },
    { id: 'p5', title: 'Studio Centre', type: 'Appartement', district: 'Centre', street: 'Place du Marché', price: 168000, area: 31, rooms: 1, beds: 1, dpe: 'D', year: 1905, x: 40, y: 40, tags: ['Moulures', 'Idéal investisseur', 'Métro'], reco: 6, desc: "Studio haussmannien avec moulures et parquet, à deux minutes du marché couvert et du métro." },
    { id: 'p6', title: 'Penthouse Vieux-Port', type: 'Appartement', district: 'Vieux-Port', street: 'Quai de la Marine', price: 795000, area: 118, rooms: 4, beds: 3, dpe: 'A', year: 2022, x: 84, y: 82, tags: ['Toit-terrasse', 'Vue mer', 'Concierge'], reco: 5, desc: "Dernier étage avec toit-terrasse de 60 m², vue sur le port et prestations haut de gamme." },
    { id: 'p7', title: 'Maison de ville Arts', type: 'Maison', district: 'Quartier des Arts', street: 'Impasse des Peintres', price: 455000, area: 108, rooms: 5, beds: 3, dpe: 'C', year: 1932, x: 50, y: 76, tags: ['Patio', 'Atelier', 'Calme'], reco: 7, desc: "Maison de ville avec patio fleuri et atelier indépendant, au fond d'une impasse paisible." },
    { id: 'p8', title: 'Loft du Canal', type: 'Loft', district: 'Rive Verte', street: 'Rue du Canal', price: 349000, area: 88, rooms: 3, beds: 1, dpe: 'C', year: 1911, x: 30, y: 52, tags: ['Briques', 'Mezzanine', 'Vue canal'], reco: 8, desc: "Volume ouvert en briques avec mezzanine, grandes fenêtres d'usine sur le canal." },
    { id: 'p9', title: 'Villa des Pins', type: 'Villa', district: 'Les Hauts', street: 'Route des Pins', price: 890000, area: 186, rooms: 6, beds: 4, dpe: 'B', year: 2011, x: 8, y: 30, tags: ['Piscine', 'Pool house', 'Pinède'], reco: 9, desc: "Villa de plain-pied au cœur d'une pinède, avec pool house et terrain de 1 800 m²." },
    { id: 'p10', title: 'Duplex Belvédère', type: 'Appartement', district: 'Belvédère', street: 'Avenue du Parc', price: 512000, area: 102, rooms: 4, beds: 3, dpe: 'B', year: 2008, x: 76, y: 14, tags: ['Duplex', 'Face au parc', 'Cave'], reco: 10, desc: "Duplex traversant face au parc, chambres à l'étage et grande pièce de vie au niveau inférieur." },
    { id: 'p11', title: 'Maison du Port', type: 'Maison', district: 'Vieux-Port', street: 'Rue des Pêcheurs', price: 624000, area: 128, rooms: 5, beds: 3, dpe: 'D', year: 1890, x: 92, y: 70, tags: ['Pierre', 'Vue port', 'Jardinet'], reco: 11, desc: "Maison de pêcheur en pierre avec jardinet, à deux pas des quais et des halles." },
    { id: 'p12', title: 'Appartement Centre-Gare', type: 'Appartement', district: 'Centre', street: 'Boulevard de la Gare', price: 236000, area: 52, rooms: 2, beds: 1, dpe: 'C', year: 1998, x: 46, y: 50, tags: ['Ascenseur', 'Gare à 3 min', 'Rénové'], reco: 12, desc: "Deux pièces rénové avec ascenseur, idéal pour un premier achat à trois minutes de la gare." }
  ];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var euro = function (n) { return Math.round(n).toLocaleString('fr-FR').replace(/ /g, ' ') + ' €'; };
  var fold = function (s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } }
  };
  var byId = function (id) { for (var i = 0; i < PROPS.length; i++) if (PROPS[i].id === id) return PROPS[i]; return null; };

  /* ---------- Photos des biens ---------- */
  var PHOTOS = {
    p1: ['loft-des-arts', 'Keren Fedida'], p2: ['villa-belvedere', 'Avi Werde'], p3: ['appartement-rive-verte', 'Huy Nguyen'],
    p4: ['maison-des-hauts', 'todd kent'], p5: ['studio-centre', 'Minh Pham'], p6: ['penthouse-vieux-port', 'Frames For Your Heart'],
    p7: ['maison-de-ville-arts', 'Zac Gudakov'], p8: ['loft-du-canal', 'Aaron Huber'], p9: ['villa-des-pins', 'Florian Schmidinger'],
    p10: ['duplex-belvedere', 'Collov Home Design'], p11: ['maison-du-port', 'vu anh'], p12: ['appartement-centre-gare', 'Med Badr Chemmaoui']
  };
  function art(p, eager) {
    var ph = PHOTOS[p.id];
    return '<img class="art" src="images/' + ph[0] + '.jpg" alt="' + p.title + ', ' + p.type.toLowerCase() + ' à ' + p.district + '" width="1200" height="800"' + ' title="Photo : ' + ph[1] + ' (Unsplash)">';
  }

  /* ---------- État ---------- */
  var state = {
    query: '', type: 'all', budget: 1200000, rooms: 0, sort: 'reco', favOnly: false,
    favs: store.get('nido-favs', []),
    compare: [],
    pin: null
  };

  /* ---------- Thème ---------- */
  var root = document.documentElement;
  var themeBtn = $('#themeToggle');
  function currentTheme() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function syncTheme() {
    var dark = currentTheme() === 'dark';
    themeBtn.setAttribute('aria-pressed', String(dark));
    themeBtn.setAttribute('aria-label', dark ? 'Activer le thème clair' : 'Activer le thème sombre');
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#14120f' : '#f5efe6');
  }
  themeBtn.addEventListener('click', function () {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('nido-theme', next); } catch (e) { /* stockage indisponible */ }
    syncTheme();
  });
  syncTheme();

  /* ---------- Menu mobile ---------- */
  var menuBtn = $('#menuBtn');
  var nav = $('#nav');
  function closeMenu() { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Ouvrir le menu'); }
  menuBtn.addEventListener('click', function () {
    var open = !nav.classList.contains('open');
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', closeMenu); });

  /* ---------- Toast ---------- */
  var toastEl = $('#toast');
  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2400);
  }

  /* ---------- Compteurs du hero ---------- */
  function animateCount(el, to, dur) {
    if (reduce) { el.textContent = to.toLocaleString('fr-FR'); return; }
    var t0 = null;
    function step(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(to * e).toLocaleString('fr-FR').replace(/ /g, ' ');
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  $$('.count').forEach(function (el) { animateCount(el, +el.getAttribute('data-to'), 1400); });
  $('#heroArtA').innerHTML = art(PROPS[0], true);
  $('#heroArtB').innerHTML = art(PROPS[1], true);

  /* ---------- Filtrage ---------- */
  function filtered() {
    var q = fold(state.query.trim());
    var list = PROPS.filter(function (p) {
      if (state.type !== 'all' && p.type !== state.type) return false;
      if (p.price > state.budget) return false;
      if (state.rooms && p.rooms < state.rooms) return false;
      if (state.favOnly && state.favs.indexOf(p.id) < 0) return false;
      if (q) {
        var hay = fold([p.title, p.type, p.district, p.street, p.tags.join(' ')].join(' '));
        var words = q.split(/\s+/);
        for (var i = 0; i < words.length; i++) if (hay.indexOf(words[i]) < 0) return false;
      }
      return true;
    });
    var sorters = {
      reco: function (a, b) { return a.reco - b.reco; },
      'price-asc': function (a, b) { return a.price - b.price; },
      'price-desc': function (a, b) { return b.price - a.price; },
      area: function (a, b) { return b.area - a.area; },
      ppsqm: function (a, b) { return a.price / a.area - b.price / b.area; }
    };
    return list.sort(sorters[state.sort]);
  }

  var grid = $('#grid');
  function card(p, i) {
    var fav = state.favs.indexOf(p.id) >= 0;
    var cmp = state.compare.indexOf(p.id) >= 0;
    return '<li class="card" data-id="' + p.id + '" style="--i:' + i + '">' +
      '<div class="card__media">' + art(p) +
        '<span class="card__type">' + p.type + '</span>' +
        '<button class="fav" type="button" data-fav="' + p.id + '" aria-pressed="' + fav + '" aria-label="' + (fav ? 'Retirer ' : 'Ajouter ') + p.title + (fav ? ' des favoris' : ' aux favoris') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z"/></svg></button>' +
      '</div>' +
      '<div class="card__body">' +
        '<p class="card__price">' + euro(p.price) + '<small>' + euro(p.price / p.area) + '/m²</small></p>' +
        '<h3 class="card__title"><button type="button" class="card__open" data-open="' + p.id + '">' + p.title + '</button></h3>' +
        '<p class="card__where">' + p.district + ' · ' + p.street + '</p>' +
        '<ul class="card__specs"><li>' + p.area + ' m²</li><li>' + p.rooms + ' pièce' + (p.rooms > 1 ? 's' : '') + '</li><li>' + p.beds + ' ch.</li><li class="dpe dpe--' + p.dpe + '">DPE ' + p.dpe + '</li></ul>' +
        '<label class="cmp-check"><input type="checkbox" data-cmp="' + p.id + '"' + (cmp ? ' checked' : '') + '> Comparer</label>' +
      '</div></li>';
  }

  function render() {
    var list = filtered();
    grid.innerHTML = list.map(card).join('');
    $('#resultCount').textContent = list.length + (list.length > 1 ? ' biens' : ' bien');
    $('#empty').hidden = list.length > 0;
    renderPins(list);
  }

  function setRadio(group, btn) {
    $$('[role="radio"]', group).forEach(function (b) { b.setAttribute('aria-checked', String(b === btn)); b.tabIndex = b === btn ? 0 : -1; });
  }
  function radioKeys(group, onPick) {
    group.addEventListener('keydown', function (e) {
      var items = $$('[role="radio"]', group);
      var i = items.indexOf(document.activeElement);
      if (i < 0) return;
      var n = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % items.length;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + items.length) % items.length;
      if (e.key === 'Home') n = 0;
      if (e.key === 'End') n = items.length - 1;
      if (n === null) return;
      e.preventDefault();
      items[n].focus();
      onPick(items[n]);
    });
    $$('[role="radio"]', group).forEach(function (b) {
      b.tabIndex = b.getAttribute('aria-checked') === 'true' ? 0 : -1;
      b.addEventListener('click', function () { onPick(b); });
    });
  }

  var typeChips = $('#typeChips');
  radioKeys(typeChips, function (b) { setRadio(typeChips, b); state.type = b.getAttribute('data-type'); render(); });

  var qInput = $('#query');
  qInput.addEventListener('input', function () { state.query = qInput.value; render(); });
  var budget = $('#budget');
  function syncBudget() { $('#budgetOut').textContent = euro(+budget.value); }
  budget.addEventListener('input', function () { state.budget = +budget.value; syncBudget(); render(); });
  $('#rooms').addEventListener('change', function (e) { state.rooms = +e.target.value; render(); });
  $('#sort').addEventListener('change', function (e) { state.sort = e.target.value; render(); });

  var favOnlyBtn = $('#favOnly');
  function setFavOnly(on) { state.favOnly = on; favOnlyBtn.setAttribute('aria-pressed', String(on)); render(); }
  favOnlyBtn.addEventListener('click', function () { setFavOnly(!state.favOnly); });
  $('#favFilterTop').addEventListener('click', function () {
    setFavOnly(true);
    var target = $('#biens');
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  function resetFilters() {
    state.query = ''; state.type = 'all'; state.budget = 1200000; state.rooms = 0; state.favOnly = false;
    qInput.value = ''; budget.value = 1200000; syncBudget(); $('#rooms').value = '0';
    favOnlyBtn.setAttribute('aria-pressed', 'false');
    setRadio(typeChips, $('[data-type="all"]', typeChips));
    render();
  }
  $('#resetFilters').addEventListener('click', resetFilters);

  $('#heroSearch').addEventListener('submit', function (e) {
    e.preventDefault();
    resetFilters();
    state.query = $('#heroQuery').value; qInput.value = state.query;
    var b = +$('#heroBudget').value;
    if (b) { state.budget = b; budget.value = b; syncBudget(); }
    render();
    $('#biens').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- Favoris ---------- */
  function syncFavCount(bump) {
    var el = $('#favCount');
    el.textContent = state.favs.length;
    el.classList.toggle('on', state.favs.length > 0);
    if (bump && !reduce) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
  }
  function toggleFav(id) {
    var i = state.favs.indexOf(id);
    if (i >= 0) state.favs.splice(i, 1); else state.favs.push(id);
    store.set('nido-favs', state.favs);
    syncFavCount(true);
    var p = byId(id);
    toast(i >= 0 ? p.title + ' retiré des favoris' : p.title + ' ajouté aux favoris');
    return i < 0;
  }
  syncFavCount(false);

  /* ---------- Comparateur ---------- */
  function syncCompare() {
    var bar = $('#compareBar');
    bar.hidden = state.compare.length === 0;
    $('#compareN').textContent = state.compare.length;
    $('#compareOpen').disabled = state.compare.length < 2;
    $$('[data-cmp]').forEach(function (c) { c.checked = state.compare.indexOf(c.getAttribute('data-cmp')) >= 0; });
  }
  function toggleCompare(id, on) {
    var i = state.compare.indexOf(id);
    if (on && i < 0) {
      if (state.compare.length >= 3) { toast('Trois biens maximum dans le comparatif'); syncCompare(); return; }
      state.compare.push(id);
    } else if (!on && i >= 0) state.compare.splice(i, 1);
    syncCompare();
  }
  $('#compareClear').addEventListener('click', function () { state.compare = []; syncCompare(); });
  $('#compareOpen').addEventListener('click', function () { openCompare(); });

  function openCompare() {
    var items = state.compare.map(byId);
    var rows = [
      ['Prix', function (p) { return p.price; }, euro, 'min'],
      ['Surface', function (p) { return p.area; }, function (v) { return v + ' m²'; }, 'max'],
      ['Prix au m²', function (p) { return p.price / p.area; }, euro, 'min'],
      ['Pièces', function (p) { return p.rooms; }, String, 'max'],
      ['Chambres', function (p) { return p.beds; }, String, 'max'],
      ['DPE', function (p) { return 'ABCDEFG'.indexOf(p.dpe); }, function (v) { return 'ABCDEFG'.charAt(v); }, 'min'],
      ['Construction', function (p) { return p.year; }, String, 'max']
    ];
    var h = '<div class="cmp__grid" style="--n:' + items.length + '"><div class="cmp__corner"></div>';
    items.forEach(function (p) {
      h += '<div class="cmp__head">' + art(p) + '<strong>' + p.title + '</strong><span>' + p.district + '</span></div>';
    });
    rows.forEach(function (r) {
      var vals = items.map(r[1]);
      var best = r[3] === 'min' ? Math.min.apply(null, vals) : Math.max.apply(null, vals);
      h += '<div class="cmp__label">' + r[0] + '</div>';
      vals.forEach(function (v) {
        var win = v === best && vals.filter(function (x) { return x === best; }).length < vals.length;
        h += '<div class="cmp__cell' + (win ? ' best' : '') + '">' + r[2](v) + (win ? '<span class="sr"> (meilleur)</span>' : '') + '</div>';
      });
    });
    h += '</div>';
    $('#cmpBody').innerHTML = h;
    openModal($('#cmpModal'));
  }

  /* ---------- Délégation sur la grille ---------- */
  grid.addEventListener('click', function (e) {
    var f = e.target.closest('[data-fav]');
    if (f) {
      var on = toggleFav(f.getAttribute('data-fav'));
      f.setAttribute('aria-pressed', String(on));
      var p = byId(f.getAttribute('data-fav'));
      f.setAttribute('aria-label', (on ? 'Retirer ' : 'Ajouter ') + p.title + (on ? ' des favoris' : ' aux favoris'));
      if (on && !reduce) { f.classList.remove('pop'); void f.offsetWidth; f.classList.add('pop'); }
      if (state.favOnly) render();
      return;
    }
    var o = e.target.closest('[data-open]');
    if (o) { openProp(o.getAttribute('data-open'), o); return; }
    var media = e.target.closest('.card__media');
    if (media) { var li = media.closest('.card'); openProp(li.getAttribute('data-id'), li.querySelector('.card__open')); }
  });
  grid.addEventListener('change', function (e) {
    var c = e.target.closest('[data-cmp]');
    if (c) toggleCompare(c.getAttribute('data-cmp'), c.checked);
  });

  /* ---------- Carte ---------- */
  var pins = $('#pins');
  function renderPins(list) {
    var ids = list.map(function (p) { return p.id; });
    if (state.pin && ids.indexOf(state.pin) < 0) { state.pin = null; renderMapCard(); }
    pins.innerHTML = list.map(function (p) {
      var k = Math.round(p.price / 1000);
      return '<button type="button" class="pin' + (state.pin === p.id ? ' active' : '') + '" data-pin="' + p.id + '" style="left:' + p.x + '%;top:' + p.y + '%" aria-pressed="' + (state.pin === p.id) + '" aria-label="' + p.title + ', ' + euro(p.price) + '"><span>' + (k >= 1000 ? (k / 1000).toFixed(2).replace('.', ',') + ' M€' : k + ' k€') + '</span></button>';
    }).join('');
    $('#pinCount').textContent = list.length;
  }
  function renderMapCard() {
    var mc = $('#mapCard');
    if (!state.pin) { mc.innerHTML = '<p class="map-card__hint">Sélectionnez un repère sur la carte.</p>'; mc.classList.remove('on'); return; }
    var p = byId(state.pin);
    mc.innerHTML = '<div class="map-card__media">' + art(p) + '</div>' +
      '<div class="map-card__body"><p class="map-card__district">' + p.district + '</p><h3>' + p.title + '</h3>' +
      '<p class="map-card__price">' + euro(p.price) + '</p>' +
      '<ul class="card__specs"><li>' + p.area + ' m²</li><li>' + p.rooms + ' pièces</li><li class="dpe dpe--' + p.dpe + '">DPE ' + p.dpe + '</li></ul>' +
      '<button class="btn btn--accent btn--sm" type="button" data-open-map="' + p.id + '">Voir le bien</button></div>';
    mc.classList.remove('on'); void mc.offsetWidth; mc.classList.add('on');
  }
  pins.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pin]');
    if (!b) return;
    state.pin = b.getAttribute('data-pin');
    $$('.pin', pins).forEach(function (x) { var on = x === b; x.classList.toggle('active', on); x.setAttribute('aria-pressed', String(on)); });
    renderMapCard();
  });
  $('#mapCard').addEventListener('click', function (e) {
    var b = e.target.closest('[data-open-map]');
    if (b) openProp(b.getAttribute('data-open-map'), b);
  });

  /* ---------- Modales ---------- */
  var lastFocus = null;
  var openM = null;
  function focusables(el) {
    return $$('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])', el).filter(function (x) { return x.offsetParent !== null; });
  }
  function openModal(m, from) {
    if (openM) closeModal(openM, true);
    lastFocus = from || document.activeElement;
    m.hidden = false;
    document.body.classList.add('locked');
    requestAnimationFrame(function () { m.classList.add('open'); });
    openM = m;
    var f = focusables($('.modal__panel', m));
    (f[0] || $('.modal__panel', m)).focus();
  }
  function closeModal(m, silent) {
    m.classList.remove('open');
    m.hidden = true;
    document.body.classList.remove('locked');
    openM = null;
    if (!silent && lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }
  $$('.modal').forEach(function (m) {
    m.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) closeModal(m); });
  });
  document.addEventListener('keydown', function (e) {
    if (!openM) return;
    if (e.key === 'Escape') { e.preventDefault(); closeModal(openM); return; }
    if (e.key === 'Tab') {
      var f = focusables($('.modal__panel', openM));
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  function openProp(id, from) {
    var p = byId(id);
    var fav = state.favs.indexOf(id) >= 0;
    $('#pmBody').innerHTML =
      '<div class="pm__media">' + art(p, true) + '<span class="card__type">' + p.type + '</span></div>' +
      '<div class="pm__body">' +
        '<p class="eyebrow">' + p.district + ' · ' + p.street + '</p>' +
        '<h2 id="pmTitle">' + p.title + '</h2>' +
        '<p class="pm__price">' + euro(p.price) + ' <small>' + euro(p.price / p.area) + '/m²</small></p>' +
        '<ul class="pm__facts"><li><strong>' + p.area + ' m²</strong>Surface</li><li><strong>' + p.rooms + '</strong>Pièces</li><li><strong>' + p.beds + '</strong>Chambres</li><li><strong>' + p.year + '</strong>Construction</li></ul>' +
        '<p class="pm__desc">' + p.desc + '</p>' +
        '<ul class="pm__tags">' + p.tags.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' +
        '<div class="pm__energy" aria-label="Diagnostic de performance énergétique : ' + p.dpe + '">' + 'ABCDEFG'.split('').map(function (l) { return '<span class="e e--' + l + (l === p.dpe ? ' on' : '') + '">' + l + '</span>'; }).join('') + '</div>' +
        '<div class="pm__actions">' +
          '<button class="btn btn--accent" type="button" data-visit="' + id + '">Planifier une visite</button>' +
          '<button class="btn btn--ghost" type="button" data-sim="' + id + '">Simuler le crédit</button>' +
          '<button class="btn btn--ghost" type="button" data-pmfav="' + id + '" aria-pressed="' + fav + '">' + (fav ? '♥ Dans mes favoris' : '♡ Ajouter aux favoris') + '</button>' +
        '</div>' +
      '</div>';
    openModal($('#propModal'), from);
  }
  $('#pmBody').addEventListener('click', function (e) {
    var v = e.target.closest('[data-visit]');
    var s = e.target.closest('[data-sim]');
    var f = e.target.closest('[data-pmfav]');
    if (v) {
      $('#vProp').value = v.getAttribute('data-visit');
      closeModal($('#propModal'), true);
      $('#visite').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      toast('Bien sélectionné : choisissez un créneau');
    } else if (s) {
      var p = byId(s.getAttribute('data-sim'));
      $('#cPrice').value = p.price;
      cDown.value = Math.min(+cDown.max, Math.round(p.price * 0.15 / 5000) * 5000);
      calc();
      closeModal($('#propModal'), true);
      $('#simulateur').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    } else if (f) {
      var on = toggleFav(f.getAttribute('data-pmfav'));
      f.setAttribute('aria-pressed', String(on));
      f.textContent = on ? '♥ Dans mes favoris' : '♡ Ajouter aux favoris';
      render();
    }
  });

  /* ---------- Simulateur de crédit ---------- */
  var cPrice = $('#cPrice'), cDown = $('#cDown'), cRate = $('#cRate'), cYears = $('#cYears');
  var years = 20;
  var rolling = { monthly: 0 };
  function roll(el, key, to) {
    var from = rolling[key];
    rolling[key] = to;
    if (reduce) { el.textContent = Math.round(to).toLocaleString('fr-FR').replace(/ /g, ' '); return; }
    var t0 = null;
    function step(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / 600);
      var e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (to - from) * e).toLocaleString('fr-FR').replace(/ /g, ' ');
      if (k < 1 && rolling[key] === to) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function calc() {
    var price = Math.max(0, +cPrice.value || 0);
    var down = Math.min(+cDown.value, price);
    var loan = Math.max(0, price - down);
    var r = +cRate.value / 100 / 12;
    var n = years * 12;
    var m = loan === 0 ? 0 : (r === 0 ? loan / n : loan * r / (1 - Math.pow(1 + r, -n)));
    var interest = Math.max(0, m * n - loan);
    $('#cDownOut').textContent = euro(down);
    $('#cRateOut').textContent = (+cRate.value).toFixed(2).replace('.', ',') + ' %';
    roll($('#monthly'), 'monthly', m);
    $('#loanAmt').textContent = euro(loan);
    $('#interest').textContent = euro(interest);
    $('#income').textContent = euro(m / 0.35) + '/mois';
    var share = loan + interest > 0 ? loan / (loan + interest) * 100 : 0;
    $('#donutVal').setAttribute('stroke-dasharray', share.toFixed(2) + ' ' + (100 - share).toFixed(2));
    var bars = $('#bars');
    var h = '';
    for (var y = 0; y <= years; y++) {
      var k = y * 12;
      var rem = loan === 0 ? 0 : (r === 0 ? loan * (1 - k / n) : loan * (Math.pow(1 + r, n) - Math.pow(1 + r, k)) / (Math.pow(1 + r, n) - 1));
      var pct = loan ? rem / loan * 100 : 0;
      h += '<span class="bar" style="--h:' + pct.toFixed(1) + '%;--d:' + (y * 18) + 'ms" title="Année ' + y + ' : ' + euro(rem) + '"></span>';
    }
    bars.innerHTML = h;
    bars.setAttribute('aria-label', 'Capital restant dû sur ' + years + ' ans, de ' + euro(loan) + ' à 0 €');
    var cp = cPrice.closest('.field');
    cp.classList.toggle('invalid', price < 50000);
  }
  [cPrice, cDown, cRate].forEach(function (el) { el.addEventListener('input', calc); });
  radioKeys(cYears, function (b) { setRadio(cYears, b); years = +b.getAttribute('data-years'); calc(); });

  /* ---------- Visites ---------- */
  var DAYS = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
  var MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  var SLOTS = ['09:30', '11:00', '14:00', '15:30', '17:00', '18:30'];
  var visit = { day: null, slot: null };
  var daysEl = $('#days'), slotsEl = $('#slots');
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var dayList = [];
  for (var d = 1; dayList.length < 10; d++) {
    var dt = new Date(today.getTime() + d * 864e5);
    if (dt.getDay() !== 0) dayList.push(dt);
  }
  daysEl.innerHTML = dayList.map(function (dt, i) {
    return '<button type="button" role="radio" aria-checked="false" data-day="' + i + '" aria-label="' + DAYS[dt.getDay()] + ' ' + dt.getDate() + ' ' + MONTHS[dt.getMonth()] + '"><small>' + DAYS[dt.getDay()] + '</small><strong>' + dt.getDate() + '</strong><small>' + MONTHS[dt.getMonth()] + '</small></button>';
  }).join('');
  function busy(dayIdx, slotIdx) { return (dayIdx * 7 + slotIdx * 3) % 5 === 0; }
  function renderSlots() {
    if (visit.day === null) { slotsEl.innerHTML = '<p class="slots__hint">Choisissez d\'abord un jour.</p>'; return; }
    slotsEl.innerHTML = SLOTS.map(function (s, i) {
      var b = busy(visit.day, i);
      return '<button type="button" role="radio" aria-checked="' + (visit.slot === s) + '" data-slot="' + s + '"' + (b ? ' disabled aria-label="' + s + ', complet"' : '') + '>' + s + (b ? '<small>complet</small>' : '') + '</button>';
    }).join('');
  }
  function summary() {
    var el = $('#visitSummary');
    if (visit.day === null) { el.textContent = 'Aucun créneau choisi.'; el.classList.remove('on'); return; }
    var dt = dayList[visit.day];
    el.textContent = 'Visite le ' + DAYS[dt.getDay()].replace('.', '') + ' ' + dt.getDate() + ' ' + MONTHS[dt.getMonth()] + (visit.slot ? ' à ' + visit.slot.replace(':', ' h ') : ' — choisissez un créneau');
    el.classList.toggle('on', !!visit.slot);
  }
  daysEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-day]');
    if (!b) return;
    pickDay(b);
  });
  function pickDay(b) {
    $$('[data-day]', daysEl).forEach(function (x) { x.setAttribute('aria-checked', String(x === b)); x.tabIndex = x === b ? 0 : -1; });
    visit.day = +b.getAttribute('data-day');
    visit.slot = null;
    renderSlots(); summary();
  }
  daysEl.addEventListener('keydown', function (e) {
    var items = $$('[data-day]', daysEl);
    var i = items.indexOf(document.activeElement);
    if (i < 0) return;
    var n = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = Math.min(items.length - 1, i + 1);
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = Math.max(0, i - 1);
    if (n === null) return;
    e.preventDefault(); items[n].focus(); pickDay(items[n]);
  });
  slotsEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-slot]');
    if (!b || b.disabled) return;
    visit.slot = b.getAttribute('data-slot');
    $$('[data-slot]', slotsEl).forEach(function (x) { x.setAttribute('aria-checked', String(x === b)); });
    $('#vSlotErr').textContent = '';
    summary();
  });
  renderSlots();
  $('#vProp').innerHTML += PROPS.map(function (p) { return '<option value="' + p.id + '">' + p.title + ' — ' + euro(p.price) + '</option>'; }).join('');

  var vf = $('#visitForm');
  function setErr(input, msg) {
    var err = $('#' + input.id + 'Err');
    err.textContent = msg;
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    var f = input.closest('.field');
    if (f) f.classList.toggle('invalid', !!msg);
    return !msg;
  }
  function validate() {
    var ok = true;
    var name = $('#vName'), email = $('#vEmail'), phone = $('#vPhone'), prop = $('#vProp'), consent = $('#vConsent');
    ok = setErr(prop, prop.value ? '' : 'Choisissez le bien à visiter.') && ok;
    ok = setErr(name, name.value.trim().length >= 2 ? '' : 'Indiquez votre nom (2 caractères minimum).') && ok;
    var digits = phone.value.replace(/[\s.\-]/g, '');
    ok = setErr(phone, /^(\+33|0)[1-9]\d{8}$/.test(digits) ? '' : 'Numéro invalide (ex. 06 12 34 56 78).') && ok;
    ok = setErr(email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()) ? '' : 'Adresse e-mail invalide.') && ok;
    ok = setErr(consent, consent.checked ? '' : 'Cochez la case pour être recontacté.') && ok;
    var slotOk = visit.day !== null && !!visit.slot;
    $('#vSlotErr').textContent = slotOk ? '' : 'Choisissez un jour et un créneau.';
    return ok && slotOk;
  }
  vf.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) {
      var first = $('[aria-invalid="true"]', vf);
      if (first) first.focus(); else if (visit.day === null) $$('[data-day]', daysEl)[0].focus();
      return;
    }
    var p = byId($('#vProp').value);
    var dt = dayList[visit.day];
    $('#okText').textContent = $('#vName').value.trim().split(' ')[0] + ', votre visite de « ' + p.title + ' » est prévue le ' + DAYS[dt.getDay()].replace('.', '') + ' ' + dt.getDate() + ' ' + MONTHS[dt.getMonth()] + ' à ' + visit.slot.replace(':', ' h ') + '. Un conseiller vous accueillera sur place.';
    var ref = 'NID-' + String(dt.getDate()).padStart(2, '0') + visit.slot.replace(':', '') + '-' + p.id.slice(1).padStart(2, '0');
    $('#okRef').textContent = ref;
    openModal($('#okModal'));
    vf.reset();
    $$('.field', vf).forEach(function (f) { f.classList.remove('invalid'); });
    $$('[aria-invalid]', vf).forEach(function (x) { x.removeAttribute('aria-invalid'); });
    visit.day = null; visit.slot = null;
    $$('[data-day]', daysEl).forEach(function (x) { x.setAttribute('aria-checked', 'false'); });
    renderSlots(); summary();
  });
  ['vName', 'vEmail', 'vPhone', 'vProp', 'vConsent'].forEach(function (id) {
    var el = $('#' + id);
    el.addEventListener(el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'blur', function () {
      if (el.getAttribute('aria-invalid') === 'true') validate();
    });
  });

  /* ---------- Apparition au défilement ---------- */
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    $$('.section').forEach(function (s) { s.classList.add('reveal'); io.observe(s); });
  }

  render();
  calc();
  syncCompare();
})();
