import '@fontsource-variable/space-grotesk';
import '@fontsource/ibm-plex-mono/400.css';
import './style.css';
import { AtlasScene } from './scene.js';
import { CATEGORIES, category, makeIndex, searchNodes, filterGraph, escapeHTML as e } from './catalog.mjs';

import { locales, chooseLocale, translator, preferenceKey, schemaKey } from './i18n.mjs';

const $ = selector => document.querySelector(selector);
let savedLocale;
try { savedLocale = localStorage.getItem(preferenceKey); } catch { /* Private browsing. */ }
let locale = chooseLocale(new URL(location.href).searchParams.get('lang'), savedLocale, ...navigator.languages);
let tr = translator(locale);
const t = (key, args) => tr.text(key, args);
const msg = (key, args) => `<span data-msg="${e(key)}"${args ? ` data-args="${e(JSON.stringify(args))}"` : ''}>${e(t(key, args))}</span>`;
function bind(el, key, args) {
  el.dataset.msg = key;
  if (args) el.dataset.args = JSON.stringify(args); else delete el.dataset.args;
  el.textContent = t(key, args);
}
function literal(el, value) { delete el.dataset.msg; delete el.dataset.args; el.textContent = value; }
const num = n => msg('number', { n });
const statusKeys = { accepted: 'accepted', draft: 'draft', archived: 'archivedStatus', rejected: 'rejected',
  running: 'running', queued: 'queued', failed: 'failed', completed: 'complete', complete: 'complete' };
const schemaLabel = value => {
  const key = schemaKey(value);
  return key ? `<span title="${e(value)}" data-msg="${key}">${e(t(key))}</span>` : e(value === 'ipa' ? 'IPA' : value);
};
const statusLabel = status => Object.hasOwn(statusKeys, status) ? msg(statusKeys[status]) : e(status);
const state = { graph: null, index: null, selected: null, focus: false, depth: 1,
  categories: new Set(Object.keys(CATEGORIES)), drafts: true, archived: false,
  assertions: false, isolated: true, bookOnly: false, language: '', paused: false };
let scene, view, worker, generation = 0, detailAbort, fitAfterLayout = true;

