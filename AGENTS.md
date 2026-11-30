# AGENTS.md

Guidance for coding agents working on this repository. This is the repository's only agent
instruction file — keep it current instead of adding a duplicate under `.github/` or
elsewhere.

Commit subjects are terse but their bodies document why a rule exists. Read `git log`
before changing modelled behaviour.

## What this is

A static, dependency-free Destiny 2 PvE **weapon damage increase** calculator
(<https://revadike.github.io/d2wdcalculator/>). It mirrors the community "Stacking Damage
Buffs Guide" (`docs/stacking.png`, `docs/stacking.md`) and transcribes perk values from the
Destiny Data Compendium / Owl Sector export (`docs/glossary.md`).

There is no framework, bundler, package dependency or runtime build step:
`index.html` loads `assets/app.js` as an ES module, which imports `assets/sources.js`.

## Commands

| Task | Command |
| --- | --- |
| Serve locally | `npx serve` from the repo root (any static server works) |
| Syntax check | `node --check assets/sources.js` and `node --check assets/app.js` |
| Whole-model smoke | `node -e "import('./assets/sources.js').then(m=>{const r=m.compute(m.defaults());console.log(m.SOURCES.length,'sources | boss',r.perTarget.boss.increase)})"` |

- `file://` does not work: ES modules are blocked by the browser.
- There is no `npm install` step, no test runner, no build and no lint config.
  `package.json` exists only to set `"type": "module"` for the Node scripts.
- `assets/sources.js` has no DOM or browser dependencies, so it can be imported and
  exercised in Node. Use that instead of a test runner:

```bash
# Whole-model smoke: "124 sources | boss 0"
node -e "import('./assets/sources.js').then(m=>{const r=m.compute(m.defaults());console.log(m.SOURCES.length,'sources | boss',r.perTarget.boss.increase)})"

# Infographic Example 1: 3.27833984375 (+327.8%, ×4.28)
node -e "import('./assets/sources.js').then(m=>{const s=m.defaults();s['explosive-light']=true;s[m.modeKey(m.SOURCE_BY_ID['explosive-light'])]=1;s['weapon-surge']=3;s['activity-surge']=true;s['mask-of-bakris']=3;s['deadfall-tether']=true;s['well-of-radiance']=true;console.log(m.compute(s).perTarget.boss.increase)})"

# Vorpal by target and ammo: "0 0.2"
node -e "import('./assets/sources.js').then(m=>{const s={...m.defaults(),'vorpal-weapon':true};console.log(m.valueAt(m.SOURCE_BY_ID['vorpal-weapon'],s,0,'minor'),m.valueAt(m.SOURCE_BY_ID['vorpal-weapon'],s,0,'boss'))})"

# Weapons Stat 200: "0.15 0.15 0.15" (minors, bosses, champions)
node -e "import('./assets/sources.js').then(m=>{const s={...m.defaults(),'weapons-stat':200};console.log(m.valueAt(m.SOURCE_BY_ID['weapons-stat'],s,200,'minor'),m.valueAt(m.SOURCE_BY_ID['weapons-stat'],s,200,'boss'),m.valueAt(m.SOURCE_BY_ID['weapons-stat'],s,200,'champion'))})"

# Weaken + Expanding Abyss: "0.25 0.35 0.4"
node -e "import('./assets/sources.js').then(m=>{for (const tier of [15,30,35]) {const s={...m.defaults(),weaken:tier,'expanding-abyss':true};console.log(m.compute(s).perTarget.boss.increase)}})"

# Global Debuff overrides: "0.15 0.276 0.35"
node -e "import('./assets/sources.js').then(m=>{const base={...m.defaults(),'particle-reconstruction':5};const a={...base,divinity:true};const b={...base,weaken:15};const c={...base,weaken:30,'expanding-abyss':true};console.log(m.compute(a).perTarget.boss.increase,m.compute(b).perTarget.boss.increase,m.compute(c).perTarget.boss.increase)})"

# Share-codec round trip (prints the token and the restored boss total)
node -e "import('./assets/sources.js').then(m=>{const s={...m.defaults(),__enhanced:false,__shield:2,__construct:2,'weapons-stat':150,'vorpal-weapon':true};s[m.modeKey(m.SOURCE_BY_ID['vorpal-weapon'])]=1;const t=m.encodeShare(s);const b=m.decodeShare(t);console.log(t,b['vorpal-weapon'],b.__shield,b.__construct,m.compute(b).perTarget.boss.increase.toFixed(3))})"

# Source well-formedness: "ok 124" (id, code, colour, icon|glyph, category, kind)
node -e "import('./assets/sources.js').then(m=>{const bad=m.SOURCES.filter(s=>!(s.id&&s.code&&s.name&&m.CATEGORY_BY_ID[s.cat]&&['toggle','stacks','stat'].includes(s.kind)&&(s.icon||s.glyph)));console.log(bad.length?'BAD '+bad.map(s=>s.id):'ok '+m.SOURCES.length)})"
```

`assets/app.js` only runs in a browser. The checks that catch real regressions:

1. Load with no state: hero is `0%`, Boss is selected, and all five other target cards show
   `0%`.
2. Enable Surrounded: enhanced shows `+47%` with a gold `↑`; Base shows `+40%`; Details
   lists both for all six targets.
3. Enable Vorpal (Heavy), then select Minors: the card shows `0%` and
   `Does not apply to Minors`; Boss shows `+10%`.
4. Set Weapons Stat to 200: Minors and Bosses both show `+15%`. Select a construct and set
   Construct type to Stasis Crystal: Häkke shows `+45%`; Kinetic/Vorpal cards show
   `Vehicles only`.
5. Set Shield element to Matching: the shield target jumps to a large total and the
   Shield damage type card shows `+200%` with `Combatant Shields only`.
6. Reproduce Example 1 in the UI: hero `+327.8%`, multiplier `×4.28`.
7. Search `vorpal` shows one card; category chips filter; Active keeps a toggled-off card
   pinned until the chip is reset.
8. Copy link, reload: enhanced/base, shield element, construct type, stacks and modes all
   survive. Reset returns to All, Boss and `0%`.
9. Toggle the theme and reload: the theme survives and the favicon swaps. Check both
   themes and a narrow viewport. A clean load logs nothing to the console.

Deployment: GitHub Pages publishes `master` verbatim from the repository root (legacy
build, `.nojekyll`). There is no CI, so a push is a release.

## Architecture

- `index.html` — static shell. All ids, ARIA labels, metadata, Open Graph/Twitter tags and
  JSON-LD live here.
- `assets/sources.js` — the source of truth: targets, categories, source data, stacking
  groups, state helpers, the per-target engine and the share codec. Pure module, imports
  nothing.
- `assets/app.js` — every DOM/UX concern: glyphs, theme, hero and target cards, rendering,
  events, persistence, URL sync, toasts, dialog. Imports only from `sources.js`.
- `assets/styles.css` — CSS custom properties for dark (`:root`) and light
  (`html[data-theme='light']`), plus the hero/target-card additions at the end. Per-card
  accents are injected as `--cat-dark`/`--cat-light` by `accentFor()`.
- `docs/` — reference only (`stacking.png`, `stacking.md`, `glossary.md`,
  `combatants.md`, `combatants.png`, `perks.txt`, `origintraits.txt`). The site never
  reads it; editing it changes nothing.
- `assets/og-image.png` — 1200×630 social card.
- `favicon.svg` / `favicon-light.svg` — dark/light crosshair icons.

Data flow: `state` → `compute(state)` → `{ perTarget, activeCount, enhanced, shieldType,
construct }` → `renderResults()` plus per-card patches. The DOM is built once from HTML
templates and cached in `refs`/`groupRefs`/`targetRefs`; `updateAll()` only toggles classes
and updates text. Do not reintroduce full re-renders.

## Targets and display

`TARGETS` order is Bosses, Minors, Majors, Champions/Minibosses, Combatant Shields,
Constructs & Vehicles. Boss is the hero by default; clicking a target card promotes it and
the previous hero joins the grid. `selectedTarget` is view state and is not shared.

Cards show the value for the selected target, **except single-target cards**: a source whose
`targets` is exactly `['shield']` or `['construct']` shows that target's value regardless of
the hero. The chip reads `Combatant Shields only` / `Constructs & Vehicles only`.

## Source data model

Each `SOURCES` entry is a plain object:

- `id` — kebab-case, permanent (DOM ids, storage keys, state keys).
- `code` — permanent 2–4 character share-link code. Never change or reuse one; missing or
  duplicate codes log a console warning at module load.
- `cat` — must exist in `CATEGORIES`.
- `name`, `note` (card subtitle), `info` (dialog body, PvE-only), `detail` (extra nuance).
- `icon` (Bungie CDN URL via `pic()`) or `glyph` (must exist in `GLYPHS` in `app.js`;
  falls back to the weapon glyph), `color` from palette `C`.
- `kind` — `toggle`, `stacks` or `stat`:
  - `stacks: { options | input, initial, labels? }`
  - `stat: { initial, input }` — always applied.
- `mode: { key, options, labels, initial }` — one extra compact select for two-dimensional
  perks (Vorpal ammo, Elemental Honing alignment, Explosive Light weapon, Kinetic ammo,
  Ambush weapon, Adagio weapon, Box Breathing weapon, Weapons Stat weight, etc.).
  `hideMode: true` hides the card select when another UI control owns the state
  (`shield-damage-type`).
- `targets` — target ids the effect applies to; omitted = all six. Use the exported
  `ALL`/`RANKS`/`NO_BOSS`/`BOSSISH`/`SHIELDS_ONLY`/`CONSTRUCTS_ONLY` helpers.
- `group` — stacking bucket:
  - default = multiplicative,
  - `global` / `empowering` / `surge` / `activity` = highest-only,
  - `melee` = additive with other melee bonuses.
- `weakenGrant` — a source that grants Weaken instead of contributing damage directly
  (`15`, `30` or `35`). Its card shows `Weaken N%`; the generic `weaken` card applies the
  bonus. Use `weakenTier`, `highestWeakenProvider`, `expandedWeaken` and
  `expandingAbyssGain` from the module.
- `modifierOnly: true` — the source displays a value but is skipped by `compute()`
  (`expanding-abyss`). Its `bonus` is for the card/dialog only.
- `bossScale` — final multiplier applied to this source on Bosses (Lucky Pants and
  Peacekeepers use `0.67`).
- `bonus(state, count, target, enhanced)` → fraction (`0.25`, not `25`). `count` is the
  source's stack/stat value; read modes with `modeIndex(state, source)` or the raw
  `state[modeKey(source)]`.

Use `pick(base, enhanced)` for fixed bonuses, `stackPick(values, enhancedValues)` for stack
options, and `lerp` for continuous fields.

## Math invariants

These rules are the product. The footer copy in `index.html`, the card `info`/`detail`
strings and the README restate them.

- `totalIncrease(target) = ∏(1 + bonus) − 1`; `compute()` returns both the increase and the
  multiplier for every target.
- Groups `global`, `empowering`, `surge`, `activity`: only the strongest active source in
  the group counts per target. Weaker cards show `Superseded by X` (or `Only the strongest
  in this group counts` when equal).
- **Global Debuffs:** the generic `weaken` card contributes the manual tier or the highest
  active `weakenGrant` (15/30/35). Divinity is a separate Vex Cage debuff (15% for all
  sources, 30% for Divinity itself), not Weaken. Particle Reconstruction is 5–27.6% but is
  removed when Divinity or any 30%+ raw Weaken is active; a 15% Weaken does not block it.
- **Expanding Abyss:** `modifierOnly`; with it active, Weaken is raised for Void damage
  (15→25, 30→35, 35→40) and the generic Weaken card contributes the raised tier. It never
  affects Divinity. The card displays `raw→expanded` and the chip reports when another
  Global Debuff is already stronger.
- Armor/Exotic/Artifact surges share one `surge` bucket; **Activity Surge is a separate
  bucket** and stacks with it. Overcharge shares the `activity` bucket with Activity Surge.
- `melee` bonuses add together, then multiply with the rest.
- **Weapons Stat**: Primary/Special `0.15% × stat`, Heavy `0.10% × stat`.
  - Minors/Majors: `min(stat, 100)`.
  - Champions/Minibosses and Bosses: `max(0, stat − 100)`.
  - Shields/Constructs: the boss formula (documented approximation).
- **Kinetic Intrinsic**: Primary 10%, Special 15%; not Bosses; vehicles only among
  constructs.
- **Vorpal Weapon**: Primary 20%, Special 15%, Heavy 10%; Champions/Minibosses, Bosses,
  shields and vehicles only.
- **Redirection**: 33/66/100% at 1/2/3 stacks (enhanced 50/100); Majors,
  Champions/Minibosses, Bosses and constructs.
- **Deconstruct**: 40% to Champions/Minibosses, Bosses and constructs (not Minors/Majors
  or shields).
- **Häkke Breach Armaments**: Vehicle/Automaton 15%, Turret/Sentry/Emplacement 30%,
  Stasis Crystal 45%; constructs only; follows the Construct type selector.
- **Shield damage type**: Kinetic ×1, non-matching element +100%, matching element +200%;
  shields only.
- `bossScale` is applied to the source's factor after the bonus: `(1 + bonus) × scale`.
- Enhanced values are the compendium's `↑` values; base values are the unmarked numbers.
  The toggle is global.
- `compute()` must keep every value finite and non-negative; a huge stacked build can reach
  very large numbers but must not produce `NaN` or `Infinity` except where the underlying
  data is infinite.

## State, sharing and limits

- `state` is a flat object. Keys: `stateKey(source)` (the id), `modeKey(source)`
  (`__mode:<id>`), `__enhanced` (default `true`), `__shield` (index into `SHIELD_TYPES`,
  default `0`), `__construct` (index into `CONSTRUCTS`, default `0`).
- `defaults()` builds it; `sanitizeState()` clamps anything loaded from storage or a link.
  `sanitizeState` forces `shield-damage-type` on exactly when `__shield > 0`, so the
  results selector is the single source of truth.
- `app.js` keeps a separate `memory` of the last stack count per card, so toggling a card
  off and on restores the previous selection, and an inactive card still displays the value
  it would contribute.
- `cardActive()` treats a stat source as active when its value is non-zero (Weapons Stat is
  therefore visible under the Active filter when set). `compute().activeCount` uses the same
  rule.
- Persistence: `localStorage` key `d2wd:state:v1`, mirror URL parameter `?s=`, theme key
  `d2wd:theme:v1`. The URL is updated synchronously on every state change and on
  `pagehide`, so a reload cannot pick up a stale token.
- Share payload is base64url of newline-separated `code,value,mode` rows with defaults
  omitted. Special rows: `__e,0` (base values), `__s,<index>` (shield element),
  `__c,<index>` (construct type). Unknown codes are ignored, and a decode is always passed
  through `sanitizeState()`.
- The shield element selector activates `shield-damage-type` when non-Kinetic and clears it
  back to Kinetic when the source is toggled off.

## Conventions

- All bonus values inside `sources.js` are fractions; comments keep the percent formulas
  next to the helpers.
- Descriptions are PvE-only and say "combatants" rather than "enemies".
  `note` is a short subtitle and must not repeat the control's stack labels.
- Use plain `/* Section */` headings. Comment only non-obvious math or behaviour.
- New colours belong in palette `C`; do not hardcode hex values in `app.js`.
- Prefer Bungie manifest icons only when the item exists in the manifest; otherwise keep a
  glyph rather than borrowing an unrelated icon. Use `pic('Name')` and add the URL to `PIC`.
- Every interpolated string written into HTML goes through `esc()`.
- Accessibility is a requirement: `aria-pressed` on toggles and value switches, labelled
  controls, keyboard-operable cards and target cards, and the Details dialog.
- Enhanced values are the default; the Base switch is a global view of every perk at once.
  Do not add per-card enhanced switches.

## Traps

- Do not change an existing `id` or `code`: old share links and saved states depend on them.
- `shield-damage-type` has `hideMode: true`; its state is driven by `__shield`, not
  `__mode:shield-damage-type`. Do not render a second mode select for it.
- Single-target cards (`targets` of length 1) display their own target, not the hero. That
  is why Häkke shows the construct value while Boss is selected.
- `bossScale` applies to the whole source factor; do not add it to the card value. The chip
  `Bosses take 33% less` explains it.
- `docs/stacking.md` and `docs/glossary.md` are large; search them, do not read them
  wholesale. `docs/` is never loaded by the site.
- `Weapons Stat` uses the boss formula for Champions/Minibosses by design; the stacking
  infographic names only Boss combatants. Keep the note in `info`/`detail` accurate.
- The generic `weaken` card, `divinity` and `particle-reconstruction` are in the `global`
  group; do not move them into the multiplicative weapon-perk bucket. Weaken providers
  (`weakenGrant`) have no group and no direct `bonus`.
- Do not add a `blockedBy` list to `particle-reconstruction`: its override depends on the
  raw Weaken tier (>=30) and Divinity, so `isBlocked`/`blockerOf` special-case it.
- The Results panel is intentionally a hero + cards, not a gauge: damage increase has no
  upper bound.
