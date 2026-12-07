/**
 * Weapon Damage Calculator: DOM, rendering, persistence and interactions.
 * Imports only from `sources.js`.
 */

import {
  SOURCES,
  SOURCE_BY_ID,
  CATEGORIES,
  CATEGORY_BY_ID,
  CLASSES,
  TARGETS,
  TARGET_BY_ID,
  SHIELD_TYPES,
  compute,
  defaults,
  sanitizeState,
  encodeShare,
  decodeShare,
  isActive,
  valueAt,
  valuesFor,
  appliesTo,
  matchesClass,
  groupLeader,
  blockerOf,
  stacksIn,
  weakenTier,
  expandedWeaken,
  highestWeakenProvider,
  expandingAbyssGain,
  surgeTier,
  highestSurgeProvider,
  surgeGrantFor,
  grantCard,
  grantProvider,
  isCounted,
  stateKey,
  modeKey,
  modeIndex,
  modeLabel,
  isArmorSet,
  setRoom,
  setBonusesEquipped,
} from './sources.js';

const STORAGE_KEY = 'd2wd:state:v1';
const THEME_KEY = 'd2wd:theme:v1';

/* Glyphs (hand-drawn, 24×24, stroke based) */

const GLYPHS = {
  shield: '<path d="M12 3 19 6v5.4c0 4.4-2.9 7.9-7 10.1-4.1-2.2-7-5.7-7-10.1V6z"/>',
  target: '<circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="2.4"/><path d="M12 1.8v4.4M12 17.8v4.4M1.8 12h4.4M17.8 12h4.4"/>',
  weapon: '<circle cx="12" cy="12" r="7"/><path d="M12 2.4v3.4M12 18.2v3.4M2.4 12h3.4M18.2 12h3.4"/><circle cx="12" cy="12" r="1.6"/>',
  debuff: '<path d="m12 3.4 2.2 5.8 5.8 2.2-5.8 2.2L12 19.4l-2.2-5.8L4 11.4l5.8-2.2z"/><path d="M18.4 17.4l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7z"/>',
  empowering: '<path d="M12 3.2c3 3.9 5 5.9 5 8.8a5 5 0 0 1-10 0c0-1.8.8-3.3 2-4.5.4 1.2 1 1.8 1.6 2 .3-2.2.3-4.3 1.4-6.3Z"/><path d="M12 15.4a2.2 2.2 0 0 0 2.2-2.2c0-1.1-.7-1.9-2.2-3.4-1.5 1.5-2.2 2.3-2.2 3.4A2.2 2.2 0 0 0 12 15.4Z"/>',
  surge: '<path d="M13.4 2.6 5 13.4h5.2L9.8 21.4 18.4 10h-5.4z"/>',
  artifact: '<path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4z"/><path d="M12 7.2v9.6M8.4 9.4l7.2 5.2M15.6 9.4l-7.2 5.2"/>',
  exotic: '<path d="M12 3.4 20.6 12 12 20.6 3.4 12z"/><path d="M12 8.2v7.6M8.2 12h7.6"/>',
  activity: '<path d="M12 4.2 21 20H3z"/><path d="M12 10.2v4.2M12 17.2h.01"/>',
  search: '<circle cx="11" cy="11" r="6.2"/><path d="m15.6 15.6 4.4 4.4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4 17 7M7 17l-1.6 1.6"/>',
  moon: '<path d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.4 8.4 0 1 0 10.4 10.4Z"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
};

const svg = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${GLYPHS[name] ?? GLYPHS.shield}</svg>`;

/* Colours */

const rgbToHsl = (r, g, b) => {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h /= 6;
  }
  return [h * 360, s, l];
};

const hueToRgb = (p, q, t) => {
  let value = t;
  if (value < 0) value += 1;
  if (value > 1) value -= 1;
  if (value < 1 / 6) return p + (q - p) * 6 * value;
  if (value < 1 / 2) return q;
  if (value < 2 / 3) return p + (q - p) * (2 / 3 - value) * 6;
  return p;
};

const hslToHex = (h, s, l) => {
  const hh = ((h % 360) + 360) % 360 / 360;
  if (s === 0) {
    const value = Math.round(l * 255);
    return `#${value.toString(16).padStart(2, '0').repeat(3)}`;
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const r = Math.round(hueToRgb(p, q, hh + 1 / 3) * 255);
  const g = Math.round(hueToRgb(p, q, hh) * 255);
  const b = Math.round(hueToRgb(p, q, hh - 1 / 3) * 255);
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
};

/** Keep the sheet's hue but make it readable on both themes. */
const accentFor = (hex, theme) => {
  const value = hex.replace('#', '');
  if (value.length !== 6) return hex;
  const [h, s, l] = rgbToHsl(
    parseInt(value.slice(0, 2), 16),
    parseInt(value.slice(2, 4), 16),
    parseInt(value.slice(4, 6), 16),
  );
  return hslToHex(h, Math.min(0.78, Math.max(0.38, s)), theme === 'dark' ? Math.min(0.72, Math.max(0.52, l)) : Math.min(0.55, Math.max(0.32, l)));
};

const colorVars = (hex) => `--cat-dark:${accentFor(hex, 'dark')};--cat-light:${accentFor(hex, 'light')}`;

/* State */

const loadState = () => {
  let stored = null;
  try {
    stored = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage unavailable.
  }
  const params = new URLSearchParams(window.location.search);
  const token = params.get('s') || stored;
  const decoded = token ? decodeShare(token) : null;
  return {
    state: sanitizeState(decoded ?? {}),
    shared: Boolean(params.get('s') && decoded),
  };
};

const loaded = loadState();
let state = loaded.state;
let memory = {};
const filter = { q: '', cat: loaded.shared ? 'active' : 'all', classId: '' };
/** Search text per filter tab, so switching tabs clears the box and restores its own query. */
let tabQueries = Object.create(null);
const haystacks = {};
let selectedTarget = 'boss';
/* This card spans the full results grid width and holds the shield damage control. */
const SPANNING_TARGET = 'shield';
let pinned = new Set();
let lastActive = new Set();
let toastTimer = 0;
let refs = {};
let groupRefs = {};
let targetRefs = {};

/* Helpers */

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);

const fmtNum = (n, digits) => {
  if (n === Infinity) return '∞';
  if (!Number.isFinite(n)) return 'N/A';
  return n.toFixed(digits).replace(/\.?0+$/, '');
};

