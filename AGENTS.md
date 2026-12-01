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
Destiny Data Compendium export (`docs/glossary.md`).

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
# Whole-model smoke: "221 sources | boss 0"
node -e "import('./assets/sources.js').then(m=>{const r=m.compute(m.defaults());console.log(m.SOURCES.length,'sources | boss',r.perTarget.boss.increase)})"

# Infographic Example 1: 3.27833984375 (+327.8%, ×4.28)
node -e "import('./assets/sources.js').then(m=>{const s=m.defaults();s['explosive-light']=true;s[m.modeKey(m.SOURCE_BY_ID['explosive-light'])]=1;s['weapon-surge']=3;s['activity-surge']=true;s['mask-of-bakris']=3;s['deadfall-tether']=true;s['well-of-radiance']=true;console.log(m.compute(s).perTarget.boss.increase)})"

# Vorpal by target and ammo: "0 0.2"
node -e "import('./assets/sources.js').then(m=>{const s={...m.defaults(),'vorpal-weapon':true};console.log(m.valueAt(m.SOURCE_BY_ID['vorpal-weapon'],s,0,'minor'),m.valueAt(m.SOURCE_BY_ID['vorpal-weapon'],s,0,'boss'))})"

# Weapons Stat 200: "0.15 0.15 0" (minors, bosses, champions)
node -e "import('./assets/sources.js').then(m=>{const s={...m.defaults(),'weapons-stat':200};console.log(m.valueAt(m.SOURCE_BY_ID['weapons-stat'],s,200,'minor'),m.valueAt(m.SOURCE_BY_ID['weapons-stat'],s,200,'boss'),m.valueAt(m.SOURCE_BY_ID['weapons-stat'],s,200,'champion'))})"

# Weaken + Expanding Abyss: "0.25 0.35 0.4"
node -e "import('./assets/sources.js').then(m=>{for (const tier of [15,30,35]) {const s={...m.defaults(),weaken:tier,'expanding-abyss':true};console.log(m.compute(s).perTarget.boss.increase)}})"

# Global Debuff overrides: "0.15 0.276 0.35"
node -e "import('./assets/sources.js').then(m=>{const base={...m.defaults(),'particle-reconstruction':5};const a={...base,divinity:true};const b={...base,weaken:15};const c={...base,weaken:30,'expanding-abyss':true};console.log(m.compute(a).perTarget.boss.increase,m.compute(b).perTarget.boss.increase,m.compute(c).perTarget.boss.increase)})"

# Surge provider + Radiant/Well: "0.25 0.3 0.25"
node -e "import('./assets/sources.js').then(m=>{const a={...m.defaults(),foetracer:true};const b={...m.defaults(),radiant:true};const c={...b,'well-of-radiance':true};console.log(m.compute(a).perTarget.boss.increase,m.compute(b).perTarget.champion.increase,m.compute(c).perTarget.champion.increase)})"

# Radiant grant + Well override: "0.2 0.3 0.25" (boss, champion, champion with Well)
node -e "import('./assets/sources.js').then(m=>{const a={...m.defaults(),'ember-of-torches':true};const b={...a,'well-of-radiance':true};console.log(m.compute(a).perTarget.boss.increase,m.compute(a).perTarget.champion.increase,m.compute(b).perTarget.champion.increase)})"

# Share-codec round trip (prints the token and the restored boss total)
node -e "import('./assets/sources.js').then(m=>{const s={...m.defaults(),__enhanced:false,__shield:2,__construct:2,'weapons-stat':150,'vorpal-weapon':true};s[m.modeKey(m.SOURCE_BY_ID['vorpal-weapon'])]=1;const t=m.encodeShare(s);const b=m.decodeShare(t);console.log(t,b['vorpal-weapon'],b.__shield,b.__construct,m.compute(b).perTarget.boss.increase.toFixed(3))})"

