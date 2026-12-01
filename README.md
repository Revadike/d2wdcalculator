# Weapon Damage Calculator

A lightweight Destiny 2 PvE weapon damage increase calculator with accurate stacking maths.

- Live site: [revadike.github.io/d2wdcalculator](https://revadike.github.io/d2wdcalculator/)
- Stacking reference: [Stacking Damage Buffs Guide](https://docs.google.com/spreadsheets/d/1i1KUwgVkd8qhwYj481gkV9sZNJQCE-C3Q-dpQutPCi4/edit) by **Court**
- Reference data: [Destiny Data Compendium](https://docs.google.com/spreadsheets/d/1WaxvbLx7UoSZaBqdFr1u32F2uWVLo-CJunJB4nlGUE4/edit)

## Features

- **Damage sources:** the seven categories of Court's Stacking Damage Buffs Guide, in guide order: Global Debuffs, Empowering Buffs, Weapon Surges, Amplification Modifiers, Exotics Intrinsics, Weapon Perks and World & Activity.
- **Source sub-sections:** every category is grouped by source type (`Effects` first, then `Abilities`, `Exotic Armor`, `Exotic Weapons`, `Weapon Perks`, `Origin Traits`, `Artifact Perks`, `Raid & Location Mods`, `Activity Modifiers`, `Boons`), alphabetically within a group. Category chips carry the guide accent; each card keeps its own type accent, so exotics are gold, perks violet, origin traits green and artifact or raid mods teal.
- **Six targets:** Bosses (default hero), Minors, Majors, Champions & Minibosses, Constructs and Combatant Shields. Each card keeps its description behind a `?` hint.
- **One-click target switching:** click a smaller target card to promote it to the hero; Boss stays the default.
- **Enhanced by default:** a single Base / Enhanced switch changes every perk at once; Details lists both base and enhanced values. Source cards stay compact and show option labels without damage values.
- **Enemy-aware sources:** Weapons Stat, Kinetic Intrinsic, Vorpal Weapon, Redirection, Deconstruct and Häkke Breach Armaments change with the selected rank or construct type.
- **Shield and construct selects:** the shield element (Kinetic / non-matching / matching) and construct family drive the shield and construct totals.
- **Stacking rules:** Global Debuffs, Empowering Buffs, Weapon Surges and Activity Surges keep only their strongest source; Armor Surges and Activity Surges multiply separately; Overcharge and Activity Surge never stack.
- **Weaken:** one card selects the 15 % / 30 % / 35 % tier, or an active source grants it (most Void sources 15 %; Tractor Cannon, Felwinter's Helm, Fafnir and Moebius Tether 30 %; Deadfall Tether 35 %).
- **Weapon Surges:** one card selects 1–3 armor surge mods; exotic and artifact sources such as Foetracer, Fr0st-EE5, Doom Fang Pauldron, Eternal Warrior, Blight Ranger, Mantle of Battle Harmony, Sanguine Alchemy, Ballidorse Wrathweavers, Precision Equity, That Fresh Bullets Smell and Void Weapon Channeling grant higher tiers, including the x4 25 % tier.
- **Class filter:** one Hunter / Titan / Warlock filter in the results panel, next to Shield element and Construct type, hides exotic cards for the other classes. Active cards always stay visible.
- **Activity modifiers:** Full Throttle, Heavyweight, Shot Caller, Air Superiority, Slayer, Carousel of Pain and Focused Fire are modelled as separate multiplicative boons (Focused Fire's splash penalty is noted, not applied). Elemental Overdrive is its own buff, not a Weapon Surge.
- **Bipod:** the one damage penalty in the model — 25 % less damage, multiplied into the total (×0.75).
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
- **Radiant:** one card applies 20 %, or 30 % against Champions, and an active source grants it (Song of Flame, Ember of Torches, Facet of Dawn, Lightweight Knife, Acrobat's Dodge, Promethium Spur, Rain of Fire, Fever and Chill, Heart of the Flame and Radiant Orbs show `Radiant` and `Grants Radiant` instead of their own percentage). Well of Radiance's 25 % overrides the 30 % against Champions.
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