const fmtPct = (fraction) => {
  const value = fraction * 100;
  const sign = value > 0 ? '+' : '';
  return `${sign}${fmtNum(value, 2)}%`;
};

const fmtIncrease = (fraction) => {
  const value = fraction * 100;
  if (value <= 0) return `${fmtNum(value, 1)}%`;
  return `+${fmtNum(value, 1)}%`;
};

const fmtMult = (multiplier) => `×${fmtNum(multiplier, 2)}`;

const haystack = (source) => {
  if (!haystacks[source.id]) {
    haystacks[source.id] = [
      source.name,
      source.note ?? '',
      source.info ?? '',
      source.detail ?? '',
      CATEGORY_BY_ID[source.cat].name,
      source.id,
    ].join(' ').toLowerCase();
  }
  return haystacks[source.id];
};

const cardActive = (source) => isCounted(source, state);

const displayCount = (source) => {
  const key = stateKey(source);
  if (source.kind === 'stat') return Number(state[key] ?? source.stat.initial);
  if (source.id === 'weaken') return weakenTier(state);
  if (source.id === 'weapon-surge') return surgeTier(state);
  if (source.kind !== 'stacks') return 0;
  if (isActive(source, state)) return stacksIn(state, key);
  const remembered = memory[source.id];
  return typeof remembered === 'number' ? remembered : source.stacks.initial;
};

const weakenFloor = () => highestWeakenProvider(state)?.tier ?? 0;
const surgeFloor = () => highestSurgeProvider(state)?.tier ?? 0;

/** A set bonus that cannot be equipped because the pieces are already spent. */
const setLocked = (source) => isArmorSet(source)
  && !isActive(source, state)
  && setRoom(state, source) < source.setPieces;

const setLockText = () => (
  setBonusesEquipped(state) >= 2
    ? 'Two set bonuses are already equipped'
    : 'A 4-piece set bonus needs 4 armor pieces'
);

const optionDisabled = (source, option) => (
  (source.id === 'weaken' && option < weakenFloor())
  || (source.id === 'weapon-surge' && option < surgeFloor())
  || (isArmorSet(source) && setLocked(source))
);

const stackLabel = (source) => {
  if (source.kind === 'stat') return source.stat.input.label;
  if (source.stacks.label) return source.stacks.label;
  if (source.stacks.input) return source.stacks.input.label;
  return 'Stacks';
};

/** Options carry their effect values in the data; cards stay compact. */
const cleanLabel = (label) => String(label ?? '')
  .replace(/\s*\([^)]*(?:%|×|\+\s*\d|x\s*\d)[^)]*\)/gi, '')
  .trim();

const stackOption = (source, option, index) => cleanLabel(source.stacks.labels?.[index] ?? option);

const sourceInput = (source) => (source.kind === 'stat' ? source.stat.input : source.stacks.input);

const canClear = (source) => sourceInput(source).min === 0;

const MODE_LABELS = {
  ammo: 'Ammo type',
  weapon: 'Weapon',
  type: 'Type',
  cage: 'Cage',
  trigger: 'Trigger',
  target: 'Target',
  frame: 'Frame',
  aim: 'Aim',
  shot: 'Shot',
  stage: 'Stage',
  form: 'Form',
  mag: 'Magazine',
  power: 'Power',
};

const modeLabelFor = (source) => (source.mode ? MODE_LABELS[source.mode.key] ?? 'Mode' : '');

const theTarget = () => TARGET_BY_ID[selectedTarget] ?? TARGET_BY_ID.boss;

/** Cards follow the selected target, except single-target cards (shields). */
const cardTargetId = (source) => {
  const target = theTarget();
  if (appliesTo(source, target)) return target.id;
  const only = source.targets ?? [];
  return only.length === 1 ? only[0] : target.id;
};

const targetValue = (source, count = displayCount(source)) => valueAt(source, state, count, cardTargetId(source));

/* Persistence & sharing */

const saveState = () => {
  const token = encodeShare(state);
  try {
    if (token) window.localStorage.setItem(STORAGE_KEY, token);
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage unavailable.
  }
};

const syncUrlNow = () => {
  try {
    const url = new URL(window.location.href);
    const token = encodeShare(state);
    if (token) url.searchParams.set('s', token);
    else url.searchParams.delete('s');
    window.history.replaceState(null, '', url.toString());
  } catch {
    // file:// or restricted history.
  }
};

/* Markup */

const GRANT_VALUE = { radiant: 'Radiant', 'blessing-of-the-sky': 'Blessing' };

const iconHTML = (source) => {
  if (source.icon) {
    return `<img src="${esc(source.icon)}"${source.mono ? ' class="icon--mono"' : ''} alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">`;
  }
  return svg(source.glyph ?? 'weapon');
};

const numberHTML = (source) => {
  const input = sourceInput(source);
  const label = stackLabel(source);
  const prefix = input.prefix ? `<span class="number__prefix" aria-hidden="true">${esc(input.prefix)}</span>` : '';
  return `<span class="stacks__label">${esc(label)}</span>
    <span class="number">
      ${prefix}
      <input id="value-${source.id}" name="value-${source.id}" class="number__input" data-role="number" type="number" inputmode="numeric" min="${input.min}" max="${input.max}" step="${input.step}" value="${displayCount(source)}" aria-label="${esc(label)}">
      <button type="button" class="number__max" data-role="max" aria-label="Set ${esc(source.name)} to maximum">Max</button>
    </span>`;
};

const stacksHTML = (source) => {
  if (source.stacks.input) return numberHTML(source);
  const options = source.stacks.options;
  const label = stackLabel(source);
  const long = options.length > 4 || options.some((option, index) => String(stackOption(source, option, index)).length > 14);
  const control = source.stacks.select || long
    ? `<select id="stack-${source.id}" name="stack-${source.id}" class="select" data-role="stack-select" aria-label="${esc(label)}">${options.map((option, index) => `<option value="${option}">${esc(stackOption(source, option, index))}</option>`).join('')}</select>`
    : `<span class="seg" role="group" aria-label="${esc(label)}">${options.map((option, index) => `<button type="button" class="seg__btn" data-n="${option}" aria-pressed="false">${esc(stackOption(source, option, index))}</button>`).join('')}</span>`;
  return `<span class="stacks__label">${esc(label)}</span>${control}`;
};

