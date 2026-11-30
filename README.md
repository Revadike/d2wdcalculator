# Weapon Damage Calculator

A lightweight Destiny 2 PvE weapon damage increase calculator with accurate stacking maths.

- Live site: [revadike.github.io/d2wdcalculator](https://revadike.github.io/d2wdcalculator/)
- Stacking reference: [Stacking Damage Buffs Guide](https://docs.google.com/spreadsheets/d/1i1KUwgVkd8qhwYj481gkV9sZNJQCE-C3Q-dpQutPCi4/edit) by **Court**
- Reference data: [Destiny Data Compendium](https://docs.google.com/spreadsheets/d/1WaxvbLx7UoSZaBqdFr1u32F2uWVLo-CJunJB4nlGUE4/edit)

## Features

- **Damage sources:** General, Global Debuffs, Empowering Buffs, Weapon Surges, Weapon Perks, Origin Traits, Exotics, Artifact and World & Activity.
- **Six targets:** Bosses (default hero), Minors, Majors, Champions/Minibosses, Combatant Shields and Constructs & Vehicles.
- **One-click target switching:** click a smaller target card to promote it to the hero; Boss stays the default.
- **Enhanced by default:** a single Base / Enhanced switch changes every perk at once; Details lists both base and enhanced values. Source cards stay compact and show option labels without damage values.
- **Enemy-aware sources:** Weapons Stat, Kinetic Intrinsic, Vorpal Weapon, Redirection, Deconstruct and Häkke Breach Armaments change with the selected rank or construct type.
- **Shield and construct selects:** the shield element (Kinetic / non-matching / matching) and construct family drive the shield and construct totals.
- **Stacking rules:** Global Debuffs, Empowering Buffs, Weapon Surges and Activity Surges keep only their strongest source; Armor Surges and Activity Surges multiply separately; Overcharge and Activity Surge never stack.
- **Weaken:** one card selects the 15 % / 30 % / 35 % tier, or an active source grants it (Demoralize and Withering Gaze 15 %; Tractor Cannon, Felwinter's Helm, Fafnir and Moebius Tether 30 %; Deadfall Tether 35 %).
- **Weapon Surges:** one card selects 1–3 armor surge mods; exotic and artifact sources such as Foetracer, Fr0st-EE5, Doom Fang Pauldron, Eternal Warrior, Mantle of Battle Harmony, Sanguine Alchemy, Ballidorse Wrathweavers, That Fresh Bullets Smell and Void Weapon Channeling grant higher tiers, including the x4 25 % tier.
- **Exotics class filter:** the Exotics group has Hunter / Titan / Warlock facet filters like the DR calculator.
- **Activity modifiers:** Full Throttle, Heavyweight, Shot Caller, Air Superiority, Slayer, Carousel of Pain and Focused Fire are modelled as separate multiplicative boons (Focused Fire's splash penalty is noted, not applied). Elemental Overdrive is its own buff, not a Weapon Surge.
- **Expanding Abyss:** raises Weaken for Void damage (15→25 %, 30→35 %, 35→40 %); it does not affect Divinity.
- **Divinity:** its Vex Cage is a separate Global Debuff, not Weaken (15 % for all sources, 30 % for Divinity itself), and it overrides Particle Reconstruction.
- **Search, category chips, Active filter, shareable links, dark/light theme and responsive layout.**

## Running locally

The page uses ES modules, so browsers block it when opened directly from
`file://`. Serve the repository root instead:

```bash
npx serve
```

Open the URL that `serve` prints. Any static file server works.

## How the math works

- **Multiplicative stacking:** every active source becomes a damage multiplier
  `(1 + bonus)` and they multiply. Total increase is `∏(1 + bonus) − 1`, so
  25 % × 25 % is 56.25 %, not 50 %.
- **Highest-only groups:** Global Debuffs (Weaken, Divinity, Particle
  Reconstruction), Empowering Buffs, Weapon Surges and Activity Surges each keep
  the strongest source for the selected target. Weaker cards show
  `Superseded by …`. Particle Reconstruction is overridden by Divinity and by
  any 30 %+ Weaken; a 15 % Weaken can still be lower than Particle.
- **Separate surge buckets:** Armor/Exotic/Artifact surges share one bucket;
  Activity Surge is separate and stacks with it. Overcharge shares the activity
  bucket with Activity Surge. Armor surge mods stop at x3 (22 %); the x4 25 %
  tier comes from exotic/artifact sources.
- **Radiant:** 20 % normally, 30 % against Champions. Well of Radiance's 25 %
  overrides the 30 % against Champions.
- **Activity boons:** Full Throttle (1 % per stack, up to 100 %), Heavyweight
  (100 % Power), Shot Caller (20 % Special/Power), Air Superiority (30 % while
  airborne), Slayer (15 %), Carousel of Pain (30 % matching rotating element)
  and Focused Fire (20–40 % direct, with a splash penalty noted) multiply with
  everything else.
- **Melee:** melee bonuses are additive with each other, then multiply with the
  rest.
- **Weapons Stat:** Primary/Special weapons gain 0.15 % per point, Heavy weapons
  0.10 %. Points 0–100 apply to Minors and Majors; points 101–200 apply to
  Bosses only. Champions/Minibosses, shields and constructs receive no Weapons
  Stat bonus.
- **Kinetic Intrinsic:** Primary +10 %, Special +15 % against non-boss
  combatants, shields and most vehicles; Bosses do not take it.
- **Vorpal Weapon:** Primary +20 %, Special +15 %, Heavy +10 % against
  Champions/Minibosses, Bosses and vehicles.
- **Deconstruct:** 40 % against constructs and vehicles only.
- **Shield damage type:** against combatant shields, non-matching elemental
  damage is +100 % over Kinetic and matching elemental damage is +200 %.
- **Enhanced values** are the compendium's `↑` values. Switch to Base to compare.

The infographic's Example 1 is the end-to-end test: Explosive Light (RL 25 %) ×
Stasis Armor Surge 3× (22 %) × Stasis Activity Surge (25 %) × Mask of Bakris 3×
(33 %) × Deadfall (35 %) × Well of Radiance (25 %) = **+327.8 % (×4.28)**.

## Project structure

```
index.html                   page shell (ES module entry)
assets/styles.css            themes, layout and components
assets/sources.js            source of truth: data, formulas, state and share codec
assets/app.js                rendering, events, sharing and theme
assets/og-image.png          social preview card (Open Graph / X)
favicon.svg                  dark-theme icon
favicon-light.svg            light-theme icon
.nojekyll                    serve the tree verbatim (no Jekyll)
docs/                        reference only (stacking guide, glossary, combatants guide)
package.json                 module type only
```

The site never reads `docs/`; it is reference material for updating
`assets/sources.js`.

## Updating data

1. Read the relevant entry in `docs/stacking.png`, `docs/stacking.md` or
   `docs/glossary.md`.
2. Update the source object in `assets/sources.js` (base and enhanced values,
   target list, stacks or mode).
3. Reload the site. Use the Node checks in `AGENTS.md` to catch data mistakes.