$('#app').innerHTML = `
  <header class="masthead">
    <a class="brand" href="/" data-aria="atlas"><span class="brand-mark">LA<span></span></span><span><b data-msg="atlas"></b><small data-msg="terminal"></small></span></a>
    <div class="edition"><span class="live-dot"></span> <span data-msg="collection"></span> <i>/</i> <span id="snapshot-date" data-msg="connecting"></span></div>
    <div class="header-actions"><label class="ui-language"><span aria-hidden="true">◎</span><select id="ui-language" data-aria="ui" data-title="ui">${Object.entries(locales).map(([id, name]) => `<option lang="${id}" dir="auto" value="${id}">${e(name)}</option>`).join('')}</select></label><button id="mobile-filters" class="mobile-only" data-msg="explore"></button><button id="reload" class="quiet-button" data-aria="reload" data-title="reload">${msg('reload')} <span aria-hidden="true">&#8635;</span></button></div>
  </header>
  <main class="workspace">
    <aside class="navigation panel" id="navigation">
      <div class="eyebrow">01 / ${msg('find')}</div>
      <h1 data-msg="headline"></h1>
      <p class="intro" data-msg="intro"></p>
      <label class="search-box"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><input id="search" type="search" data-placeholder="search" autocomplete="off" data-aria="search"><kbd>/</kbd></label>
      <div id="search-results" class="search-results" aria-live="polite"></div>
      <div class="section-heading"><h2 data-msg="layers"></h2><button id="all-layers" class="text-button" data-msg="allNone"></button></div>
      <div id="layers" class="layers"></div>
      <label class="language-select"><span data-msg="recordLang"></span><select id="language"><option value="" data-msg="every"></option></select></label>
      <div class="section-heading"><h2 data-msg="visibility"></h2><span class="mini-label" data-msg="rawGraph"></span></div>
      <div class="switches">
        <label><input id="drafts" type="checkbox" checked><span data-msg="drafts"></span></label>
        <label><input id="isolated" type="checkbox" checked><span data-msg="isolated"></span></label>
        <label><input id="assertions" type="checkbox"><span data-msg="assertions"></span></label>
        <label><input id="archived" type="checkbox"><span data-msg="archived"></span></label>
        <label><input id="book-only" type="checkbox"><span data-msg="bookOnly"></span></label>
      </div>
      <div class="collection-note"><span class="small-orbit" aria-hidden="true"></span><div><strong data-msg="yourBooks"></strong><p data-msg="snapshotNote"></p></div></div>
      <button id="hide-filters" class="mobile-only quiet-button" data-msg="back"></button>
    </aside>
    <section class="stage" id="stage" data-aria="atlas">
      <div class="stage-atmosphere" aria-hidden="true"></div>
      <div class="stage-heading"><div><span class="eyebrow" id="view-caption">02 / ${msg('full')}</span><h2 id="view-title" data-msg="viewTitle"></h2></div><span class="dimension-badge" data-msg="spatial"></span></div>
      <div class="layout-state"><span id="layout-message" data-msg="opening"></span><span id="layout-percent"></span><div><i id="layout-progress"></i></div></div>
      <div id="empty" class="empty-state" hidden><h2 data-msg="noRecords"></h2><p data-msg="tryFilters"></p><button id="reset-filters" class="primary-button" data-msg="reset"></button></div>
      <div id="error" class="error-state" hidden><span class="eyebrow" data-msg="snapshot"></span><p id="error-message"></p><code>npm run sync</code><button id="retry" class="primary-button" data-msg="retry"></button></div>
      <div class="view-controls"><div class="segmented" data-aria="dimensions"><button id="mode-3d" class="active" aria-pressed="true">3D</button><button id="mode-2d" aria-pressed="false">2D</button></div><button id="fit" data-title="fit">${msg('fit')} <kbd>F</kbd></button><button id="orbit" aria-pressed="false" data-msg="orbit"></button><button id="pause" aria-pressed="false" data-msg="pause"></button></div>
      <div class="canvas-hint" data-msg="hint"></div>
    </section>
    <aside class="inspector panel" id="inspector">
      <div class="inspector-heading"><span class="eyebrow">03 / ${msg('inspect')}</span><button id="close-inspector" class="icon-button" data-title="clear" data-aria="clear">&#215;</button></div>
      <div id="inspector-content"></div>
    </aside>
  </main>
  <footer class="statusbar"><div><span class="live-dot"></span><strong id="node-count">0</strong> <span data-msg="nodes"></span><i>/</i><strong id="edge-count">0</strong><span data-msg="links"></span><span id="hidden-count"></span></div><div class="runtime-status"><span id="fps">WEBGL</span><i>/</i><span data-msg="readonly"></span><button id="export" data-title="export">${msg('export')} &#8599;</button></div></footer>`;

function refreshLocale() {
  document.documentElement.lang = locale;
  document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  document.title = t('atlas') + ' / ' + t('terminal');
  $('#ui-language').value = locale;
  for (const el of document.querySelectorAll('[data-msg]'))
    el.textContent = t(el.dataset.msg, JSON.parse(el.dataset.args || '{}'));
  for (const [attr, property] of [['data-aria', 'aria-label'], ['data-title', 'title'], ['data-placeholder', 'placeholder']])
    for (const el of document.querySelectorAll('[' + attr + ']')) el.setAttribute(property, t(el.getAttribute(attr)));
  for (const option of $('#language').options)
    if (option.value) {
      const name = tr.languageName(option.value);
      option.textContent = name === option.value ? name : name + ' (' + option.value + ')';
    }
  scene?.refreshBadgeText();
  if (state.graph) {
    const meta = state.graph.meta;
    literal($('#snapshot-date'), tr.date(meta.copiedAt));
    $('#snapshot-date').title = t('snapshot') + ': ' + meta.file + '\nSHA-256: ' + (meta.sha256 || '—');
  }
}
$('#ui-language').onchange = event => {
  locale = chooseLocale(event.target.value); tr = translator(locale);
  try { localStorage.setItem(preferenceKey, locale); } catch { /* Storage can be disabled. */ }
  const url = new URL(location.href); url.searchParams.set('lang', locale);
  history.replaceState(null, '', url);
  refreshLocale();
};