const modeHTML = (source) => {
  if (!source.mode) return '';
  const current = modeIndex(state, source);
  const label = modeLabelFor(source);
  return `<span class="stacks__label">${esc(label)}</span>
    <select id="mode-${source.id}" name="mode-${source.id}" class="select select--mode" data-role="mode-select" aria-label="${esc(label)}">
      ${source.mode.options.map((option, index) => `<option value="${index}"${index === current ? ' selected' : ''}>${esc(cleanLabel(source.mode.labels?.[index] ?? option))}</option>`).join('')}
    </select>`;
};

const cardHTML = (source) => {
  const isStat = source.kind === 'stat';
  let extra = '';
  if (source.kind === 'stacks') extra = `<div class="stacks">${stacksHTML(source)}</div>`;
  else if (isStat) extra = `<div class="stacks">${numberHTML(source)}</div>`;
  if (source.mode && !source.hideMode) extra += `<div class="stacks stacks--mode">${modeHTML(source)}</div>`;
  extra += '<span class="chip" data-role="chip" hidden></span>';
  extra += `<button class="card__details" type="button" data-role="info" aria-label="Details for ${esc(source.name)}">Details</button>`;

  const body = `
      <span class="card__icon">${iconHTML(source)}</span>
      <span class="card__body">
        <span class="card__name">${esc(source.name)}</span>
        <span class="card__note">${esc(source.note ?? '')}</span>
      </span>
      <span class="card__value" data-role="value">0%</span>
      ${isStat ? '' : '<span class="switch" aria-hidden="true"></span>'}`;
  const main = isStat
    ? `<div class="card__main card__main--stat">${body}</div>`
    : `<button class="card__main" type="button" data-role="toggle" aria-pressed="false">${body}</button>`;

  return `<article class="card" data-id="${source.id}" data-cat="${source.cat}" style="${colorVars(source.color)}">
    ${main}
    <div class="card__extra">${extra}</div>
  </article>`;
};

const classFilterHTML = () => `<button class="seg__btn" type="button" data-class=""
    aria-pressed="true" title="All classes" aria-label="All classes">All</button>` +
  CLASSES.map((entry) => `<button class="seg__btn" type="button" data-class="${entry.id}"
    aria-pressed="false" title="Filter to ${esc(entry.name)} sources" aria-label="${esc(entry.name)}">${esc(entry.name)}</button>`).join('');

const groupHTML = (category) => {
  const list = SOURCES.filter((source) => source.cat === category.id);
  const grouped = new Set(list.map((source) => source.sub)).size > 1;
  let sub = null;
  let cards = '';
  for (const source of list) {
    if (grouped && source.sub && source.sub !== sub) {
      cards += `<h3 class="subhead" data-role="subhead">${esc(source.sub)}</h3>`;
      sub = source.sub;
    }
    cards += cardHTML(source);
  }
  return `<section class="group" data-cat="${category.id}" style="${colorVars(category.color)}">
    <button class="group__head" type="button" data-role="collapse" aria-expanded="true">
      <span class="group__mark">${svg(category.glyph)}</span>
      <span class="group__text">
        <span class="group__name">${esc(category.name)}</span>
        <span class="group__blurb">${esc(category.blurb)}</span>
      </span>
      <span class="group__meta">
        <span data-role="catcount">0/${list.length}</span>
        <span class="group__chevron">${svg('chevron')}</span>
      </span>
    </button>
    <div class="cards" id="group-${category.id}">${cards}</div>
  </section>`;
};

const chipHTML = (category) => {
  const count = SOURCES.filter((source) => source.cat === category.id).length;
  return `<button class="chip-filter" type="button" data-cat="${category.id}" aria-pressed="false" style="${colorVars(category.color)}">
    <span class="dot" aria-hidden="true"></span>${esc(category.name)}
    <span class="count" data-role="chip-count" data-cat="${category.id}">${count}</span>
  </button>`;
};

const targetHTML = (target) => {
  const style = '--cat-dark:#a78bfa;--cat-light:#6d4de0';
  const content = `<span class="target-card__label">${esc(target.name)}</span>
      <span class="hint" aria-hidden="true" aria-label="${esc(target.note)}">?</span>
      <strong class="target-card__value" data-target-value="${target.id}">0%</strong>`;
  const note = `<span class="sr-only" id="target-note-${target.id}">${esc(target.note)}</span>`;

  if (target.id === 'shield') {
    return `<div class="target-card target-card--shield" data-target="${target.id}" style="${style}">
      <button class="target-card__main target-card__main--button" type="button" data-role="target" aria-pressed="false" aria-describedby="target-note-${target.id}">
        ${content}
      </button>
      <div class="target-card__controls" id="shieldCardControls" data-target-controls></div>
      ${note}
    </div>`;
  }

  return `<button class="target-card" type="button" data-target="${target.id}" aria-pressed="false" aria-describedby="target-note-${target.id}" style="${style}">
    <span class="target-card__main">${content}</span>
    ${note}
  </button>`;
};

/* Build & cache */

const attachIconFallback = (host, source) => {
  const img = host.querySelector('img');
  if (img) {
    img.addEventListener('error', () => {
      host.innerHTML = svg(source.glyph ?? 'weapon');
    }, { once: true });
  }
};

const wireIconFallbacks = (root) => {
  root.querySelectorAll('.card').forEach((card) => {
    const source = SOURCE_BY_ID[card.getAttribute('data-id')];
    if (source) attachIconFallback(card.querySelector('.card__icon'), source);
  });
};

const cacheRefs = () => {
  refs = {};
  groupRefs = {};
  targetRefs = {};
  document.querySelectorAll('.card').forEach((el) => {
    const id = el.getAttribute('data-id');
    refs[id] = {
      el,
      toggle: el.querySelector('[data-role="toggle"]'),
      value: el.querySelector('[data-role="value"]'),
      chip: el.querySelector('[data-role="chip"]'),
      segButtons: [...el.querySelectorAll('.seg__btn')],
      select: el.querySelector('[data-role="stack-select"]'),
      mode: el.querySelector('[data-role="mode-select"]'),
      number: el.querySelector('[data-role="number"]'),
      max: el.querySelector('[data-role="max"]'),
    };
  });
  document.querySelectorAll('.group').forEach((el) => {
    groupRefs[el.getAttribute('data-cat')] = {
      el,
      head: el.querySelector('.group__head'),
      count: el.querySelector('[data-role="catcount"]'),
      cards: el.querySelector('.cards'),
    };
  });
  document.querySelectorAll('[data-target]').forEach((el) => {
    targetRefs[el.getAttribute('data-target')] = {
      el,
      button: el.matches('button') ? el : el.querySelector('[data-role="target"]'),
      value: el.querySelector('[data-target-value]'),
    };
  });
};

