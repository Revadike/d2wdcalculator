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
| DDC changelog | `node scripts/ddc-changes.mjs` (see [DDC update workflow](#ddc-update-workflow)) |
| Whole-model smoke | `node -e "import('./assets/sources.js').then(m=>{const r=m.compute(m.defaults());console.log(m.SOURCES.length,'sources | boss',r.perTarget.boss.increase)})"` |

- `file://` does not work: ES modules are blocked by the browser.
- There is no `npm install` step, no test runner, no build and no lint config.
  `package.json` exists only to set `"type": "module"` for the Node scripts.
- `assets/sources.js` has no DOM or browser dependencies, so it can be imported and
  exercised in Node. Use that instead of a test runner:

```bash
# Whole-model smoke: "298 sources | boss 0"
node -e "import('./assets/sources.js').then(m=>{const r=m.compute(m.defaults());console.log(m.SOURCES.length,'sources | boss',r.perTarget.boss.increase)})"

# Infographic Example 1: 3.27833984375 (+327.8%, ×4.28)
node -e "import('./assets/sources.js').then(m=>{const s=m.defaults();s['explosive-light']=true;s[m.modeKey(m.SOURCE_BY_ID['explosive-light'])]=1;s['weapon-surge']=3;s['activity-surge']=true;s['mask-of-bakris']=3;s['deadfall-tether']=true;s['well-of-radiance']=true;console.log(m.compute(s).perTarget.boss.increase)})"

# Vorpal by target and ammo: "0 0.2"
node -e "import('./assets/sources.js').then(m=>{const s={...m.defaults(),'vorpal-weapon':true};console.log(m.valueAt(m.SOURCE_BY_ID['vorpal-weapon'],s,0,'minor'),m.valueAt(m.SOURCE_BY_ID['vorpal-weapon'],s,0,'boss'))})"

# Moebius Quiver bow ramp: "1.5 0.75 0.75" (bow max, crossbow max, bow halfway)
node -e "import('./assets/sources.js').then(m=>{const q=m.SOURCE_BY_ID['moebius-quiver'];const s={...m.defaults(),'moebius-quiver':3000};const x={...s,[m.modeKey(q)]:1};const h={...s,'moebius-quiver':1500};console.log(m.valueAt(q,s,3000,'boss'),m.valueAt(q,x,3000,'boss'),m.valueAt(q,h,1500,'boss'))})"

# Weapons Stat 200: "0.15 0.15 0.15 0.15 0.15" (minors, bosses, champions, minibosses, vehicles)
node -e "import('./assets/sources.js').then(m=>{const s={...m.defaults(),'weapons-stat':200};console.log(m.valueAt(m.SOURCE_BY_ID['weapons-stat'],s,200,'minor'),m.valueAt(m.SOURCE_BY_ID['weapons-stat'],s,200,'boss'),m.valueAt(m.SOURCE_BY_ID['weapons-stat'],s,200,'champion'),m.valueAt(m.SOURCE_BY_ID['weapons-stat'],s,200,'miniboss'),m.valueAt(m.SOURCE_BY_ID['weapons-stat'],s,200,'vehicle'))})"

# Radiant by target: "0.2 0.3 0.2" (boss, champion, miniboss)
node -e "import('./assets/sources.js').then(m=>{const s={...m.defaults(),radiant:true};console.log(m.compute(s).perTarget.boss.increase,m.compute(s).perTarget.champion.increase,m.compute(s).perTarget.miniboss.increase)})"

# Häkke / Deconstruct by target: "0.2 0.35 0.4 0.4" enhanced (vehicle, construct, vehicle, construct)
node -e "import('./assets/sources.js').then(m=>{const s={...m.defaults(),'hakke-breach-armaments':true,deconstruct:true};const h=m.SOURCE_BY_ID['hakke-breach-armaments'],d=m.SOURCE_BY_ID.deconstruct;console.log(m.valueAt(h,s,0,'vehicle'),m.valueAt(h,s,0,'construct'),m.valueAt(d,s,0,'vehicle'),m.valueAt(d,s,0,'construct'))})"

# D.A.R.C.I.: "0.1835 0.5544 0.2 0 0 0.15 1.145072" (Target Acquired bodyshot, precision, Networked x5 as ally, bestowal as ally, Networked x5 as DARCI in bodyshot mode, bestowal as DARCI, combined total)
node -e "import('./assets/sources.js').then(m=>{const t=m.SOURCE_BY_ID.darci,n=m.SOURCE_BY_ID['darci-network-targeting'],b=m.SOURCE_BY_ID['darci-ally-bestowal'];const body={...m.defaults(),[m.modeKey(t)]:0};const ally={...m.defaults(),'darci-network-targeting':5,'darci-ally-bestowal':true};const dBody={...m.defaults(),darci:true,[m.modeKey(t)]:0,'darci-network-targeting':5,'darci-ally-bestowal':true};const d={...m.defaults(),darci:true,'darci-network-targeting':5,'darci-ally-bestowal':true};console.log(m.valueAt(t,body,0,'boss'),m.valueAt(t,m.defaults(),0,'boss'),m.valueAt(n,ally,5,'boss'),m.valueAt(b,ally,0,'boss'),m.valueAt(n,dBody,5,'boss'),m.valueAt(b,d,0,'boss'),m.compute(d).perTarget.boss.increase.toFixed(6))})"

# Weaken + Expanding Abyss: "0.25 0.35 0.4"
node -e "import('./assets/sources.js').then(m=>{for (const tier of [15,30,35]) {const s={...m.defaults(),weaken:tier,'expanding-abyss':true};console.log(m.compute(s).perTarget.boss.increase)}})"

# Global Debuff overrides: "0.15 0.276 0.35"
node -e "import('./assets/sources.js').then(m=>{const base={...m.defaults(),'particle-reconstruction':5};const a={...base,divinity:true};const b={...base,weaken:15};const c={...base,weaken:30,'expanding-abyss':true};console.log(m.compute(a).perTarget.boss.increase,m.compute(b).perTarget.boss.increase,m.compute(c).perTarget.boss.increase)})"

# Surge provider + Radiant/Well: "0.25 0.3 0.25"
node -e "import('./assets/sources.js').then(m=>{const a={...m.defaults(),foetracer:true};const b={...m.defaults(),radiant:true};const c={...b,'well-of-radiance':true};console.log(m.compute(a).perTarget.boss.increase,m.compute(b).perTarget.champion.increase,m.compute(c).perTarget.champion.increase)})"

# Radiant grant + Well override: "0.2 0.3 0.25" (boss, champion, champion with Well)
node -e "import('./assets/sources.js').then(m=>{const a={...m.defaults(),'ember-of-torches':true};const b={...a,'well-of-radiance':true};console.log(m.compute(a).perTarget.boss.increase,m.compute(a).perTarget.champion.increase,m.compute(b).perTarget.champion.increase)})"

# Share-codec round trip (prints the token and the restored boss total)
node -e "import('./assets/sources.js').then(m=>{const s={...m.defaults(),__enhanced:false,__shield:2,'weapons-stat':150,'vorpal-weapon':true};s[m.modeKey(m.SOURCE_BY_ID['vorpal-weapon'])]=1;const t=m.encodeShare(s);const b=m.decodeShare(t);console.log(t,b['vorpal-weapon'],b.__shield,m.compute(b).perTarget.boss.increase.toFixed(3))})"

# Source well-formedness: "ok 298" (id, code, colour, icon|glyph, category, kind)
node -e "import('./assets/sources.js').then(m=>{const bad=m.SOURCES.filter(s=>!(s.id&&s.code&&s.name&&m.CATEGORY_BY_ID[s.cat]&&['toggle','stacks','stat'].includes(s.kind)&&(s.icon||s.glyph)));console.log(bad.length?'BAD '+bad.map(s=>s.id):'ok '+m.SOURCES.length)})"

# Armor pieces: "false true 0.33 2" (Promised trimmed, Wildwood kept, its minor total with Iron Battalion, Wrecker on shields)
node -e "import('./assets/sources.js').then(m=>{const s=m.sanitizeState({...m.defaults(),'field-expertise':1,'stable-resonance':true});const h={...s,'weapons-stat':200,'primary-honing':true};console.log(Boolean(s['stable-resonance']),Boolean(s['field-expertise']),m.compute(h).perTarget.minor.increase.toFixed(2),m.valueAt(m.SOURCE_BY_ID.wrecker,{...m.defaults(),wrecker:true},0,'shield'))})"
```

`assets/app.js` only runs in a browser. The checks that catch real regressions:

1. Load with no state: hero is `0%`, Boss is selected, and all seven other target cards show
   `0%`.
2. Enable Surrounded and choose the GL/RL impact mode: enhanced shows `+47%`; Base shows
   `+40%`; Details lists both for all eight targets.
3. Enable Vorpal (Heavy), then select Minors: the card shows `0%` and
   `Does not apply to Minors`; Boss, Champions, Minibosses and Vehicles show `+10%`;
   Constructs show `0%`.
4. Set Weapons Stat to 200: Minors, Bosses, Champions, Minibosses and Vehicles all show
   `+15%`; Constructs and Combatant Shields show `0%`. Häkke Breach Armaments shows
   `+35%` enhanced (`+30%` base) on Constructs and `+20%` enhanced (`+15%` base) on Vehicles.
   Kinetic Intrinsic applies to Vehicles but not Constructs or Shields.
5. Set Damage to Matching: the shield target jumps to `+200%`; there is no Shield damage
   type source card in the list. The chips sit inside the Combatant Shields card; promoting
   Combatant Shields moves them into the hero. The shield target note says shields are
   elemental and mentions that the shield-to-health ratio scales with the activity power delta.
6. Reproduce Example 1 in the UI: hero `+327.8%`, multiplier `×4.28`.
7. Search `vorpal` shows one card; category chips filter; Active keeps a toggled-off card
   pinned until the chip is reset. Search is owned by the active tab: switching chips
   clears the box, and switching back restores that tab's own query.
8. Copy link, reload: enhanced/base, shield damage matchup, stacks and modes all survive. Reset
   returns to All, Boss and `0%`.
9. Toggle the theme and reload: the theme survives and the favicon swaps. Check both
   themes and a narrow viewport. A clean load logs nothing to the console.
10. Enable Ember of Torches: its card reads `Radiant` with `Grants Radiant`, the
    Radiant card turns active with `Granted by Ember of Torches`, and the hero shows `+20%`
    on Bosses and Minibosses (`+30%` on Champions only). Adding Well of Radiance makes Well
    win (`+25%`) against every target; against Champions both chips report the override,
    while against Minibosses the Radiant card reads `Superseded by Well of Radiance`.
    Clicking the Radiant card while it is granted toasts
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
13. Enable Enhanced Scanner Augment and Divinity: the Boss hero includes both
    (15% × 20%), and the Scanner card reads `Deep Stone Crypt · separate debuff
    (unconfirmed)` without a `Superseded` chip. Minibosses also take it. Champions, Minors
    and Constructs show `0%` and a `Does not apply` chip.

Deployment: GitHub Pages publishes `master` verbatim from the repository root (legacy
build, `.nojekyll`). There is no CI, so a push is a release.

## DDC update workflow

The Destiny Data Compendium is the authoritative source. `AndrisBorbas/d2-knowledge`
mirrors its data commits, but the live sheet can be ahead of the repository, so both
are checked. The sync point is recorded in `docs/ddc-sync.json`.

1. **Pull the latest d2-knowledge data.** From the repo root:

   ```bash
   node scripts/ddc-changes.mjs
   ```

   The script clones/fetches `d2-knowledge` in the OS temp directory and prints every
   changed sheet row, compendium entry, Clarity entry and weapon-perk between the
   recorded commit and `origin/main`. Use `--tabs "Weapon Perks,Armor Perks"` to
   narrow the output and `--since <ref>` to diff an explicit commit.

2. **Read the before/after list.** Rows are paired and shown as `-`/`+` fragments.
   Map each changed row to a source in `assets/sources.js`; only weapon-damage values
   belong here. Ignore ability, melee, Super, ammo, stat and movement text, and any
   row marked `OLD`.

3. **Check the live DDC.** The live sheet can contain rows the data repository has not
   captured yet (Adaptive Munitions was rewritten in the sheet before its data
   commit). Run:

   ```bash
   node scripts/ddc-changes.mjs --live "Weapon Perks"
   # or --live all; Exotic Weapons is excluded from d2-knowledge, so read its tab directly
   ```

   The live check reads the sheet through the gviz endpoint in small row chunks
   because the whole-tab response truncates around 50 KB. The live cell is the final
   word when it disagrees with the repository.

4. **Update the site where needed.** Edit the source object and its `info`/`detail`
   copy, then run the checks above. When the values are current, record the new
   d2-knowledge commit:

   ```bash
   node scripts/ddc-changes.mjs --update
   ```

   Commit `docs/ddc-sync.json` together with the source change.

The live sheet is
<https://docs.google.com/spreadsheets/d/1WaxvbLx7UoSZaBqdFr1u32F2uWVLo-CJunJB4nlGUE4>.
`scripts/ddc-changes.mjs` knows the `gid` of every active tab, including
`Exotic Weapons`.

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

Data flow: `state` → `compute(state)` → `{ perTarget, activeCount, enhanced, shieldType }`
→ `renderResults()` plus per-card patches. The DOM is built once from HTML
templates and cached in `refs`/`groupRefs`/`targetRefs`; `updateAll()` only toggles classes
and updates text. Do not reintroduce full re-renders.

## Targets and display

`TARGETS` order is Bosses, Minors, Majors, Champions, Minibosses, Vehicles, Constructs,
Combatant Shields. Boss is the hero by default; clicking a target card promotes it and the
previous hero joins the grid. `selectedTarget` is view state and is not shared.

Champions and Minibosses are separate targets because Radiant is 30% against Champions only;
everything else that names "Champion/Miniboss" (Vorpal, Redirection, Weapons Stat 101–200,
Scanner Augment's "Miniboss or Boss") must be checked against its own source text. Do not
merge the two targets back together.

Vehicles are combatants (Tanks, Brigs, Pikes, Cyclops, Shriekers). Constructs are objects
created in the field (turrets, barricades, Stasis Crystals, Wells). Constructs cannot be
debuffed or marked, so target-state effects must exclude the `construct` target.

The seven non-hero cards form a 2-column grid: Minors|Majors, Champions|Minibosses,
Vehicles|Constructs, then Combatant Shields as the full-width last card. The shield card
holds the Damage chip group; when Combatant Shields is the hero the group moves
into the hero, and it moves back when another target is promoted. An odd count of half-width
cards spans its last row via the `is-last` class, which `renderResults()` toggles.

Cards show the value for the selected target, **except single-target cards**: a source whose
`targets` is exactly `['shield']` shows that target's value regardless of the hero. The chip
reads `Combatant Shields only`. Each card keeps its description in a `?` hint (`.hint`)
instead of a visible footer, and the same text is exposed to assistive tech through
`aria-describedby`.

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
  no heading. Sort alphabetically by `name` inside a sub-section. Exotic weapon damage
  intrinsics belong to Exotics Intrinsics / `Exotic Weapons`; exotic weapons that only grant
  Weaken stay in Global Debuffs.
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
  `hideMode: true` hides the card select when another UI control owns the state.
- `targets` — target ids the effect applies to; omitted = all eight. Use the exported
  `ALL`/`NO_BOSS`/`BOSSISH`/`NO_CONSTRUCT`/`SHIELDS_ONLY` helpers. Any effect that requires
  a debuff, mark or elemental affliction must use `NO_CONSTRUCT` or a narrower list.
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
  Enhanced Scanner Augment is **not** in this highest-only group: an unconfirmed report says
  it stacks with Divinity's Vex Cage, so it is modelled as a separate multiplicative debuff.
  Its per-mod 8 / 13.7 / 17.3 / 19.3 / 20% values and its stacking with Weaken or Particle
  Reconstruction remain unconfirmed. It is its own debuff, not Void Weaken.
- **Expanding Abyss:** `modifierOnly`; with it active, Weaken is raised for Void damage
  (15→25, 30→35, 35→40) and the generic Weaken card contributes the raised tier. It never
  affects Divinity. The card displays `raw→expanded` and the chip reports when another
  Global Debuff is already stronger.
- Armor/Exotic/Artifact surges share one `surge` bucket; **Activity Surge is a separate
  bucket** and stacks with it. Overcharge shares the `activity` bucket with Activity Surge.
  Armor surge mods stop at x3 (10/17/22%); x4 (25%) comes from exotic/artifact sources.
- **Radiant / Well of Radiance**: the generic `radiant` card applies 20% normally and 30%
  against Champions only; Minibosses get 20%. It is active when toggled by hand or when any
  `radiant` source grants it (its chip reads `Granted by X`). Well of Radiance's 25%
  overrides Radiant against Champions (target-specific block); against Minibosses it wins the
  `empowering` group normally.
- **Blessing of the Sky**: the generic `blessing-of-the-sky` card applies a flat 35%; it is
  active when toggled by hand or when Lumina or Boots of the Assembler grants it (chip
  `Granted by X`). It shares the `empowering` group, so Empowering buffs stay highest-only
  with Radiant, Well of Radiance and the rest.
- **Activity boons**: Full Throttle, Heavyweight, Shot Caller, Air Superiority, Slayer,
  Hypercritical, Carousel of Pain, Focused Fire and Close Combat Trade-Off are default-group
  multiplicative modifiers, not `activity`-group sources. Their penalties (Focused Fire's
  splash reduction, Close Combat Trade-Off's outside-10-m decrease) are not modelled.
- `melee` bonuses add together, then multiply with the rest.
- **Weapons Stat**: Primary/Special `0.15% × stat`, Heavy `0.10% × stat`.
  - Minors/Majors/Vehicles: `min(stat, 100)`.
  - Bosses, Champions and Minibosses: `max(0, stat − 100)`.
  - Shields and constructs: `0` for now; the DDC lists the stat only for combatant ranks.
- **Kinetic Intrinsic**: Primary 10%, Special 15%; Minors, Majors, Champions, Minibosses
  and vehicles only. Bosses, shields and constructs do not take it.
- **Vorpal Weapon**: Primary 20%, Special 15%, Heavy 10%; Champions, Minibosses, Bosses and
  vehicles only. Minors, Majors, shields and constructs do not take it.
- **Redirection**: 33/66/100% at 1/2/3 stacks (enhanced 50/100); Majors, Champions,
  Minibosses, Bosses and vehicles only. Minors, shields and constructs do not take it.
- **Deconstruct**: 40% to constructs and vehicles only.
- **D.A.R.C.I.**: Target Acquired is DARCI's own 18.35% damage plus 31.34% precision
  damage, so precision hits gain 55.4%; allies never get it. Networked Targeting is the
  buff on the recipient — DARCI itself or an ally with a non-Exotic Sniper Rifle — and
  follows the compendium's 4 / 8 / 12 / 16 / 20% increased precision multiplier, shown as
  the equivalent precision-damage increase. Do not substitute the older 2.8–15.9%
  community table. Ally Bestowal is the separate DARCI-only 15% for granting x5 to an
  ally (it needs Target Acquired and Networked Targeting x5); an ally receives only the
  stack portion.
- **Häkke Breach Armaments**: 15% / 20% enhanced against vehicles; 30% / 35% enhanced
  against constructs. No construct-type selector.
- **Moebius Quiver**: while the Super is active, damage dealt linearly ramps Bow weapon
  damage from 0 to 150% at about 3,000 damage (Heavy Crossbows 0–75%). It is a plain
  Amplification Modifier card with no group, so it stacks with surges and Empowering
  buffs; `moebius-tether` is only the Super's separate 30% Weaken.
- **Constructs cannot be debuffed or marked.** Debuffs and state-dependent effects use
  `NO_CONSTRUCT`: Weaken, Divinity, Particle Reconstruction, Expanding Abyss, Enhanced
  Scanner Augment (also restricted to Minibosses/Bosses), knockback/mark effects, and everything
  that requires a debuff such as Blind, Disorient, Scorch or Slow. Vehicles are combatants
  and take those effects.
- **Shield damage matchup**: elemental combatant shields take Kinetic damage ×1,
  non-matching elemental damage +80%, matching elemental damage +200%; shields only. The
  sheet's "50% over non-matching" clause conflicts with those figures, so the two explicit
  multipliers win. The shield-to-health ratio scales with the activity power delta, so the
  shield target is a same-delta comparison, not a cross-difficulty total.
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
- **Exotic weapon intrinsics:** one card per exotic weapon damage trait models that weapon's
  own bonus, so a build still uses one weapon; a weapon with independent bonuses gets one
  card each (Wolfsbane's nanite scaling and Assault Mode; D.A.R.C.I.'s Target Acquired,
  Networked Targeting and Ally Bestowal). Court's sheet puts this category in its own
  stack-with-everything bucket, so these cards have no `group`. Melee damage, including
  glaive melee, is out of scope: do not add cards for it. Sword damage is not melee damage:
  sword/axe weapon buffs stay in scope as weapon intrinsics. Fixed values use `pick`, ramps use
  stacks, and ammo/shot/form switches use `mode`. Precision-only values (Roadborn, The
  Master) show the precision number in the card, while traits whose bodyshot and precision
  values differ use a `mode` (Tarrabah, D.A.R.C.I.'s Target Acquired); faction bonuses stay
  plain toggles; a buff that needs a target state (Taken, Blighted, Frozen, Suspended,
  Scorched, marked, Arc-debuffed) uses `NO_CONSTRUCT`. Per-weapon values come from the DDC
  Exotic Weapons tab.
- Enhanced values are the compendium's `↑` values; base values are the unmarked numbers.
  The toggle is global.
- `compute()` must keep every value finite and never below −100%; a huge stacked build can
  reach very large numbers but must not produce `NaN` or `Infinity` except where the
  underlying data is infinite. Only a `penalty` source (Bipod) may make a total negative.

## State, sharing and limits

- `state` is a flat object. Keys: `stateKey(source)` (the id), `modeKey(source)`
  (`__mode:<id>`), `__enhanced` (default `true`), `__shield` (index into `SHIELD_TYPES`,
  default `0`).
- `defaults()` builds it; `sanitizeState()` clamps anything loaded from storage or a link.
  It also drops armor set bonuses that no longer fit the five pieces, keeping the larger
  tier first.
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
  omitted. Special rows: `__e,0` (base values), `__s,<index>` (shield damage matchup). The retired
  `__c,<index>` construct-type row is ignored so old links still decode. Unknown codes are
  ignored, and a decode is always passed through `sanitizeState()`. The generic `radiant`
  and `blessing-of-the-sky` cards encode their manual toggle only, so a grant keeps
  travelling through its provider.
- The Damage chip group sets `__shield` directly. `compute()` applies the matchup to the
  shield target only; it is not a source card.
- `filter.q` is view state that belongs to the active category chip; `tabQueries` keeps one
  query per chip so `switchTab()` clears the search box on a tab change and restores the
  query when returning. Neither is saved or shared; Reset empties both.

## Conventions

- All bonus values inside `sources.js` are fractions; comments keep the percent formulas
  next to the helpers.
- Descriptions are PvE-only and say "combatants" for living enemies and "constructs" for
  objects created in the field, never "enemies".
  `note` is a short subtitle and must not repeat the control's stack labels.
- Use plain `/* Section */` headings. Comment only non-obvious math or behaviour.
- New colours belong in palette `C`; do not hardcode hex values in `app.js`. A category's
  colour is its group accent and chip. Each source keeps its own accent by type: exotic
  weapons and armor gold, weapon perks violet, origin traits green, artifact and raid mods
  teal, activity green. `Effects` and `Abilities` cards use their category accent, except
  Weapons Stat and Kinetic Intrinsic keep the neutral and kinetic tints.
- Prefer Bungie manifest icons only when the item exists in the manifest; otherwise keep a
  glyph rather than borrowing an unrelated icon. Use `pic('Name')` and add the URL to `PIC`.
- Every interpolated string written into HTML goes through `esc()`.
- Accessibility is a requirement: `aria-pressed` on toggles and value switches, labelled
  controls, keyboard-operable cards and target cards, and the Details dialog.
- Enhanced values are the default; the Base switch is a global view of every perk at once.
  Do not add per-card enhanced switches.

## Traps

- Do not change an existing `id` or `code`: old share links and saved states depend on them.
- Shield damage is applied in `compute()` from `__shield`, not as a source card. The
  retired `shield-damage-type` id and `sdt` code must not be reused.
- Single-target cards (`targets` of length 1) display their own target, not the hero. That
  is why Wrecker shows the shield value while Boss is selected.
- Vehicles are combatants; constructs are objects. Do not merge them back into a
  `Constructs & Vehicles` target: Häkke, Vorpal, Redirection, Kinetic Intrinsic and
  Deconstruct all value them differently.
- Never add a debuff, mark or elemental-affliction effect to the `construct` target. Use
  `NO_CONSTRUCT`; a Weaken provider is excluded automatically by `appliesTo`.
- `bossScale` applies to the whole source factor; do not add it to the card value. The chip
  `Bosses take 33% less` explains it.
- `docs/stacking.md` and `docs/glossary.md` are large; search them, do not read them
  wholesale. `docs/` is never loaded by the site.
- Armor sets live in Amplification Modifiers and carry no `group`: they are plain
  multiplicative sources. Do not fold the 4-piece bonus into its 2-piece row or skip
  `setPieces`; the five-piece budget is the whole point of the mechanic. Only outgoing
  weapon-damage rows belong here (Resonance Redirection, Balestra's Exhaust and every
  resistance bonus stay out).
- `Weapons Stat` applies its 0–100 bracket to Minors, Majors and vehicles, and its
  101–200 bracket to Bosses, Champions and Minibosses. Shields and constructs get 0 until
  their interaction is confirmed. Do not restore the old boss-only approximation.
- The generic `weaken` card, `divinity` and `particle-reconstruction` are in the `global`
  group; do not move them into the multiplicative weapon-perk bucket. Weaken providers
  (`weakenGrant`) have no group and no direct `bonus`.
- Surge providers (`surgeGrant`) sit in their source sub-section (Exotic Armor or Artifact
  Perks), not with the generic card. The generic `weapon-surge` card is the only `surge`
  group contributor.
- The Moebius Quiver Super has two separate cards: `moebius-tether` is its 30% Weaken,
  while `moebius-quiver` is the stacking 0–150% Bow damage ramp (Heavy Crossbows 0–75%).
  Do not fold the ramp into the Weaken card or give it a stacking group.
- Radiant providers (`radiant: true`) have no `group` and no `bonus`: do not give them their
  own percentage. The generic `radiant` card is the only `empowering` group contributor for
  the buff, keeps itself active while a provider is on, and refuses to toggle off
  (`Radiant is granted by an active source`). Blessing of the Sky works the same way with
  `blessing: true` and the generic `blessing-of-the-sky` card (Lumina, Boots of the
  Assembler).
- The class filter lives in the Results panel below the target grid and uses
  `matchesClassFilter`; active sources stay visible even when they do not match the
  selected class, so the total never hides a contributor. It is hidden in the Active view.
- Keep stack option labels free of damage percentages; `cleanLabel` strips them at render
  time, but the data should be clean and the unit goes in `stacks.label`.
- Do not add a `blockedBy` list to `particle-reconstruction`: its override depends on the
  raw Weaken tier (>=30) and Divinity, so `isBlocked`/`blockerOf` special-case it.
- The Results panel is intentionally a hero + cards, not a gauge: damage increase has no
  upper bound.
