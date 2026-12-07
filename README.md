# Weapon Damage Calculator

A lightweight Destiny 2 PvE weapon damage increase calculator with accurate stacking maths.

- Live site: [revadike.github.io/d2wdcalculator](https://revadike.github.io/d2wdcalculator/)
- Stacking reference: [Stacking Damage Buffs Guide](https://docs.google.com/spreadsheets/d/1i1KUwgVkd8qhwYj481gkV9sZNJQCE-C3Q-dpQutPCi4/edit) by **Court**
- Reference data: [Destiny Data Compendium](https://docs.google.com/spreadsheets/d/1WaxvbLx7UoSZaBqdFr1u32F2uWVLo-CJunJB4nlGUE4/edit)

## Features

- **Damage sources:** Global Debuffs, Empowering Buffs, Weapon Surges, Amplification Modifiers, Exotics Intrinsics, Weapon Perks and World & Activity, grouped by source type.
- **Eight targets:** Bosses, Minors, Majors, Champions, Minibosses, Vehicles, Constructs and Combatant Shields. Click any target card to promote it. Champions and Minibosses are separate targets: Radiant is 30 % against Champions only and 20 % against Minibosses.
- **Target-aware sources:** Weapons Stat, Kinetic Intrinsic, Vorpal Weapon, Redirection, Deconstruct and Häkke Breach Armaments follow the target rank, vehicle/construct class and shield damage matchup.
- **Exotic weapon intrinsics:** the damage traits of 60+ exotic weapons, from The Fundamentals (Borealis, Dead Messenger, Hard Light) and Memento Mori to Honed Edge, String of Curses, Ravenous Beast and Revolution, with ammo modes, target restrictions and stack ramps.
- **Armor sets:** the damage bonuses of Promised, TM Custom, Iron Battalion, Spacewalk, Wildwood, Pantheos Resplendent, Sage Protector and Techsec, with two set bonuses per build at most.
- **Granted buffs:** Weaken, Weapon Surge, Radiant and Blessing of the Sky can be selected by hand or granted by an active source, including Well of Radiance's Champion override and Lumina's/Boots of the Assembler's Blessing.
- **Stacking:** Apply the guide's highest-only groups and separate surge buckets. Melee bonuses add with each other, everything else multiplies.
- **Customization:** Adjust stack counts, surge tiers, shield damage matchup and base or enhanced values within set limits. The Damage chips sit in the Combatant Shields card and move to the hero when shields are selected.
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
  affects Divinity. **Enhanced Scanner Augment** is not part of that
  highest-only slot: an unconfirmed report says it stacks with Divinity's Vex
  Cage, so it is modelled as a separate multiplicative debuff. It applies to
  Minibosses and Bosses only. Its per-mod values (8 / 13.7 / 17.3 / 19.3 / 20 %)
  and its stacking with Weaken or Particle Reconstruction remain unconfirmed; it
  is its own debuff, not Void Weaken.
- **Separate surge buckets:** Armor/Exotic/Artifact surges share one bucket.
  Activity Surge is separate and stacks with it. Overcharge shares the activity
  bucket with Activity Surge. Armor surge mods stop at x3 (22 %). The x4 25 %
  tier comes from exotic/artifact sources.
- **Radiant:** one card applies 20 %, or 30 % against Champions only (Minibosses get 20 %), and an active source grants it (Song of Flame, Ember of Torches, Facet of Dawn, Lightweight Knife, Acrobat's Dodge, Promethium Spur, Rain of Fire, Fever and Chill, Heart of the Flame and Radiant Orbs show `Radiant` and `Grants Radiant` instead of their own percentage). Well of Radiance's 25 % overrides the 30 % against Champions.
- **Blessing of the Sky:** one flat 35 % card. Lumina and Boots of the Assembler show
  `Blessing` and `Grants Blessing of the Sky` instead of their own percentage.
  It is an Empowering buff, so it only wins the slot when nothing stronger is active.
- **Activity boons:** Full Throttle (1 % per stack, up to 100 %), Heavyweight
  (100 % Power), Shot Caller (20 % Special/Power), Air Superiority (30 % while
  airborne), Slayer (15 %), Hypercritical (140 % weakspot damage), Carousel of
  Pain (30 % matching rotating element) and Focused Fire (20–40 % direct, with a
  splash penalty noted) multiply with everything else.
- **Melee:** melee bonuses are additive with each other, then multiply with the
  rest.
- **Penalties:** Bipod is the one damage penalty in the model, a 25 % reduction
  multiplied into the total (×0.75).
- **Weapons Stat:** Primary/Special weapons gain 0.15 % per point, Heavy weapons
  0.10 %. Points 0–100 apply to Minors, Majors and vehicles, and points 101–200
  apply to Bosses, Champions and Minibosses. Rank-and-file vehicles such as Vex
  Cyclopes use the 0–100 bracket. The DDC describes the stat only for combatant
  ranks, so Weapons Stat against shields and constructs is unconfirmed and the
  calculator gives them no bonus until tested.
- **Kinetic Intrinsic:** Primary +10 %, Special +15 % against unshielded non-boss
  combatants, including vehicles. Bosses, shields and constructs do not take it.
- **Vorpal Weapon:** Primary +20 %, Special +15 %, Heavy +10 % against
  Champions, Minibosses, Bosses and vehicles. Minors, Majors, shields and constructs
  do not take it.
- **Redirection:** 33/66/100 % at 1/2/3 stacks (enhanced 50/100) against Majors,
  Champions, Minibosses, Bosses and vehicles. Minors, shields and constructs do not
  take it.
- **Deconstruct:** 40 % against constructs and vehicles.
- **Häkke Breach Armaments:** 15 % (20 % enhanced) against vehicles and 30 %
  (35 % enhanced) against constructs.
- **Constructs** are objects created in the field (turrets, barricades, Stasis
  Crystals, Wells). They cannot be debuffed or marked, so Weaken, Divinity,
  Particle Reconstruction, Expanding Abyss and other target-state effects do not
  apply to them. Vehicles are combatants and take those effects normally.
- **Shield damage matchup:** elemental combatant shields take +80 % from non-matching
  elemental damage over Kinetic damage, and +200 % from matching elemental damage.
  The Damage chips apply this directly to the shield target; it is not a toggleable
  source. The shield-to-health ratio scales with the activity power delta, so shield
  totals compare damage at the same delta rather than across difficulties.
- **Armor sets:** five armor slots hold one exotic and four set pieces, so a build fits
  either a 4-piece bonus (which brings its own 2-piece bonus) or two 2-piece bonuses: two
  set bonuses either way, and the calculator locks anything past that. Set bonuses multiply
  like any other source and do not share a highest-only group. Primary Honing reads the
  Weapons Stat card, and Wrecker only counts Kinetic damage.
- **Exotic weapon intrinsics:** each card is that weapon's own damage trait, so a build
  still uses one weapon. Precision-only values (Roadborn, The Master) show the precision
  number, bodyshot/precision traits (Tarrabah, D.A.R.C.I.'s Target Acquired) use a switch,
  faction bonuses (Cabal, Vex, Fallen, Scorn, Taken) are toggles; and buffs that need a
  target state (Blighted, Frozen, Suspended, Scorched, marked or Arc-debuffed) do not apply
  to constructs. Melee damage, including glaive melee, is out of scope.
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