# Source well-formedness: "ok 221" (id, code, colour, icon|glyph, category, kind)
node -e "import('./assets/sources.js').then(m=>{const bad=m.SOURCES.filter(s=>!(s.id&&s.code&&s.name&&m.CATEGORY_BY_ID[s.cat]&&['toggle','stacks','stat'].includes(s.kind)&&(s.icon||s.glyph)));console.log(bad.length?'BAD '+bad.map(s=>s.id):'ok '+m.SOURCES.length)})"

# Armor pieces: "false true 0.33 2" (Promised trimmed, Wildwood kept, its minor total with Iron Battalion, Wrecker on shields)
node -e "import('./assets/sources.js').then(m=>{const s=m.sanitizeState({...m.defaults(),'field-expertise':1,'stable-resonance':true});const h={...s,'weapons-stat':200,'primary-honing':true};console.log(Boolean(s['stable-resonance']),Boolean(s['field-expertise']),m.compute(h).perTarget.minor.increase.toFixed(2),m.valueAt(m.SOURCE_BY_ID.wrecker,{...m.defaults(),wrecker:true},0,'shield'))})"
```

`assets/app.js` only runs in a browser. The checks that catch real regressions:

1. Load with no state: hero is `0%`, Boss is selected, and all five other target cards show
   `0%`.
2. Enable Surrounded and choose the GL/RL impact mode: enhanced shows `+47%`; Base shows
   `+40%`; Details lists both for all six targets.
3. Enable Vorpal (Heavy), then select Minors: the card shows `0%` and
   `Does not apply to Minors`; Boss shows `+10%`.
4. Set Weapons Stat to 200: Minors and Bosses both show `+15%`. Select a construct and set
   Construct type to Stasis Crystal: Häkke shows `+45%`; Kinetic/Vorpal cards show
   `Vehicles only`.
5. Set Shield element to Matching: the shield target jumps to a large total and the
   Shield damage type card shows `+200%` with `Combatant Shields only`.
6. Reproduce Example 1 in the UI: hero `+327.8%`, multiplier `×4.28`.
7. Search `vorpal` shows one card; category chips filter; Active keeps a toggled-off card
   pinned until the chip is reset. Search is owned by the active tab: switching chips
   clears the box, and switching back restores that tab's own query.
8. Copy link, reload: enhanced/base, shield element, construct type, stacks and modes all
   survive. Reset returns to All, Boss and `0%`.
9. Toggle the theme and reload: the theme survives and the favicon swaps. Check both
   themes and a narrow viewport. A clean load logs nothing to the console.
10. Enable Ember of Torches: its card reads `Radiant` with `Grants Radiant`, the
    Radiant card turns active with `Granted by Ember of Torches`, and the hero shows `+20%`
    (`+30%` on Champions). Adding Well of Radiance makes Well win (`+25%`) and both chips
    report the Champion override. Clicking the Radiant card while it is granted toasts
    `Radiant is granted by an active source`.
11. Enable Lumina: its card reads `Blessing` with `Grants Blessing of the Sky`,
    the Blessing card turns active with `Granted by Lumina`, and the hero shows `+35%`.
    Adding Boots of the Assembler keeps `+35%` (one Empowering slot). Clicking the Blessing
    card while it is granted toasts `Blessing of the Sky is granted by an active source`.
12. Enable Wildwood 4 pcs: it is two set bonuses (its own 2-piece and 4-piece bonus), so
    every other set card dims and reads `2 set bonuses equipped`, and clicking one toasts
    `Two set bonuses are already equipped`. With it off, Promised 2 pcs and Techsec 2 pcs
    both fit and a third set reads `2 set bonuses equipped` too. One 2-piece alone leaves
    three pieces, so a 4-piece card reads `A 4-piece bonus needs 4 pieces` and toasts
    `A 4-piece set bonus needs 4 armor pieces`. Set Weapons Stat to 200 and enable Iron
    Battalion: Minors show `+28.8%` and Bosses `+15%`.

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
- `assets/og-image.png` — 1200×630 social card, rendered by
  `scripts/generate-og-image.py` (Pillow + NumPy; same renderer as the damage-resist
  calculator's card, so the two previews match). Neither the site nor the checks need it.
- `favicon.svg` / `favicon-light.svg` — dark/light crosshair icons.

Data flow: `state` → `compute(state)` → `{ perTarget, activeCount, enhanced, shieldType,
construct }` → `renderResults()` plus per-card patches. The DOM is built once from HTML
templates and cached in `refs`/`groupRefs`/`targetRefs`; `updateAll()` only toggles classes
and updates text. Do not reintroduce full re-renders.

## Targets and display

`TARGETS` order is Bosses, Minors, Majors, Champions & Minibosses, Constructs, Combatant
Shields. Boss is the hero by default; clicking a target card promotes it and the previous
hero joins the grid. `selectedTarget` is view state and is not shared.

The five cards form a 2-column grid with Champions & Minibosses as the full-width card in
the middle row (`grid-row: 2`); an odd count of half-width cards spans its last row via the
`is-last` class, which `renderResults()` toggles.

Cards show the value for the selected target, **except single-target cards**: a source whose
`targets` is exactly `['shield']` or `['construct']` shows that target's value regardless of
the hero. The chip reads `Combatant Shields only` / `Constructs only`. Each card keeps its
description in a `?` hint (`.hint`) instead of a visible footer, and the same text is exposed
to assistive tech through `aria-describedby`.

## Source data model

Each `SOURCES` entry is a plain object:

- `id` — kebab-case, permanent (DOM ids, storage keys, state keys).
- `code` — permanent 2–4 character share-link code. Never change or reuse one; missing or
  duplicate codes log a console warning at module load.
- `cat` — must exist in `CATEGORIES`. The seven categories are Court's Stacking Damage
  Buffs Guide categories, in guide order: Global Debuffs, Empowering Buffs, Weapon Surges,
  Amplification Modifiers, Exotics Intrinsics, Weapon Perks, World & Activity. Origin traits
  live in Weapon Perks; artifact and raid/location mods sit in the guide category that owns
  their mechanic. Armor set bonuses sit in Amplification Modifiers: they modify weapon
  damage directly and stack with everything, which is the guide's row for that.
- `sub` — the source type a card belongs to. The sub-sections are source categories, never
  damage tiers, and always appear in this order: `Effects` (the generic slot and misc cards,
  first), `Abilities`, `Exotic Armor`, `Armor Sets`, `Exotic Weapons`, `Weapon Perks`,
  `Origin Traits`, `Artifact Perks`, `Raid & Location Mods`, `Activity Modifiers`, `Boons`.
  Only the groups a category needs are rendered; a category with a single sub-section shows
  no heading. Sort alphabetically by `name` inside a sub-section.
- `name`, `note` (card subtitle), `info` (dialog body, PvE-only), `detail` (extra nuance).
- `icon` (Bungie CDN URL via `pic()`) or `glyph` (must exist in `GLYPHS` in `app.js`;
  falls back to the weapon glyph), `color` from palette `C`. Set `mono: true` when the
  icon is a white glyph (activity skull icons) so it is inverted in the light theme.
- `kind` — `toggle`, `stacks` or `stat`:
  - `stacks: { options | input, initial, labels?, label?, prefix? }` — `label` is the compact unit shown above the control; `prefix` is a small `x` before numeric inputs.
  - `stat: { initial, input }` — always applied.
- `mode: { key, options, labels, initial }` — one extra compact select for two-dimensional
  perks (Vorpal ammo, Elemental Honing alignment, Explosive Light weapon, Kinetic ammo,
  Ambush weapon, Adagio weapon, Box Breathing weapon, Weapons Stat ammo, etc.).
  `hideMode: true` hides the card select when another UI control owns the state
  (`shield-damage-type`).
- `targets` — target ids the effect applies to; omitted = all six. Use the exported
  `ALL`/`NO_BOSS`/`BOSSISH`/`SHIELDS_ONLY`/`CONSTRUCTS_ONLY` helpers.
- `group` — stacking bucket:
  - default = multiplicative,
  - `global` / `empowering` / `surge` / `activity` = highest-only,
  - `melee` = additive with other melee bonuses.
- `weakenGrant` — a source that grants Weaken instead of contributing damage directly
  (`15`, `30` or `35`). Its card shows `Weaken`; the generic `weaken` card applies the
  bonus. Use `weakenTier`, `highestWeakenProvider`, `expandedWeaken` and
  `expandingAbyssGain` from the module.
- `surgeGrant` — a source that grants Weapon Surge. May be a number or a function of state
  (for selectable surge tiers). Its card shows `Surge xN`; the generic `weapon-surge` card
  applies the bonus. Use `surgeTier`, `highestSurgeProvider`, `surgeGrantFor` and
  `surgeBonusFor`.
- `classes` — optional Hunter/Titan/Warlock restriction for class-locked sources (exotic
  armor and weapons, and class abilities). The single class filter in the Results panel
  filters with `matchesClass`.
- `radiant: true` — marks Radiant and every source that grants it (Song of Flame, Ember of
  Torches, Facet of Dawn, …). A provider has **no** `group` and **no** `bonus`: it keeps the
  generic `radiant` card active, and that card applies `radiantBonusFor` (20%, 30% against
  Champions). Providers show `Radiant` and `Grants Radiant`. Every provider is skipped for
  Champions while Well of Radiance is active.
- `blessing: true` — marks Blessing of the Sky and every source that grants it (Lumina and
  Boots of the Assembler). A provider has **no** `group` and **no** `bonus`: it keeps the
  generic `blessing-of-the-sky` card active, and that card applies the 35% Empowering bonus.
  Providers show `Blessing` and `Grants Blessing of the Sky`.
- Granted buff cards are one mechanism: `grantCard(source)` returns the card a source is
  tied to (its own id for the card, the card id for a provider, `''` otherwise), and
  `grantActive(state, card)` / `grantProvider(state, card)` answer whether the card is on
  and which provider is granting it. Add a new granted buff with a flag, a data entry and
  the matching `grantCard()` branch — never with per-buff copies of these helpers.
- `modifierOnly: true` — the source displays a value but is skipped by `compute()`
  (`expanding-abyss`). Its `bonus` is for the card/dialog only.
- `penalty: true` — the source lowers damage (`bipod`, −25%). Negative bonuses are allowed
  by `compute()` and the card is never dimmed as "zero".
- `bossScale` — final multiplier applied to this source on Bosses (Lucky Pants and
  Peacekeepers use `0.67`).
- `armorSet` (set id) and `setPieces` (`2` or `4`) — an armor set bonus. Five armor slots
  hold one exotic and four set pieces, so a build fits one 4-piece bonus (which brings its
  own 2-piece bonus) or two 2-piece bonuses. The Results panel locks a bonus that no longer
  fits and counts the equipped ones (`setRoom`, `setBonusesEquipped`, `SET_PIECES`,
  `isArmorSet`).
- `bonus(state, count, target, enhanced)` → fraction (`0.25`, not `25`). `count` is the
  source's stack/stat value; read another control's mode with `modeAt(state, id)` or
  `modeIs(state, id, index)`.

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
  Armor surge mods stop at x3 (10/17/22%); x4 (25%) comes from exotic/artifact sources.
- **Radiant / Well of Radiance**: the generic `radiant` card applies 20% normally and 30%
  against Champions; it is active when toggled by hand or when any `radiant` source grants
  it (its chip reads `Granted by X`). Well of Radiance's 25% overrides Radiant against
  Champions (target-specific block).
- **Blessing of the Sky**: the generic `blessing-of-the-sky` card applies a flat 35%; it is
  active when toggled by hand or when Lumina or Boots of the Assembler grants it (chip
  `Granted by X`). It shares the `empowering` group, so Empowering buffs stay highest-only
  with Radiant, Well of Radiance and the rest.
- **Activity boons**: Full Throttle, Heavyweight, Shot Caller, Air Superiority, Slayer, Carousel
  of Pain and Focused Fire are default-group multiplicative modifiers, not `activity`-group sources.
- `melee` bonuses add together, then multiply with the rest.
- **Weapons Stat**: Primary/Special `0.15% × stat`, Heavy `0.10% × stat`.
  - Minors/Majors: `min(stat, 100)`.
  - Bosses: `max(0, stat − 100)`.
  - Champions/Minibosses, shields and constructs: `0`.
- **Kinetic Intrinsic**: Primary 10%, Special 15%; not Bosses; vehicles only among
  constructs.
- **Vorpal Weapon**: Primary 20%, Special 15%, Heavy 10%; Champions/Minibosses, Bosses,
  shields and vehicles only.
- **Redirection**: 33/66/100% at 1/2/3 stacks (enhanced 50/100); Majors,
  Champions/Minibosses, Bosses and vehicles only (not other constructs).
- **Deconstruct**: 40% to constructs and vehicles only.
- **Häkke Breach Armaments**: Vehicle/Automaton 15%, Turret/Sentry/Emplacement 30%,
  Stasis Crystal 45%; constructs only; follows the Construct type selector.
- **Shield damage type**: Kinetic ×1, non-matching element +100%, matching element +200%;
  shields only.
- **Armor sets**: five armor slots hold one exotic and four set pieces, so a build fits one
  4-piece bonus (which brings its own 2-piece bonus) or two 2-piece bonuses: `setBonusesEquipped`
  reports 2 in both cases and a lone 2-piece reports 1. Set bonuses are plain multiplicative
  sources with no `group`. Values: Stable Resonance (Promised 2 pcs)
  7%; High Noon (TM Custom 4 pcs) 7% weakspot, 15% with Tex Balanced Stock; Down the Line
  (Pantheos Resplendent 4 pcs) 15% on Minors and Majors; Field Expertise (Wildwood 4 pcs)
  3.5/7/8/9/10% at x1–x5 on non-boss combatants; Primary Honing (Iron Battalion 2 pcs)
  0.03% per Weapons Stat point up to 100, then 4.75/6.6/8.35/10.2/12% at 120–200;
  Augmented Armaments (Spacewalk 2 pcs) 15% with Primary ammo vs Disoriented combatants;
  Wrecker (Techsec 2 pcs) 200% Kinetic vs shields and 15% vs constructs; Blade Focus
  (Sage Protector 4 pcs) 10% for Swords.
- `bossScale` is applied to the source's factor after the bonus: `(1 + bonus) × scale`.
- Enhanced values are the compendium's `↑` values; base values are the unmarked numbers.
  The toggle is global.
- `compute()` must keep every value finite and never below −100%; a huge stacked build can
  reach very large numbers but must not produce `NaN` or `Infinity` except where the
  underlying data is infinite. Only a `penalty` source (Bipod) may make a total negative.

## State, sharing and limits

- `state` is a flat object. Keys: `stateKey(source)` (the id), `modeKey(source)`
  (`__mode:<id>`), `__enhanced` (default `true`), `__shield` (index into `SHIELD_TYPES`,
  default `0`), `__construct` (index into `CONSTRUCTS`, default `0`).
- `defaults()` builds it; `sanitizeState()` clamps anything loaded from storage or a link.
  `sanitizeState` forces `shield-damage-type` on exactly when `__shield > 0`, so the
  results selector is the single source of truth. It also drops armor set bonuses that no
  longer fit the five pieces, keeping the larger tier first.
- `app.js` keeps a separate `memory` of the last stack count per card, so toggling a card
  off and on restores the previous selection, and an inactive card still displays the value
  it would contribute.
- `isCounted()` (exported) treats a stat source as active when its value is non-zero
  (Weapons Stat is therefore visible under the Active filter when set). `app.js` wraps it as
  `cardActive()`, and `compute().activeCount` uses the same rule.
- Persistence: `localStorage` key `d2wd:state:v1`, mirror URL parameter `?s=`, theme key
  `d2wd:theme:v1`. The URL is updated synchronously on every state change and on
  `pagehide`, so a reload cannot pick up a stale token.
- Share payload is base64url of newline-separated `code,value,mode` rows with defaults
  omitted. Special rows: `__e,0` (base values), `__s,<index>` (shield element),
  `__c,<index>` (construct type). Unknown codes are ignored, and a decode is always passed
  through `sanitizeState()`. The generic `radiant` and `blessing-of-the-sky` cards encode
  their manual toggle only, so a grant keeps travelling through its provider.
- The shield element selector activates `shield-damage-type` when non-Kinetic and clears it
  back to Kinetic when the source is toggled off.
- `filter.q` is view state that belongs to the active category chip; `tabQueries` keeps one
  query per chip so `switchTab()` clears the search box on a tab change and restores the
  query when returning. Neither is saved or shared; Reset empties both.

## Conventions

- All bonus values inside `sources.js` are fractions; comments keep the percent formulas
  next to the helpers.
- Descriptions are PvE-only and say "combatants" rather than "enemies".
  `note` is a short subtitle and must not repeat the control's stack labels.
- Use plain `/* Section */` headings. Comment only non-obvious math or behaviour.
- New colours belong in palette `C`; do not hardcode hex values in `app.js`. A category's
  colour is its group accent and chip. Each source keeps its own accent by type: exotic
  weapons and armor gold, weapon perks violet, origin traits green, artifact and raid mods
  teal, activity green. `Effects` and `Abilities` cards use their category accent, except
  Weapons Stat, Kinetic Intrinsic and Shield damage type, which keep the neutral, kinetic
  and shield tints.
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
- Armor sets live in Amplification Modifiers and carry no `group`: they are plain
  multiplicative sources. Do not fold the 4-piece bonus into its 2-piece row or skip
  `setPieces`; the five-piece budget is the whole point of the mechanic. Only outgoing
  weapon-damage rows belong here (Resonance Redirection, Balestra's Exhaust and every
  resistance bonus stay out).
- `Weapons Stat` gives 0 to Champions/Minibosses, shields and constructs. Do not restore
  the old boss-formula approximation; the DDC applies points 101–200 to Bosses only.
- The generic `weaken` card, `divinity` and `particle-reconstruction` are in the `global`
  group; do not move them into the multiplicative weapon-perk bucket. Weaken providers
  (`weakenGrant`) have no group and no direct `bonus`.
- Surge providers (`surgeGrant`) sit in their source sub-section (Exotic Armor or Artifact
  Perks), not with the generic card. The generic `weapon-surge` card is the only `surge`
  group contributor.
- Radiant providers (`radiant: true`) have no `group` and no `bonus`: do not give them their
  own percentage. The generic `radiant` card is the only `empowering` group contributor for
  the buff, keeps itself active while a provider is on, and refuses to toggle off
  (`Radiant is granted by an active source`). Blessing of the Sky works the same way with
  `blessing: true` and the generic `blessing-of-the-sky` card (Lumina, Boots of the
  Assembler).
- The class filter lives in the Results panel next to Shield element and Construct type, and
  uses `matchesClassFilter`; active sources stay visible even when they do not match the
  selected class, so the total never hides a contributor. It is hidden in the Active view.
- Keep stack option labels free of damage percentages; `cleanLabel` strips them at render
  time, but the data should be clean and the unit goes in `stacks.label`.
- Do not add a `blockedBy` list to `particle-reconstruction`: its override depends on the
  raw Weaken tier (>=30) and Divinity, so `isBlocked`/`blockerOf` special-case it.
- The Results panel is intentionally a hero + cards, not a gauge: damage increase has no
  upper bound.
