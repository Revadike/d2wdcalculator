# Weapon Damage Calculator

A lightweight Destiny 2 PvE weapon damage increase calculator with accurate stacking maths.

- Live site: [revadike.github.io/d2wdcalculator](https://revadike.github.io/d2wdcalculator/)
- Stacking reference: [Stacking Damage Buffs Guide](https://docs.google.com/spreadsheets/d/1i1KUwgVkd8qhwYj481gkV9sZNJQCE-C3Q-dpQutPCi4/edit) by **Court**
- Reference data: [Destiny Data Compendium](https://docs.google.com/spreadsheets/d/1WaxvbLx7UoSZaBqdFr1u32F2uWVLo-CJunJB4nlGUE4/edit)

## Features

- **Damage sources:** Global Debuffs, Empowering Buffs, Weapon Surges, Amplification Modifiers, Exotics Intrinsics, Weapon Perks and World & Activity, grouped by source type.
- **Six targets:** Bosses, Minors, Majors, Champions & Minibosses, Constructs and Combatant Shields. Click any target card to promote it.
- **Target-aware sources:** Weapons Stat, Kinetic Intrinsic, Vorpal Weapon, Redirection, Deconstruct and Häkke Breach Armaments follow the target rank, construct type and shield element.
- **Armor sets:** the damage bonuses of Promised, TM Custom, Iron Battalion, Spacewalk, Wildwood, Pantheos Resplendent, Sage Protector and Techsec, with two set bonuses per build at most.
- **Granted buffs:** Weaken, Weapon Surge, Radiant and Blessing of the Sky can be selected by hand or granted by an active source, including Well of Radiance's Champion override and Lumina's/Boots of the Assembler's Blessing.
- **Stacking:** Apply the guide's highest-only groups and separate surge buckets. Melee bonuses add with each other, everything else multiplies.
- **Customization:** Adjust stack counts, surge tiers, shield element, construct type and base or enhanced values within set limits.
- **Navigation:** Find sources using search, category chips, the Active filter and a class filter. Each category tab keeps its own search text, which is cleared while another tab is open.
- **Accessibility:** Choose distinct source colours, dark or light themes, keyboard-friendly controls and a responsive layout.
- **Save and share builds:** Keep builds saved automatically and share them through links.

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
  any 30 %+ Weaken. A 15 % Weaken can still be lower than Particle. Expanding
  Abyss raises Weaken for Void damage (15→25 %, 30→35 %, 35→40 %) and never
  affects Divinity.
- **Separate surge buckets:** Armor/Exotic/Artifact surges share one bucket.
  Activity Surge is separate and stacks with it. Overcharge shares the activity
  bucket with Activity Surge. Armor surge mods stop at x3 (22 %). The x4 25 %
  tier comes from exotic/artifact sources.
- **Radiant:** one card applies 20 %, or 30 % against Champions, and an active source grants it (Song of Flame, Ember of Torches, Facet of Dawn, Lightweight Knife, Acrobat's Dodge, Promethium Spur, Rain of Fire, Fever and Chill, Heart of the Flame and Radiant Orbs show `Radiant` and `Grants Radiant` instead of their own percentage). Well of Radiance's 25 % overrides the 30 % against Champions.
- **Blessing of the Sky:** one flat 35 % card. Lumina and Boots of the Assembler show
  `Blessing` and `Grants Blessing of the Sky` instead of their own percentage.
  It is an Empowering buff, so it only wins the slot when nothing stronger is active.
- **Activity boons:** Full Throttle (1 % per stack, up to 100 %), Heavyweight
  (100 % Power), Shot Caller (20 % Special/Power), Air Superiority (30 % while
  airborne), Slayer (15 %), Carousel of Pain (30 % matching rotating element)
  and Focused Fire (20–40 % direct, with a splash penalty noted) multiply with
  everything else.
- **Melee:** melee bonuses are additive with each other, then multiply with the
  rest.
- **Penalties:** Bipod is the one damage penalty in the model, a 25 % reduction
  multiplied into the total (×0.75).
- **Weapons Stat:** Primary/Special weapons gain 0.15 % per point, Heavy weapons
  0.10 %. Points 0–100 apply to Minors and Majors, and points 101–200 apply
  to Bosses only. Champions/Minibosses, shields and constructs receive no Weapons
  Stat bonus.
- **Kinetic Intrinsic:** Primary +10 %, Special +15 % against non-boss
  combatants, shields and most vehicles. Bosses do not take it.
- **Vorpal Weapon:** Primary +20 %, Special +15 %, Heavy +10 % against
  Champions/Minibosses, Bosses and vehicles.
- **Deconstruct:** 40 % against constructs and vehicles only.
- **Shield damage type:** against combatant shields, non-matching elemental
  damage is +100 % over Kinetic and matching elemental damage is +200 %.
- **Armor sets:** five armor slots hold one exotic and four set pieces, so a build fits
  either a 4-piece bonus (which brings its own 2-piece bonus) or two 2-piece bonuses: two
  set bonuses either way, and the calculator locks anything past that. Set bonuses multiply
  like any other source and do not share a highest-only group. Primary Honing reads the
  Weapons Stat card, and Wrecker only counts Kinetic damage.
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

The site never reads `docs/`. It is reference material for updating
`assets/sources.js`.

## Updating data

1. Read the relevant entry in `docs/stacking.png`, `docs/stacking.md` or
   `docs/glossary.md`.
2. Update the source object in `assets/sources.js` (base and enhanced values,
   target list, stacks or mode).
3. Reload the site. Use the Node checks in `AGENTS.md` to catch data mistakes.