const build = () => {
  document.querySelectorAll('[data-glyph]').forEach((el) => {
    el.innerHTML = svg(el.getAttribute('data-glyph'));
  });

  document.getElementById('chips').innerHTML =
    `<button class="chip-filter" type="button" data-cat="all" aria-pressed="true" style="--cat-dark:var(--accent);--cat-light:var(--accent)">
      <span class="dot" aria-hidden="true"></span>All
      <span class="count" data-role="all-count">${SOURCES.length}</span>
    </button>
    <button class="chip-filter" type="button" data-cat="active" aria-pressed="false" style="--cat-dark:var(--accent);--cat-light:var(--accent)">
      <span class="dot" aria-hidden="true"></span>Active
      <span class="count" id="activeChipCount">0</span>
    </button>` + CATEGORIES.map(chipHTML).join('');

  document.getElementById('list').innerHTML = CATEGORIES.map(groupHTML).join('');
  document.getElementById('targets').innerHTML = TARGETS.map(targetHTML).join('');

  const shieldChips = document.getElementById('shieldType');
  shieldChips.innerHTML = SHIELD_TYPES.map((entry, index) => `<button type="button" class="seg__btn" data-shield="${index}" aria-pressed="false">${esc(entry.name)}</button>`).join('');
  document.getElementById('classFilter').innerHTML = classFilterHTML();

  document.getElementById('resultCount').textContent = `${SOURCES.length} sources`;
  cacheRefs();
  wireIconFallbacks(document.getElementById('list'));
};

/* Rendering */

const interactionChip = (source) => {
  if (setLocked(source)) {
    return setBonusesEquipped(state) >= 2
      ? '<strong>2 set bonuses</strong> equipped'
      : 'A 4-piece bonus needs <strong>4 pieces</strong>';
  }
  if (!isActive(source, state)) return '';
  if (source.id === 'darci-ally-bestowal') {
    if (!isActive(SOURCE_BY_ID.darci, state)) return 'Requires <strong>Target Acquired</strong>';
    if (stacksIn(state, 'darci-network-targeting') < 5) return 'Requires <strong>Networked Targeting x5</strong>';
  }
  if (source.id === 'darci-network-targeting'
    && isActive(SOURCE_BY_ID.darci, state)
    && modeIndex(state, SOURCE_BY_ID.darci) !== 1) {
    return 'Precision damage only';
  }
  const target = theTarget();
  const only = source.targets ?? [];
  if (only.length === 1) return `${esc(TARGET_BY_ID[only[0]].name)} only`;
  if (!appliesTo(source, target)) return `Does not apply to <strong>${esc(target.name)}</strong>`;
  const blocked = blockerOf(source, state);
  if (blocked) return `Overridden by <strong>${esc(blocked.name)}</strong>`;

  if (source.weakenGrant) {
    const tier = weakenTier(state);
    if (tier > source.weakenGrant) {
      const top = highestWeakenProvider(state);
      const name = top && top.tier === tier ? top.source.name : 'Manual Weaken';
      return `Overridden by <strong>${esc(name)} ${tier}%</strong>`;
    }
    return `Grants <strong>Weaken ${source.weakenGrant}%</strong>`;
  }

  if (source.surgeGrant) {
    const myTier = surgeGrantFor(source, state);
    const tier = surgeTier(state);
    if (tier > myTier) {
      const top = highestSurgeProvider(state);
      const name = top && top.tier === tier ? top.source.name : 'Manual Weapon Surge';
      return `Overridden by <strong>${esc(name)} x${tier}</strong>`;
    }
    return `Grants <strong>Weapon Surge x${myTier}</strong>`;
  }

  if (source.id === 'weaken') {
    const raw = weakenTier(state);
    const expanded = expandedWeaken(state);
    const manual = stacksIn(state, 'weaken');
    const provider = highestWeakenProvider(state);
    const granted = provider && provider.tier === raw && raw > manual
      ? `Granted by <strong>${esc(provider.source.name)}</strong>`
      : `Manual <strong>Weaken ${manual}%</strong>`;
    const leader = groupLeader(state, source, target.id);
    if (leader) return `Weaken ${raw}% · Superseded by <strong>${esc(leader.source.name)}</strong>`;
    if (expanded > raw) return `${granted} · Void <strong>${expanded}%</strong>`;
    return granted;
  }

  if (source.id === 'weapon-surge') {
    const tier = surgeTier(state);
    const manual = stacksIn(state, 'weapon-surge');
    const provider = highestSurgeProvider(state);
    const granted = provider && provider.tier === tier && tier > manual
      ? `Granted by <strong>${esc(provider.source.name)}</strong>`
      : `Manual <strong>x${manual}</strong>`;
    const leader = groupLeader(state, source, target.id);
    if (leader) return `x${tier} · Superseded by <strong>${esc(leader.source.name)}</strong>`;
    return granted;
  }

  const granted = grantCard(source);
  if (granted) {
    // Well of Radiance's 25% overrides Radiant's 30% against Champions.
    if (granted === 'radiant' && target.id === 'champion' && isActive(SOURCE_BY_ID['well-of-radiance'], state)) {
      return 'Overridden by <strong>Well of Radiance</strong> vs Champions';
    }
    if (granted !== source.id) return `Grants <strong>${esc(SOURCE_BY_ID[granted].name)}</strong>`;
    const leader = groupLeader(state, source, target.id);
    if (leader) return `${Math.round(targetValue(source) * 100)}% · Superseded by <strong>${esc(leader.source.name)}</strong>`;
    const provider = grantProvider(state, granted);
    return provider ? `Granted by <strong>${esc(provider.name)}</strong>` : `Manual <strong>${esc(source.name)}</strong>`;
  }

  if (source.id === 'well-of-radiance' && target.id === 'champion'
    && SOURCES.some((entry) => entry.radiant && isActive(entry, state))) {
    return 'Overrides <strong>Radiant</strong> vs Champions';
  }

  if (source.id === 'expanding-abyss') {
    if (weakenTier(state) === 0) return 'Requires Weaken';
    if (expandingAbyssGain(state) <= 0) return 'No gain over the active Global Debuff';
    return 'Void damage only';
  }

  if (source.penalty) return 'Damage penalty';

  const leader = groupLeader(state, source, target.id);
  if (leader) {
    return leader.bonus > targetValue(source)
      ? `Superseded by <strong>${esc(leader.source.name)}</strong>`
      : 'Only the strongest in this group counts';
  }
  if (source.bossScale && target.id === 'boss') return 'Bosses take <strong>33%</strong> less';
  if (source.group === 'melee') return 'Melee bonuses add together';
  if (source.id === 'torch' && !isActive(SOURCE_BY_ID.radiant, state)) return 'Requires Radiant';
  if (source.id === 'torch' && target.id === 'construct' && modeIndex(state, source) !== 1) return 'Constructs cannot be debuffed';
  if (source.id === 'torch' && target.id !== 'construct' && modeIndex(state, source) === 1) return 'Stasis Crystal / Tangle only';
  if (source.id === 'primary-honing' && !(Number(state['weapons-stat']) > 0)) return 'Needs <strong>Weapons Stat</strong>';
  if (source.id === 'wrecker' && target.id === 'shield' && Number(state.__shield) > 0) return 'Kinetic damage only';
  if (source.id === 'weapons-stat') {
    if (target.id === 'boss' || target.id === 'champion' || target.id === 'miniboss') return 'Stat 101–200 only';
    if (target.id === 'minor' || target.id === 'major' || target.id === 'vehicle') return 'Stat 0–100 only';
    return 'No Weapons Stat bonus';
  }
  return '';
};