function welcome() {
  const suggestions = state.graph?.nodes.filter(n => n.type === 'term' && n.status === 'accepted' && n.language === 'en')
    .sort((a, b) => b.degree - a.degree).slice(0, 4) || [];
  $('#inspector-content').innerHTML = `<div class="welcome"><div class="orbit-art" aria-hidden="true"><i></i><i></i><i></i><b></b><span></span></div><h2 data-msg="welcome">${t('welcome')}</h2><p data-msg="welcomeHint">${t('welcomeHint')}</p><div class="section-heading"><h3 data-msg="suggest">${t('suggest')}</h3></div><div class="suggestions">${suggestions.map(n => `<button data-node="${e(n.id)}"><span>${e(n.label)}</span><small>${msg('linkCount', { n: n.degree })} &#8599;</small></button>`).join('')}</div><div class="reading-guide"><h3 data-msg="guide">${t('guide')}</h3><p data-msg="colors">${t('colors')}</p><p data-msg="lone">${t('lone')}</p></div></div>`;
}

function updateView({ fit = false } = {}) {
  if (!state.graph || !scene) return;
  view = filterGraph(state.graph, state.index, state);
  scene.setVisible(view); scene.setSelected(state.selected);
  bind($('#node-count'), 'number', { n: view.nodes.length }); bind($('#edge-count'), 'number', { n: view.links.length });
  bind($('#hidden-count'), 'hidden', { n: state.graph.nodes.length - view.nodes.length });
  $('#empty').hidden = view.nodes.length > 0;
  $('#view-caption').innerHTML = '02 / ' + (state.focus ? msg('depthN', { n: state.depth }) : msg('full'));
  const subject = state.focus && state.index.nodes.get(state.selected);
  if (subject) literal($('#view-title'), subject.label); else bind($('#view-title'), state.focus ? 'neighborhood' : 'viewTitle');
  if (fit) scene.fit();
}

function renderSearch() {
  const results = state.graph ? searchNodes(state.graph.nodes, $('#search').value) : [];
  $('#search-results').innerHTML = results.map(n => `<button class="search-hit" data-node="${e(n.id)}" style="--node-color:${CATEGORIES[category(n)].color}"><i></i><span><strong>${e(n.label)}</strong><small>${n.language ? e(n.language) : schemaLabel(n.type)} / ${schemaLabel(n.kind || n.type)} / ${statusLabel(n.status)}</small></span><b>${num(n.degree)}</b></button>`).join('');
  if ($('#search').value && !results.length && state.graph) $('#search-results').innerHTML = msg('noMatch');
}

function resetFilters() {
  state.categories = new Set(Object.keys(CATEGORIES)); state.language = ''; state.focus = false;
  state.drafts = true; state.isolated = true; state.assertions = false; state.archived = false; state.bookOnly = false;
  $('#language').value = '';
  for (const [id, key] of [['drafts', 'drafts'], ['isolated', 'isolated'], ['assertions', 'assertions'], ['archived', 'archived'], ['book-only', 'bookOnly']]) $('#' + id).checked = state[key];
  document.querySelectorAll('[data-layer]').forEach(button => { button.classList.add('active'); button.setAttribute('aria-pressed', 'true'); });
  updateView({ fit: true });
}

function showError(key) { $('#error').hidden = false; bind($('#error-message'), key); bind($('#layout-message'), 'offline'); }

