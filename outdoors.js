/* v4 — outdoor identity and a journal ready for verified photos and routes. */
Object.assign(words, {
  outdoorsNav: p('Montanhismo', 'Outdoors'),
  outdoorsHero: p(
    'Fora da tecnologia: trilhas e montanhismo',
    'Beyond technology: hiking and mountaineering',
  ),
  personal: p('PESSOAL', 'PERSONAL'),
  outdoorsTitle: p(
    'Além do código<span class="accent">.</span>',
    'Beyond the code<span class="accent">.</span>',
  ),
  outdoorsHead: p(
    'Trilhas e montanhismo fazem parte de quem sou, além da tecnologia.',
    'Hiking and mountaineering are part of who I am beyond technology.',
  ),
  outdoorsHeading: p('Trilhas e montanhismo', 'Hiking and mountaineering'),
  outdoorsText: p(
    'Sou trilheiro e pratico montanhismo. Fora das telas, gosto de explorar a natureza, descobrir novos caminhos e enfrentar os desafios de cada subida.',
    'I enjoy hiking and mountaineering. Away from screens, I like exploring nature, discovering new paths and facing the challenges of each ascent.',
  ),
  outdoorsConnection: p(
    'Em tecnologia e na montanha, valorizo a preparação, a curiosidade e o aprendizado que vem de cada percurso.',
    'In technology and in the mountains, I value preparation, curiosity and the learning that comes with each journey.',
  ),
  terrainLabel: p('Relevo conceitual', 'Conceptual terrain'),
  terrainCaption: p('Explorar · Aprender · Evoluir', 'Explore · Learn · Grow'),
  journalTitle: p('Diário de montanha', 'Mountain journal'),
  journalIntro: p(
    'Registros pessoais de trilhas, paisagens e expedições.',
    'Personal records of hikes, landscapes and expeditions.',
  ),
  journalEmpty: p('Registros em breve', 'Records coming soon'),
  journalEmptyDescription: p(
    'As minhas fotografias, trilhas, rotas e altitudes reais serão adicionadas aqui.',
    'My own photos, trails, routes and verified elevations will be added here.',
  ),
});
Object.assign(paths, {
  mountain: '<path d="m2 19 7-12 4 7 3-5 6 10H2Z"/><path d="m6 12 3 2 2-2"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6 6-2Z"/>',
  camera:
    '<rect x="3" y="6" width="18" height="15" rx="2"/><path d="M8 6 9.5 3h5L16 6"/><circle cx="12" cy="13.5" r="4"/>',
});
function outdoorsIcons() {
  document
    .querySelectorAll('[data-symbol="mountain"],[data-symbol="compass"],[data-symbol="camera"]')
    .forEach((e) => (e.innerHTML = svgIcon(e.dataset.symbol)));
}
outdoorsIcons();
const safeLocalPhoto = (v) =>
  typeof v === 'string' && /^assets\/trails\/[\w.-]+\.(?:webp|jpe?g|png)$/i.test(v) ? v : null;
const safeRoute = (v) => {
  try {
    const u = new URL(v);
    return u.protocol === 'https:' ? u.href : null;
  } catch {
    return null;
  }
};
const numeric = (v) => typeof v === 'number' && Number.isFinite(v) && v >= 0;
let trailData = [];
function renderTrailJournal() {
  const journal = el('trailJournal');
  if (!trailData.length) {
    journal.innerHTML =
      '<div class="journal-empty panel"><div class="journal-icon" data-symbol="camera"></div><div><h3>' +
      t(words.journalEmpty) +
      '</h3><p>' +
      t(words.journalEmptyDescription) +
      '</p></div></div>';
    outdoorsIcons();
    return;
  }
  const number = (n) =>
    n.toLocaleString(lang === 'pt' ? 'pt-BR' : 'en-US', { maximumFractionDigits: 2 });
  const textValue = (v) =>
    typeof v === 'string' ? v : v && typeof v === 'object' ? v[lang] || v.pt || v.en || '' : '';
  journal.innerHTML = trailData
    .map((x) => {
      const photo = safeLocalPhoto(x.photo),
        route = safeRoute(x.routeUrl);
      const metric = (v, suffix, label) =>
        numeric(v)
          ? '<span class="trail-metric"><b>' +
            number(v) +
            ' ' +
            suffix +
            '</b><small>' +
            t(label) +
            '</small></span>'
          : '';
      return (
        '<article class="trail-record panel">' +
        (photo
          ? '<img src="' +
            escapeHtml(photo) +
            '" alt="' +
            escapeHtml(textValue(x.photoAlt) || textValue(x.name)) +
            '" loading="lazy">'
          : '') +
        '<div class="trail-record-body"><h3>' +
        escapeHtml(textValue(x.name)) +
        '</h3>' +
        (x.location
          ? '<p class="trail-location">' + escapeHtml(textValue(x.location)) + '</p>'
          : '') +
        (x.description ? '<p>' + escapeHtml(textValue(x.description)) + '</p>' : '') +
        '<div class="trail-metrics">' +
        metric(x.distanceKm, 'km', p('Distância', 'Distance')) +
        metric(x.elevationM, 'm', p('Altitude', 'Elevation')) +
        metric(x.ascentM, 'm', p('Ganho de elevação', 'Elevation gain')) +
        '</div>' +
        (route
          ? '<a class="secondary" href="' +
            escapeHtml(route) +
            '" target="_blank" rel="noopener noreferrer">' +
            t(p('Ver rota no mapa', 'View route on map')) +
            '</a>'
          : '') +
        '</div></article>'
      );
    })
    .join('');
}
const beforeOutdoorsRender = render;
render = function () {
  beforeOutdoorsRender();
  renderTrailJournal();
  outdoorsIcons();
};
fetch('trails.json')
  .then((r) => (r.ok ? r.json() : Promise.reject(Error('unavailable'))))
  .then((x) => {
    if (Array.isArray(x.trails)) {
      trailData = x.trails.filter((x) => x && x.name);
      renderTrailJournal();
    }
  })
  .catch(() => {});
render();