const updateCard = (source) => {
  const ref = refs[source.id];
  if (!ref) return;
  const active = cardActive(source);
  const count = displayCount(source);
  const value = targetValue(source, count);
  const weakenGrant = source.weakenGrant;
  const surge = source.surgeGrant ? surgeGrantFor(source, state) : 0;
  const granted = grantCard(source);
  const isProvider = Boolean(granted) && granted !== source.id;

  ref.el.classList.toggle('is-active', active);
  ref.el.classList.toggle('is-locked', setLocked(source));
  ref.el.classList.toggle('is-zero', !source.penalty && !weakenGrant && !surge && !isProvider && source.id !== 'expanding-abyss' && value <= 0);
  if (ref.toggle) ref.toggle.setAttribute('aria-pressed', active ? 'true' : 'false');

  if (weakenGrant) {
    ref.value.textContent = 'Weaken';
  } else if (surge) {
    ref.value.textContent = `Surge x${surge}`;
  } else if (isProvider) {
    ref.value.textContent = GRANT_VALUE[granted];
  } else if (source.id === 'expanding-abyss') {
    const raw = weakenTier(state);
    const expanded = expandedWeaken(state);
    ref.value.textContent = !active ? 'N/A' : !raw ? 'Requires Weaken' : expanded > raw ? `${raw}→${expanded}%` : 'No gain';
  } else {
    ref.value.textContent = fmtPct(value);
  }
  ref.value.classList.toggle('is-grant', Boolean(weakenGrant) || Boolean(surge) || isProvider || source.id === 'expanding-abyss');

  if (ref.number) ref.number.value = String(count);
  if (ref.select) ref.select.value = String(count);
  if (ref.mode) ref.mode.value = String(modeIndex(state, source));
  if (ref.max) {
    const clear = active && canClear(source) && count > 0;
    ref.max.textContent = clear ? 'Clear' : 'Max';
    ref.max.setAttribute('aria-label', clear ? `Clear ${source.name}` : `Set ${source.name} to maximum`);
  }
  ref.segButtons.forEach((button) => {
    const option = Number(button.getAttribute('data-n'));
    button.setAttribute('aria-pressed', option === count ? 'true' : 'false');
    button.disabled = optionDisabled(source, option);
    if (button.disabled) {
      button.title = isArmorSet(source)
        ? setLockText()
        : source.id === 'weapon-surge'
          ? `An active source grants Weapon Surge x${surgeFloor()}`
          : `An active source grants Weaken ${weakenFloor()}%`;
    } else button.removeAttribute('title');
  });

  const chip = interactionChip(source);
  ref.chip.hidden = !chip;
  ref.chip.innerHTML = chip;
};

const matchesClassFilter = (source) => (
  filter.cat === 'active'
  || cardActive(source)
  || !filter.classId
  || matchesClass(source, filter.classId)
);

const updateGroup = (category) => {
  const group = groupRefs[category.id];
  if (!group) return;
  const list = SOURCES.filter((source) => source.cat === category.id && matchesClassFilter(source));
  const active = list.filter(cardActive).length;
  const visible = list.filter((source) => refs[source.id] && !refs[source.id].el.hidden).length;
  group.count.textContent = `${active}/${visible}`;
  group.count.title = `${active} of ${visible} shown active`;
  group.el.classList.toggle('has-active', active > 0);
};

const renderResults = () => {
  const result = compute(state);
  const hero = result.perTarget[selectedTarget];
  const target = theTarget();

  document.getElementById('heroLabel').textContent = `vs ${target.name}`;
  document.getElementById('heroValue').textContent = fmtIncrease(hero.increase);
  document.getElementById('heroMult').textContent = fmtMult(hero.multiplier);
  document.getElementById('heroDamage').textContent = fmtNum(100 * hero.multiplier, 1);

  for (const entry of TARGETS) {
    const ref = targetRefs[entry.id];
    if (!ref) continue;
    ref.el.hidden = entry.id === selectedTarget;
    ref.button.setAttribute('aria-pressed', entry.id === selectedTarget ? 'true' : 'false');
    ref.value.textContent = fmtIncrease(result.perTarget[entry.id].increase);
  }

  // The shield card always spans the row, so only the remaining cards can leave a gap.
  const shown = TARGETS.filter((entry) => entry.id !== selectedTarget);
  const half = shown.filter((entry) => entry.id !== SPANNING_TARGET);
  const last = half[half.length - 1];
  for (const entry of shown) {
    targetRefs[entry.id].el.classList.toggle('is-last', half.length % 2 === 1 && entry === last);
  }

  const shieldControl = document.getElementById('shieldControl');
  const heroOption = document.getElementById('heroTargetOption');
  if (shieldControl && heroOption) {
    const host = selectedTarget === 'shield' ? heroOption : document.getElementById('shieldCardControls');
    if (host && shieldControl.parentElement !== host) host.append(shieldControl);
    heroOption.hidden = selectedTarget !== 'shield';
  }

  document.querySelectorAll('[data-enhanced]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.getAttribute('data-enhanced') === String(Boolean(state.__enhanced))));
  });
  document.querySelectorAll('#shieldType [data-shield]').forEach((button) => {
    button.setAttribute('aria-pressed', String(Number(button.getAttribute('data-shield')) === (Number(state.__shield) || 0)));
  });
  document.getElementById('activeChipCount').textContent = String(result.activeCount);
  return result;
};