async function loadGraph() {
  $('#error').hidden = true; $('#reload').disabled = true;
  try {
    const response = await fetch('/api/network'); const graph = await response.json();
    if (!response.ok) throw new Error(graph.error || 'Could not open the local snapshot.');
    if (!scene) scene = new AtlasScene($('#stage'), {
      onSelect: selectNode, onError: () => showError('graphicsError'),
      badgeText: n => n.language || (schemaKey(n.kind || n.type) ? t(schemaKey(n.kind || n.type)) : (n.kind || n.type)),
      onStats: ({ fps, drawCalls }) => { bind($('#fps'), 'stats', { fps, calls: drawCalls }); },
    });
    state.graph = graph; state.index = makeIndex(graph); state.selected = null; state.focus = false;
    scene.setGraph(graph);
    const counts = new Map(); graph.nodes.forEach(n => counts.set(category(n), (counts.get(category(n)) || 0) + 1));
    $('#layers').innerHTML = Object.entries(CATEGORIES).map(([key, value]) => `<button data-layer="${key}" class="layer ${state.categories.has(key) ? 'active' : ''}" aria-pressed="${state.categories.has(key)}" style="--node-color:${value.color}"><i></i><span data-msg="${key}">${t(key)}</span><small>${num(counts.get(key) || 0)}</small><b>+</b></button>`).join('');
    const languages = [...new Set(graph.nodes.map(n => n.language).filter(Boolean))].sort();
    $('#language').innerHTML = '<option value="" data-msg="every"></option>' + languages.map(l => `<option value="${e(l)}">${e(l)}</option>`).join('');
    $('#language').value = state.language;
    refreshLocale();
    welcome(); updateView({ fit: true }); renderSearch();
    worker?.terminate(); worker = new Worker(new URL('./layout.worker.js', import.meta.url), { type: 'module' });
    generation++; fitAfterLayout = true; state.paused = false;
    bind($('#pause'), 'pause'); $('#pause').setAttribute('aria-pressed', 'false');
    worker.onmessage = ({ data }) => {
      if (data.generation !== generation) return;
      scene.setPositions(data.positions);
      bind($('#layout-message'), data.done ? 'settled' : 'laying');
      bind($('#layout-percent'), 'percent', { n: Math.min(100, Math.round(data.progress * 100)) });
      $('#layout-progress').style.width = `${Math.min(100, data.progress * 100)}%`;
      if (data.done && fitAfterLayout) { scene.fit(); fitAfterLayout = false; }
    };
    worker.onerror = () => { bind($('#layout-message'), 'workerError'); };
    worker.postMessage({ type: 'layout', generation, nodes: graph.nodes.map(n => ({ id: n.id })),
      links: graph.links.filter(l => l.status === 'accepted' && l.materialized).map(l => ({ source: l.source, target: l.target })) });
  } catch (error) { showError(/webgl|graphics/i.test(error.message) ? 'graphicsError' : 'unavailable'); }
  finally { $('#reload').disabled = false; }
}

async function selectNode(id) {
  const node = state.index?.nodes.get(id); if (!node) return;
  fitAfterLayout = false; state.selected = id;
  state.categories.add(category(node));
  if (node.status === 'draft') { state.drafts = true; $('#drafts').checked = true; }
  if (['archived', 'rejected'].includes(node.status)) { state.archived = true; $('#archived').checked = true; }
  if (state.language && state.language !== node.language) { state.language = ''; $('#language').value = ''; }
  const layer = document.querySelector(`[data-layer="${category(node)}"]`); layer?.classList.add('active'); layer?.setAttribute('aria-pressed', 'true');
  $('#navigation').classList.remove('open'); $('#inspector').classList.add('open');
  updateView(); scene.focus(id);
  $('#inspector-content').innerHTML = `<div class="node-identity"><span class="node-type" style="--node-color:${CATEGORIES[category(node)].color}">${schemaLabel(node.kind || node.type)}</span><h2>${e(node.label)}</h2><p data-msg="openingRecord">${t('openingRecord')}</p></div>`;
  detailAbort?.abort(); detailAbort = new AbortController();
  try {
    const response = await fetch('/api/node/' + encodeURIComponent(id), { signal: detailAbort.signal });
    const detail = await response.json(); if (!response.ok) throw new Error(detail.error);
    if (state.selected !== id) return;
    renderDetail(detail);
  } catch (error) { if (error.name !== 'AbortError') $('#inspector-content').insertAdjacentHTML('beforeend', msg('recordError')); }
}

function renderDetail(detail) {
  const { node, record, relationships, evidence, jobs, origin } = detail;
  const active = relationships.filter(l => !['archived', 'rejected'].includes(l.status));
  const meaning = record.definition || record.meaning || record.description || record.summary || node.meaning || '';
  const hasMissingHistory = origin?.history_outcome === 'no-safe-history';
  const omitted = origin?.omitted_steps || [];
  const failures = jobs.filter(j => j.status === 'failed');
  const pending = jobs.filter(j => ['queued', 'running'].includes(j.status));
  $('#inspector-content').innerHTML = `
    <div class="node-identity"><div class="node-badges"><span class="node-type" style="--node-color:${CATEGORIES[category(node)].color}">${schemaLabel(node.kind || node.type)}</span><span>${node.language ? e(node.language) : msg('unknown')}</span><span class="status-tag">${statusLabel(node.status)}</span></div><h2 dir="auto">${e(node.label)}</h2>${record.period_label ? `<span class="period-label">${e(record.period_label)}</span>` : ''}<p class="node-meaning" dir="auto">${meaning ? e(meaning) : msg('noMeaning')}</p><div class="node-metrics"><div><strong>${num(active.length)}</strong><span data-msg="links">${t('links')}</span></div><div><strong>${num(evidence.length)}</strong><span data-msg="sources">${t('sources')}</span></div><div><strong>${node.quality == null ? '--' : msg('percent', { n: Math.round(node.quality * 100) })}</strong><span data-msg="score">${t('score')}</span></div></div></div>
    <div class="focus-actions"><button id="focus-neighborhood" class="primary-button">${msg(state.focus ? 'back' : 'focus')} <span>&#8599;</span></button><label>${msg('depth')} <select id="depth"><option data-msg="number" data-args='{"n":1}' value="1" ${state.depth === 1 ? 'selected' : ''}>${t('number', { n: 1 })}</option><option data-msg="number" data-args='{"n":2}' value="2" ${state.depth === 2 ? 'selected' : ''}>${t('number', { n: 2 })}</option><option data-msg="number" data-args='{"n":3}' value="3" ${state.depth === 3 ? 'selected' : ''}>${t('number', { n: 3 })}</option></select></label></div>
    ${hasMissingHistory || omitted.length || !active.length ? `<div class="gap-note"><span class="eyebrow" data-msg="gap">${t('gap')}</span><h3>${msg(hasMissingHistory ? 'noHistory' : !active.length ? 'noLinks' : 'omitted')}</h3><p>${msg('gapNote')}</p>${omitted.map(step => `<p class="gap-reason"><b>${step.form ? e(step.form) : msg('step')}</b>: ${step.reason ? e(step.reason) : msg('review')}</p>`).join('')}</div>` : ''}
    <div class="section-heading"><h3 data-msg="links">${t('links')}</h3><span class="mini-label">${msg('groups', { n: relationships.length })}</span></div>
    <div id="connections" class="connections"></div><button id="more-connections" class="text-button" hidden data-msg="more">${t('more')}</button>
    <div class="section-heading"><h3 data-msg="evidence">${t('evidence')}</h3></div>
    <div class="evidence-list">${evidence.length ? evidence.map((source, i) => `<details ${i === 0 ? 'open' : ''}><summary><span>${e(source.payload.source_title || source.corpus_id)}</span><small>${e(source.locator || source.source_entry_id)}</small></summary><p dir="auto">${e(source.excerpt)}</p><code>${e(source.evidence_id)}</code></details>`).join('') : `<p class="muted-copy">${msg('noEvidence')}</p>`}</div>
    <details class="preparation"><summary>${msg('prep')} <span>${msg('jobs', { p: pending.length, f: failures.length })}</span></summary><p class="muted-copy" data-msg="notLive">${t('notLive')}</p>${jobs.map(job => `<div class="job"><strong>${e(job.job_type)}</strong><span>${e(job.language)} / ${statusLabel(job.status)}</span>${job.error ? `<p>${e(job.error)}</p>` : ''}</div>`).join('')}${jobs.length >= detail.jobLimit ? `<p class="muted-copy">${msg('latestJobs', { n: detail.jobLimit })}</p>` : ''}</details>
    <details class="raw-record"><summary data-msg="raw">${t('raw')}</summary><pre dir="ltr">${e(JSON.stringify(record, null, 2))}</pre></details>`;
  let shown = 0;
  const appendConnections = () => {
    const page = relationships.slice(shown, shown + 24); shown += page.length;
    for (const link of page) {
      const button = document.createElement('button'); button.className = 'connection'; button.dataset.node = link.neighbor.id;
      button.style.setProperty('--node-color', CATEGORIES[category(link.neighbor)].color);
      button.innerHTML = `<span class="connection-direction">${link.direction === 'outgoing' ? '&#8594;' : '&#8592;'}</span><span><strong dir="auto">${e(link.neighbor.label)}</strong><small>${schemaLabel(link.relation)} / ${link.neighbor.language ? e(link.neighbor.language) : schemaLabel(link.neighbor.kind || link.neighbor.type)}</small><em>${link.bases.map(schemaLabel).join(' + ')} / ${statusLabel(link.status)}${link.materialized ? '' : ' / ' + msg('onlyAssertion')}</em></span>`;
      $('#connections').append(button);
    }
    $('#more-connections').hidden = shown >= relationships.length;
  };
  appendConnections(); $('#more-connections').onclick = appendConnections;
  $('#focus-neighborhood').onclick = () => { state.focus = !state.focus; updateView({ fit: true }); bind($('#focus-neighborhood [data-msg]'), state.focus ? 'back' : 'focus'); };
  $('#depth').onchange = event => { state.depth = Number(event.target.value); if (state.focus) updateView({ fit: true }); };
}