const updateAll = () => {
  const result = renderResults();
  SOURCES.forEach(updateCard);
  trackActivePins();
  applyFilter();
  saveState();
  syncUrlNow();
  return result;
};

/* Filtering */

const trackActivePins = () => {
  const active = new Set(SOURCES.filter(cardActive).map((source) => source.id));
  if (filter.cat === 'active') {
    for (const id of lastActive) if (!active.has(id)) pinned.add(id);
    for (const id of active) pinned.delete(id);
  }
  lastActive = active;
};

const paintChips = () => {
  document.querySelectorAll('.chip-filter').forEach((button) => {
    button.setAttribute('aria-pressed', button.getAttribute('data-cat') === filter.cat ? 'true' : 'false');
  });
};

const paintClassFilter = () => {
  document.querySelectorAll('#classFilter [data-class]').forEach((button) => {
    const pressed = button.getAttribute('data-class') === filter.classId;
    button.setAttribute('aria-pressed', pressed ? 'true' : 'false');
  });
  const option = document.getElementById('classFilter')?.closest('.target-option');
  if (option) option.hidden = filter.cat === 'active';
};

const paintChipCounts = () => {
  const counts = {};
  let all = 0;
  SOURCES.forEach((source) => {
    if (!matchesClassFilter(source)) return;
    counts[source.cat] = (counts[source.cat] ?? 0) + 1;
    all += 1;
  });
  document.querySelectorAll('[data-role="chip-count"]').forEach((el) => {
    el.textContent = String(counts[el.getAttribute('data-cat')] ?? 0);
  });
  const allCount = document.querySelector('[data-role="all-count"]');
  if (allCount) allCount.textContent = String(all);
};

const applyFilter = (expandGroups = false) => {
  const query = filter.q.trim().toLowerCase();
  let visible = 0;

  SOURCES.forEach((source) => {
    const ref = refs[source.id];
    if (!ref) return;
    const inCat = filter.cat === 'active'
      ? cardActive(source) || pinned.has(source.id)
      : filter.cat === 'all' || source.cat === filter.cat;
    const ok = inCat && matchesClassFilter(source) && (!query || haystack(source).includes(query));
    ref.el.hidden = !ok;
    if (ok) visible += 1;
  });

  let shownGroups = 0;

  CATEGORIES.forEach((category) => {
    const group = groupRefs[category.id];
    if (!group) return;
    const inView = filter.cat === 'all' || filter.cat === 'active' || filter.cat === category.id;
    const any = SOURCES.some((source) => source.cat === category.id && refs[source.id] && !refs[source.id].el.hidden);
    const show = inView && any;
    group.el.hidden = !show;
    if (show) shownGroups += 1;
    if ((query || expandGroups) && any) {
      group.el.classList.remove('is-collapsed');
      group.head.setAttribute('aria-expanded', 'true');
    }
    if (group.cards) {
      let head = null;
      let filled = false;
      for (const child of group.cards.children) {
        if (child.classList.contains('subhead')) {
          if (head) head.hidden = !filled;
          head = child;
          filled = false;
        } else if (!child.hidden) {
          filled = true;
        }
      }
      if (head) head.hidden = !filled;
    }
  });

  const empty = document.getElementById('empty');
  empty.hidden = shownGroups !== 0;
  empty.textContent = filter.cat === 'active' && !query
    ? 'No sources selected yet.'
    : 'No sources match that search.';
  document.getElementById('resultCount').textContent = `${visible} ${visible === 1 ? 'source' : 'sources'}`;
  CATEGORIES.forEach(updateGroup);
  paintChips();
  paintClassFilter();
  paintChipCounts();
};

/** Remember the current tab's query, then show the query owned by the tab being opened. */
const switchTab = (cat) => {
  tabQueries[filter.cat] = filter.q;
  filter.cat = cat;
  filter.q = tabQueries[cat] ?? '';
  const search = document.getElementById('search');
  if (search) search.value = filter.q;
  updateSearchClear();
  pinned.clear();
  paintChips();
  applyFilter(true);
};

const updateSearchClear = () => {
  const search = document.getElementById('search');
  const clear = document.getElementById('searchClear');
  if (search && clear) clear.hidden = !search.value;
};

const clearSearch = () => {
  const search = document.getElementById('search');
  if (!search) return;
  search.value = '';
  filter.q = '';
  tabQueries[filter.cat] = '';
  updateSearchClear();
  applyFilter();
};

/* Interactions */

const toast = (message) => {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove('is-visible'), 2200);
};

const toggleSource = (source) => {
  if (source.kind === 'stat') return;
  const grantedBy = (source.id === 'weaken' && highestWeakenProvider(state))
    || (source.id === 'weapon-surge' && highestSurgeProvider(state))
    || (grantCard(source) === source.id && grantProvider(state, source.id));
  if (grantedBy) {
    toast(`${source.name} is granted by an active source`);
    return;
  }
  if (setLocked(source)) {
    toast(setLockText());
    updateAll();
    return;
  }
  if (isActive(source, state)) {
    memory[source.id] = displayCount(source);
    state[stateKey(source)] = source.kind === 'stacks' ? 0 : false;
  } else if (source.kind === 'stacks') {
    const wanted = typeof memory[source.id] === 'number' ? memory[source.id] : source.stacks.initial;
    if (source.stacks.input) {
      state[stateKey(source)] = Math.min(source.stacks.input.max, Math.max(source.stacks.input.min, wanted));
    } else {
      const options = source.stacks.options;
      state[stateKey(source)] = options.includes(wanted) ? wanted : options[options.length - 1];
    }
  } else {
    state[stateKey(source)] = true;
  }
  updateAll();
};

const setStack = (source, value) => {
  let next = value;
  if (source.id === 'weaken' && next > 0) next = Math.max(next, weakenFloor());
  if (source.id === 'weapon-surge' && next > 0) next = Math.max(next, surgeFloor());
  if (next === 0) state[stateKey(source)] = 0;
  else {
    state[stateKey(source)] = next;
    memory[source.id] = next;
  }
  updateAll();
};

const setNumber = (source, raw) => {
  const input = sourceInput(source);
  const value = Math.round(Number(raw));
  if (!Number.isFinite(value) || value < input.min) {
    state[stateKey(source)] = source.kind === 'stat' ? source.stat.initial : 0;
    updateAll();
    return;
  }
  const clamped = Math.min(input.max, Math.max(input.min, value));
  const next = source.kind === 'stat'
    ? clamped
    : Math.min(input.max, input.min + Math.round((clamped - input.min) / input.step) * input.step);
  state[stateKey(source)] = next;
  memory[source.id] = next;
  updateAll();
};

const setMode = (source, index) => {
  state[modeKey(source)] = Math.max(0, Math.min(source.mode.options.length - 1, Number(index) || 0));
  updateAll();
};

const toggleGroup = (head) => {
  const group = head.closest('.group');
  const collapsed = group.classList.toggle('is-collapsed');
  head.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
};

const selectTarget = (id) => {
  if (!TARGET_BY_ID[id]) return;
  selectedTarget = id;
  updateAll();
};

const openInfo = (id) => {
  const source = SOURCE_BY_ID[id];
  if (!source) return;
  const category = CATEGORY_BY_ID[source.cat];
  const count = displayCount(source);
  const dialog = document.getElementById('infoDialog');
  const iconHost = document.getElementById('dialogIcon');
  iconHost.style.cssText = colorVars(source.color);
  iconHost.style.color = 'var(--cat)';
  iconHost.innerHTML = iconHTML(source);
  attachIconFallback(iconHost, source);

  const bits = [category.name];
  if (source.mode) bits.push(`${modeLabelFor(source)}: ${cleanLabel(modeLabel(state, source))}`);
  document.getElementById('dialogCat').textContent = bits.join(' · ');
  document.getElementById('dialogTitle').textContent = source.name;

  const current = targetValue(source, count);
  const cardTarget = TARGET_BY_ID[cardTargetId(source)];
  const activeLabel = source.kind === 'stat' ? 'always applied' : (isActive(source, state) ? 'active' : 'not active');
  const granted = grantCard(source);
  const grantor = granted === source.id ? grantProvider(state, granted) : null;
  if (source.weakenGrant) {
    document.getElementById('dialogValue').innerHTML = `Grants <strong>Weaken ${source.weakenGrant}%</strong> · ${activeLabel}`;
  } else if (source.surgeGrant) {
    document.getElementById('dialogValue').innerHTML = `Grants <strong>Weapon Surge x${surgeGrantFor(source, state)}</strong> · ${activeLabel}`;
  } else if (granted && granted !== source.id) {
    document.getElementById('dialogValue').innerHTML = `Grants <strong>${esc(SOURCE_BY_ID[granted].name)}</strong> · ${activeLabel}`;
  } else if (grantor) {
    document.getElementById('dialogValue').innerHTML = `Value vs <strong>${esc(cardTarget.name)}</strong>: <strong>${fmtPct(current)}</strong> (granted by <strong>${esc(grantor.name)}</strong>) · ${activeLabel}`;
  } else if (source.id === 'expanding-abyss') {
    const raw = weakenTier(state);
    const mapping = raw ? `${raw}% → ${expandedWeaken(state)}%` : 'Requires Weaken';
    document.getElementById('dialogValue').innerHTML = `Void damage vs <strong>${esc(cardTarget.name)}</strong>: <strong>${mapping}</strong> · ${activeLabel}`;
  } else if (source.id === 'weaken' && expandedWeaken(state) > weakenTier(state)) {
    document.getElementById('dialogValue').innerHTML = `Value vs <strong>${esc(cardTarget.name)}</strong>: <strong>${fmtPct(current)}</strong> (${weakenTier(state)}% → ${expandedWeaken(state)}% for Void) · ${activeLabel}`;
  } else {
    document.getElementById('dialogValue').innerHTML = `Value vs <strong>${esc(cardTarget.name)}</strong>: <strong>${fmtPct(current)}</strong> · ${activeLabel}`;
  }
  document.getElementById('dialogInfo').textContent = source.info ?? source.note ?? '';
  document.getElementById('dialogDetail').textContent = source.detail ?? '';

  if (source.weakenGrant) {
    document.getElementById('dialogTargets').innerHTML = '<p class="dialog__detail">This source grants Weaken. The Weaken card applies the damage increase. Only the strongest Global Debuff counts.</p>';
  } else if (source.surgeGrant) {
    document.getElementById('dialogTargets').innerHTML = '<p class="dialog__detail">This source grants Weapon Surge. The Weapon Surge card applies the damage increase. Only the highest same-element surge counts.</p>';
  } else if (granted && granted !== source.id) {
    const name = esc(SOURCE_BY_ID[granted].name);
    const champions = granted === 'radiant' ? ' (30% against Champions)' : '';
    document.getElementById('dialogTargets').innerHTML = `<p class="dialog__detail">This source grants ${name}. The ${name} card applies the damage increase${champions}, and Empowering buffs do not stack.</p>`;
  } else if (source.modifierOnly) {
    document.getElementById('dialogTargets').innerHTML = '<p class="dialog__detail">Void damage only. Sets Weaken to 25% / 35% / 40%. Divinity is unaffected. If another Global Debuff is stronger, there is no extra gain.</p>';
  } else {
    const values = valuesFor(source, state, count);
    const rows = TARGETS.map((target) => {
      const entry = values[target.id];
      const base = fmtPct(entry.base);
      const enhanced = fmtPct(entry.enhanced);
      const selected = target.id === cardTarget.id ? ' class="is-selected"' : '';
      return `<tr${selected}><th scope="row">${esc(target.name)}</th><td>${base}</td><td>${enhanced}</td></tr>`;
    }).join('');
    document.getElementById('dialogTargets').innerHTML = `
      <table class="target-table">
        <thead><tr><th scope="col">Target</th><th scope="col">Base</th><th scope="col">Enhanced</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>`;
  }

  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
};