document.addEventListener('click', event => {
  const target = event.target.closest('[data-node]'); if (target) selectNode(target.dataset.node);
  const layer = event.target.closest('[data-layer]');
  if (layer) {
    const key = layer.dataset.layer;
    if (state.categories.has(key)) state.categories.delete(key); else state.categories.add(key);
    layer.classList.toggle('active', state.categories.has(key)); layer.setAttribute('aria-pressed', String(state.categories.has(key))); updateView();
  }
});
$('#search').addEventListener('input', renderSearch);
$('#search').addEventListener('keydown', event => {
  if (event.key === 'Enter') { const first = $('#search-results [data-node]'); if (first) selectNode(first.dataset.node); }
  if (event.key === 'ArrowDown') { event.preventDefault(); $('#search-results button')?.focus(); }
});
$('#all-layers').onclick = () => {
  state.categories = new Set(state.categories.size ? [] : Object.keys(CATEGORIES));
  document.querySelectorAll('[data-layer]').forEach(button => { button.classList.toggle('active', state.categories.has(button.dataset.layer)); button.setAttribute('aria-pressed', String(state.categories.has(button.dataset.layer))); });
  updateView();
};
$('#language').onchange = event => { state.language = event.target.value; updateView({ fit: true }); };
for (const [id, key] of [['drafts', 'drafts'], ['isolated', 'isolated'], ['assertions', 'assertions'], ['archived', 'archived'], ['book-only', 'bookOnly']]) $('#' + id).onchange = event => { state[key] = event.target.checked; updateView(); };
$('#reload').onclick = loadGraph; $('#retry').onclick = loadGraph; $('#reset-filters').onclick = resetFilters;
$('#fit').onclick = () => { fitAfterLayout = false; scene?.fit(); };
$('#pause').onclick = () => { state.paused = !state.paused; worker?.postMessage({ type: state.paused ? 'pause' : 'resume' }); bind($('#pause'), state.paused ? 'resume' : 'pause'); $('#pause').setAttribute('aria-pressed', String(state.paused)); };
$('#orbit').onclick = () => { if (!scene || scene.dimension === 2) return; scene.controls.autoRotate = !scene.controls.autoRotate; $('#orbit').setAttribute('aria-pressed', String(scene.controls.autoRotate)); };
for (const dimension of [2, 3]) $('#mode-' + dimension + 'd').onclick = () => {
  if (!scene) return; scene.setDimension(dimension); $('#orbit').setAttribute('aria-pressed', 'false');
  for (const d of [2, 3]) { $('#mode-' + d + 'd').classList.toggle('active', d === dimension); $('#mode-' + d + 'd').setAttribute('aria-pressed', String(d === dimension)); }
};
$('#close-inspector').onclick = () => { detailAbort?.abort(); state.selected = null; state.focus = false; $('#inspector').classList.remove('open'); welcome(); updateView(); };
$('#mobile-filters').onclick = () => $('#navigation').classList.toggle('open');
$('#hide-filters').onclick = () => $('#navigation').classList.remove('open');
$('#export').onclick = () => {
  if (!view) return;
  const blob = new Blob([JSON.stringify({ meta: state.graph.meta, nodes: view.nodes, links: view.links }, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = 'lkt-atlas-visible-graph.json'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
};
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') { $('#navigation').classList.remove('open'); $('#close-inspector').click(); }
  if (event.target.matches('input,textarea,select')) return;
  if (event.key === '/') { event.preventDefault(); $('#navigation').classList.add('open'); $('#search').focus(); }
  if (event.key.toLowerCase() === 'f') $('#fit').click();
});
refreshLocale(); welcome(); loadGraph();