const fallbackCopy = (text) => {
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
};

const copyLink = () => {
  syncUrlNow();
  const text = window.location.href;
  const done = (ok) => toast(ok ? 'Link copied to clipboard' : 'Copy failed. You can use the address bar.');
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(() => done(true), () => done(fallbackCopy(text)));
  } else {
    done(fallbackCopy(text));
  }
};

const reset = () => {
  state = defaults();
  memory = {};
  pinned.clear();
  lastActive = new Set();
  selectedTarget = 'boss';
  filter.cat = 'all';
  filter.q = '';
  filter.classId = '';
  tabQueries = Object.create(null);
  const search = document.getElementById('search');
  if (search) search.value = '';
  updateSearchClear();
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore.
  }
  paintChips();
  paintClassFilter();
  updateAll();
  syncUrlNow();
  toast('All sources cleared');
};

/* Theme */

const applyTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  const toggle = document.getElementById('themeToggle');
  toggle.dataset.pos = theme === 'dark' ? '1' : '0';
  toggle.setAttribute('aria-checked', String(theme === 'dark'));
  toggle.setAttribute('title', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  const iconLink = document.querySelector('link[rel="icon"]');
  if (iconLink) iconLink.setAttribute('href', theme === 'light' ? 'favicon-light.svg' : 'favicon.svg');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#07080d' : '#eef0f7');
};

const initTheme = () => {
  let stored = null;
  try {
    stored = window.localStorage.getItem(THEME_KEY);
  } catch {
    // Ignore.
  }
  const theme = stored
    ?? (window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  applyTheme(theme);
};

const setTheme = (theme) => {
  if (document.documentElement.getAttribute('data-theme') === theme) return;
  applyTheme(theme);
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore.
  }
};

const toggleTheme = () => {
  setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
};

/* Events */

/** The source that owns the card containing `el`. */
const sourceOf = (el) => SOURCE_BY_ID[el.closest('.card').getAttribute('data-id')];

const bind = () => {
  const list = document.getElementById('list');
  list.addEventListener('click', (event) => {
    const segment = event.target.closest('.seg__btn');
    if (segment) {
      setStack(sourceOf(segment), Number(segment.getAttribute('data-n')));
      return;
    }
    const max = event.target.closest('[data-role="max"]');
    if (max) {
      const source = sourceOf(max);
      const clear = canClear(source) && displayCount(source) > 0;
      setNumber(source, clear ? 0 : sourceInput(source).max);
      return;
    }
    const info = event.target.closest('[data-role="info"]');
    if (info) {
      openInfo(sourceOf(info).id);
      return;
    }
    const head = event.target.closest('.group__head');
    if (head) {
      toggleGroup(head);
      return;
    }
    const toggle = event.target.closest('[data-role="toggle"]');
    if (toggle) {
      toggleSource(sourceOf(toggle));
      return;
    }
    const card = event.target.closest('.card');
    if (card && !event.target.closest('input, select, label, .stacks, .number, .card__details')) {
      const source = SOURCE_BY_ID[card.getAttribute('data-id')];
      if (source && refs[source.id]?.toggle) toggleSource(source);
    }
  });

  list.addEventListener('change', (event) => {
    const number = event.target.closest('[data-role="number"]');
    if (number) {
      setNumber(sourceOf(number), number.value);
      return;
    }
    const mode = event.target.closest('[data-role="mode-select"]');
    if (mode) {
      setMode(sourceOf(mode), mode.value);
      return;
    }
    const select = event.target.closest('[data-role="stack-select"]');
    if (select) setStack(sourceOf(select), Number(select.value));
  });

  list.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    const number = event.target.closest('[data-role="number"]');
    if (number) {
      event.preventDefault();
      number.blur();
    }
  });

  document.getElementById('chips').addEventListener('click', (event) => {
    const chip = event.target.closest('.chip-filter');
    if (!chip) return;
    switchTab(chip.getAttribute('data-cat'));
  });

  const search = document.getElementById('search');
  search.addEventListener('input', () => {
    filter.q = search.value;
    tabQueries[filter.cat] = filter.q;
    updateSearchClear();
    applyFilter();
  });
  document.getElementById('searchClear').addEventListener('click', () => {
    clearSearch();
    search.focus();
  });

  document.getElementById('targets').addEventListener('click', (event) => {
    if (event.target.closest('[data-target-controls]')) return;
    const card = event.target.closest('[data-target]');
    if (card) selectTarget(card.getAttribute('data-target'));
  });

  document.getElementById('classFilter').addEventListener('click', (event) => {
    const button = event.target.closest('[data-class]');
    if (!button) return;
    const id = button.getAttribute('data-class');
    filter.classId = filter.classId === id ? '' : id;
    paintClassFilter();
    applyFilter();
  });

  document.getElementById('valueSwitch').addEventListener('click', (event) => {
    const button = event.target.closest('[data-enhanced]');
    if (!button) return;
    state.__enhanced = button.getAttribute('data-enhanced') === 'true';
    updateAll();
  });

  document.getElementById('shieldType').addEventListener('click', (event) => {
    const button = event.target.closest('[data-shield]');
    if (!button) return;
    state.__shield = Number(button.getAttribute('data-shield')) || 0;
    updateAll();
  });

  document.getElementById('copyLink').addEventListener('click', copyLink);
  document.getElementById('reset').addEventListener('click', reset);
  document.getElementById('themeToggle').addEventListener('click', toggleTheme);

  const calcSwitch = document.getElementById('calcSwitch');
  calcSwitch.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    calcSwitch.dataset.pos = calcSwitch.dataset.pos === '0' ? '1' : '0';
    window.setTimeout(() => {
      window.location.href = calcSwitch.href;
    }, 200);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.activeElement === search && search.value) {
      clearSearch();
      search.blur();
    }
  });

  const dialog = document.getElementById('infoDialog');
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
};

/* Boot */

window.addEventListener('pagehide', syncUrlNow);
initTheme();
build();
bind();
paintChips();
updateAll();
applyFilter();

if (loaded.shared) toast('Shared loadout loaded');
