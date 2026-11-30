/**
 * Weapon Damage Calculator: data, formulas and state helpers.
 *
 * This file is the site's source of truth. Values are transcribed from Court's
 * "Stacking Damage Buffs Guide" (`docs/stacking.md`, `docs/stacking.png`) and
 * the Destiny Data Compendium export (`docs/glossary.md`).
 * The files in `docs/` are reference material only; the website never reads them.
 */

const ICON_BASE = 'https://www.bungie.net/common/destiny2_content/icons/';
const icon = (file) => `${ICON_BASE}${file}`;

/** Bungie icons for the cards that have one. */
export const PIC = {
  'Aggregate Charge': icon('35b9761aa61c2180059b9ba349c04dcf.png'),
  'Elemental Honing': icon('ac0323ff44f720a8db7ae9f4dee59af4.png'),
  'Trench Barrel': icon('44f1e50b0d6629fc2f08bc7067ce011b.png'),
  "Reaper's Tithe": icon('47bf1334aab994af4ebe63cbc45b7d67.png'),
  'Chaos Reshaped': icon('9570c12a7c71062dd668f519c977fc22.png'),
  'Explosive Payload': icon('31f02e5f3bae68ecdfdd3f899cf931c7.png'),
  'Timed Payload': icon('1d53281172f2568e4c840409f4151771.png'),
  'All-Star': icon('719abc9d2ce56aa4daffd87152d4d97d.png'),
  'Mega Kill Clip': icon('d033d35fb47c550e74bd023e61002ef0.png'),
  Redirection: icon('062243c2875d9bbdc29aa115e1e299c5.png'),
  'Bait and Switch': icon('bc91e95edfbc9163dd88339a93b66913.png'),
  'High Ground': icon('5ee6f65d7af0a9acf6f22e3254e85283.png'),
  'Lasting Impression': icon('17820685693b8338ba983e6002e2af11.png'),
  'Desperate Measures': icon('25692d31f4963c07c3a82aba508b52b6.png'),
  'Master of Arms': icon('fce1ea2064814689d7ca08a2acdb1d23.png'),
  Rampage: icon('8976ead57430e4f5f8af1b3005de4f83.png'),
  'Explosive Light': icon('a19132880fae832711f474218e791d21.png'),
  'Whirlwind Blade': icon('47ac6355881a181641c21c9de51ba649.png'),
  'Golden Tricorn': icon('8ad63f37f2513f56892e0ed20621f5dc.png'),
  'Gear Shift': icon('a9d69d341b43e53428546d2090c63ae8.png'),
  'Focused Fury': icon('15fb47018719c99ae37d10f794bc957e.png'),
  'One for All': icon('b1bce269c3cd21393131b4f5cffae692.png'),
  Surrounded: icon('979881b68ca7839267c9aef5aea2b0ce.png'),
  'Killing Tally': icon('a64f5d3e972ea35b1789f62999235083.png'),
  Recombination: icon('6f61697efee46bbd14e712deb5f07dc4.png'),
  'Collective Action': icon('901c6420954a4e60fc8a521960f556a8.png'),
  'Reservoir Burst': icon('3b0dc56a21a390c92723be952200108f.png'),
  'Adrenaline Junkie': icon('6f8bde03140b53e6dc583ada1aeaa51d.png'),
  Frenzy: icon('23e06f4ced1b3e6476f342978ff5bb37.png'),
  'Vorpal Weapon': icon('bc5130b227ee577f2678ec2d2c97bf4a.png'),
  'Paracausal Affinity': icon('6cdbccd2dc6395b60163984481b334eb.png'),
  'Box Breathing': icon('ef9c0dbddcb4c51fe5d3768e26b73746.png'),
  'Controlled Burst': icon('9fd6e7728f412a69a653e5b49d752895.png'),
  'Firing Line': icon('92a5e8dbef32a414709d3196cb815d89.png'),
  Swashbuckler: icon('42631a4aff4432e794529a5a707eba61.png'),
  'Close to Melee': icon('80eb44e8ea45a374db9fffe497d8b345.png'),
  'Sword Logic': icon('152c94f1a02446aebdeda3ccca2cf3c7.png'),
  'Target Lock': icon('72be46e05195a95ae1307a684f68456b.png'),
  'Stopping Power': icon('6ba4277159a85ca73c7da32fa8967527.png'),
  Deconstruct: icon('91de2fd6a7756ba07d301a93e1e1cf29.png'),
  'En Garde': icon('7d9da904045e346588634a7b3b82e3f8.png'),
  Counterattack: icon('3a96a1a06bfeab461fd03b6d9fa9707f.png'),
  'Circle of Life': icon('b2ea38d2727dcf5a7ef7e2a0a25d4621.png'),
  'Kill Clip': icon('0afd4799427004b2d8170ab213a2ef0c.png'),
  'Precision Instrument': icon('e6a4ebc1a8a73e4c7fcfc21c69000ce2.png'),
  'Binary Orbit': icon('1efa3bc1f9622f08f7d2461f2fb080f9.png'),
  Harmony: icon('0a3c1c5e1cb05adef7cf6af6602a0da0.png'),
  'Blunt Execution Rounds': icon('bf4f14c413c7dd2d84e028c5a39f0902.png'),
  'Full Court': icon('b3153ac6eb5bc0315ef2d4c11c327a84.png'),
  'Thermal Atomization': icon('38c52b8d37f9c7eb6927cfd20a3995d2.png'),
  "Assassin's Blade": icon('3084651d1a6c6d206994af7f92856dfe.png'),
  'Multikill Clip': icon('3749921a74a378259228d5e989459311.png'),
  Adagio: icon('b344c34bf750a840b24ff5d2f8fe4507.png'),
  'Magnificent Howl': icon('986aeac26e30b3d5509e83f10a953da7.png'),
  'High-Impact Reserves': icon('33ed859a08f2ccf643a1ac3c7f201966.png'),
  Kickstart: icon('7bebeaee2c1cdad96ea43f47999579af.png'),
  'Shattering Blade': icon('aae64d2fb6b1a95220f7c2e550e8e543.png'),
  "Forge's Kin": icon('87b2e30a913f17f2eedaf153365547b6.png'),
  'Accelerated Assault': icon('0fe2a63b375af0d8b17ccee5ad65415b.png'),
  'Heretical Behavior': icon('238e2fac2796e394793920e550d11053.png'),
  Tenacity: icon('09acc96dd835e83327b14adecf014517.png'),
  'Advanced Reflexes': icon('705d34b04c45fd66f8cecefe1dab8068.png'),
  'Imperial Allegiance': icon('c0b62717cdf4e9d6268106164cb878cd.png'),
  Ambush: icon('a727dccb4a2b0c94bf4eadb8abd5ae95.png'),
  'Frame of Reference': icon('867b6cee0a67b366eb5329a011cd45aa.png'),
  'Eyes Up': icon('5f9ab259d07106b6e2d1afdbb7692555.png'),
  'Häkke Breach Armaments': icon('c154f7452e72362a34a2eac4baef5604.png'),
  Photoinhibition: icon('a7a04f158999fbd75e1486628139e9bf.png'),
  'Harmonic Resonance': icon('0934a0b4317a3d9e450c0c9b6998040b.png'),
  'Nail, Meet Hammer': icon('fe4d392f2ea7de3697ce7732306dc295.png'),
  'Crossing Over': icon('864b117b673162efe764921b13399b52.png'),
  Weaken: icon('793b0ba05e19f6e8cca31859cd1c3d14.png'),
  Demoralize: icon('8cabe60ab649baa54f0f50a59034155d.png'),
  'Withering Gaze': icon('ff3a789b729978880907dc5dc08b3793.png'),
  Divinity: icon('c6aa03536fd68b5fca5ad6b83ea0cf1e.jpg'),
  Fafnir: icon('b91b241c65b5743e4ac89ba77fda551b.jpg'),
  'Moebius Tether': icon('986e8f2dd0699371d605a331bb63742a.png'),
  'Deadfall Tether': icon('61feac4f1271ba6cecc29cc50e20ab5a.png'),
  'Expanding Abyss': icon('f2a75f5858c1e49244972e97362d5c80.png'),
  'Path of Burning Steps': icon('7864518a9a8ab7c352d7a7e4c81e2e52.jpg'),
  "Sniper's Meditation": icon('e7a8b3b1eb71f1d70e31d5642c92c5fb.png'),
  Foetracer: icon('5f9662bd35f3a32bedde179474ee8d07.jpg'),
  'Fr0st-EE5': icon('c71407afa4e5c092494589f82149c693.jpg'),
  'Doom Fang Pauldron': icon('5978e308b12744fbe33c11d3296f51e9.jpg'),
  'Eternal Warrior': icon('83255143cc395d2d15fef32bf435e229.jpg'),
  'Spirit of the Eternal Warrior': icon('abaff19620ec578f1f379a359de7134c.png'),
  'Mantle of Battle Harmony': icon('b214efe3aed7f3dabf965b62b9dfaf7a.jpg'),
  'Sanguine Alchemy': icon('e55c1cbf65fabab485bbc34272f59b11.jpg'),
  'Ballidorse Wrathweavers': icon('0b6052a09f8d04089eda67529392d770.jpg'),
  'That Fresh Bullets Smell': icon('6c3ed1334ca597eb7c4a3efeca50d172.png'),
  'Void Weapon Channeling': icon('22ca2ec59b144ae96610b2b6f25e8190.png'),
  'Spirit of the Foetracer': icon('c156b7906217d8b61e7573f9c9cc2dc7.png'),
  Radiant: icon('a548069d59fa0bbf671da9e8ce31728e.png'),
  'Empowering Rift': icon('9b08ff451b1b63c88096bc32698c62a0.jpg'),
  'Well of Radiance': icon('a4647b0aac6c44819a83165fcff9e675.png'),
  Lumina: icon('bfaac852d350fb7cabb9a7a06deef4a6.png'),
  "Gyrfalcon's Hauberk": icon('e6e10342a97eb3f6b974399ef7214e75.jpg'),
  'No Backup Plans': icon('a5e7aadf7e00089690951e52c35afcbb.jpg'),
  'Wormgod Caress': icon('3baea5888219c87acd58d177ae70f2c2.jpg'),
  'Weapon Surge': icon('7f270af35d5c11f721562de3eb9b226b.png'),
  'Mask of Bakris': icon('d2fdd193c4536cbc9cdaa82e24b7125a.jpg'),
  'Actium War Rig': icon('1c53f341a42cddc22f06ae5948a8b39a.jpg'),
  'The Navigator': icon('f8c8dc6270e116a8677c0edd9d330aa7.png'),
  'Sect of Force': icon('b8a55863e8d952535d306476df20cf3c.jpg'),
  'Argent Ordnance': icon('7148f81e1d12751937f731bc97f37d53.png'),
  'Lucky Pants': icon('fa501bf3740c6b0cdc91f2cafd0547a3.jpg'),
  Peacekeepers: icon('98491ae0d08dc78211ff10f34e42c923.jpg'),
  "Mechaneer's Tricksleeves": icon('cec0919e3c95d134d82f701f2f6b87dd.jpg'),
  "Skyburner's Oath": icon('fc7d4da29a642c1117897e6a4b8db543.jpg'),
  Vexcalibur: icon('735baec8c23ff1416ae6a8c72c729432.jpg'),
  "Slayer's Fang": icon('45ba5d9ee8e425e1f9d50cb561fe4982.jpg'),
  Overcharge: icon('91109353677bd35e988d62d8144d53ad.png'),
  'Tractor Cannon': icon('d3dc7168e0e5b58e025322bd317c65d2.png'),
  "Felwinter's Helm": icon('885fcf7b139b369cb47f4548f1fb658f.jpg'),
  'Particle Reconstruction': icon('e93be604e075d37fb6553827bca8b145.png'),
  'Sealed Ahamkara Grasps': icon('159870075afe5423cbf1d8d46e920ccc.jpg'),
  'Hazardous Propulsion': icon('54ff2f91d443bac8714037a2d37c77d7.jpg'),
  'Boots of the Assembler': icon('4f54f0e8ad3cf58ff4525347c31c652b.jpg'),
  'Song of Flame': icon('ed2e5deb9b67c0120468ee136f98f2b2.png'),
  'Remote Shield': icon('74becd5fc67ed24c152e838b73cd5eef.png'),
  'Arc Compounding': icon('841ae372a0f1df1351b111938b01aa7a.png'),
  'Argent Blade': icon('8c8ec47b96429cb02c2c7640defc79b8.png'),
  'Argent Quiver': icon('be505c181030939d775fdd38fef428e5.png'),
  'Combination Argent Blade': icon('b1f285e95953d68a6e72312234bfd363.png'),
  'Elemental Overdrive': icon('08d63e99efb583e4d0d13058a7ed63f4.png'),
  'Harsh Refraction': icon('83d3cd1ea4cfc888ad17c98857092d65.png'),
  'Solo Operative': icon('0dfd63e45cf5b622a610301afebac679.png'),
  'Targeting Autoloader': icon('af01d655f6082ad2c9eb3ee81b77effa.png'),
  Torch: icon('e438774c2bfe24507bb789adc8855ee1.png'),
};

const pic = (name) => PIC[name];

/** Targets, in display order. Boss is the hero by default. */
export const TARGETS = [
  { id: 'boss', name: 'Bosses', short: 'Boss', note: 'Boss-tier combatants' },
  { id: 'minor', name: 'Minors', short: 'Minor', note: 'Rank-and-file combatants' },
  { id: 'major', name: 'Majors', short: 'Major', note: 'Elite combatants' },
  { id: 'champion', name: 'Champions / Minibosses', short: 'Champ', note: 'Champion and Miniboss ranks' },
  { id: 'shield', name: 'Combatant Shields', short: 'Shield', note: 'Elemental and Champion shields' },
  { id: 'construct', name: 'Constructs & Vehicles', short: 'Construct', note: 'Vehicles, turrets, sentries and crystals' },
];

export const TARGET_IDS = TARGETS.map((target) => target.id);
export const TARGET_BY_ID = Object.fromEntries(TARGETS.map((target) => [target.id, target]));

/** Construct families, used by the Constructs result card and the sources that care. */
export const CONSTRUCTS = [
  { id: 'vehicle', name: 'Vehicle' },
  { id: 'automaton', name: 'Automaton' },
  { id: 'turret', name: 'Turret' },
  { id: 'sentry', name: 'Sentry' },
  { id: 'emplacement', name: 'Emplacement' },
  { id: 'crystal', name: 'Stasis Crystal' },
];
export const CONSTRUCT_BY_ID = Object.fromEntries(CONSTRUCTS.map((entry) => [entry.id, entry]));

/** Shield damage types, relative to Kinetic. */
export const SHIELD_TYPES = [
  { id: 'kinetic', name: 'Kinetic', bonus: 0 },
  { id: 'nonmatching', name: 'Non-matching element', bonus: 1 },
  { id: 'matching', name: 'Matching element', bonus: 2 },
];

/** Colours. */
const C = {
  neutral: '#999999',
  kinetic: '#D8D8D8',
  perk: '#9C7CFF',
  origin: '#7FC8A9',
  debuff: '#B48CE0',
  empowering: '#E0B44C',
  surge: '#5FA8E8',
  amp: '#4FC1B0',
  exotic: '#E8C15A',
  activity: '#6FAE6F',
  shield: '#8FB8E8',
  construct: '#C98A5A',
};

export const CLASSES = [
  { id: 'hunter', name: 'Hunter', icon: icon('05e32a388d9a65a0ef59b2193eee2db4.png') },
  { id: 'titan', name: 'Titan', icon: icon('46a19ddd00d0f6ca822230943103b54a.png') },
  { id: 'warlock', name: 'Warlock', icon: icon('e4006d9a8fe167bd7e83193d7601c89a.png') },
];

export const CATEGORIES = [
  { id: 'general', name: 'General', glyph: 'target', color: C.neutral, blurb: 'Weapons Stat, kinetic bonus and target rules' },
  { id: 'debuffs', name: 'Global Debuffs', glyph: 'debuff', color: C.debuff, blurb: 'Weaken and other global damage debuffs' },
  { id: 'empowering', name: 'Empowering Buffs', glyph: 'empowering', color: C.empowering, blurb: 'Radiant, Well, Weapons of Light and allies' },
  { id: 'surges', name: 'Weapon Surges', glyph: 'surge', color: C.surge, blurb: 'Armor, exotic and artifact surges' },
  { id: 'perks', name: 'Weapon Perks', glyph: 'weapon', color: C.perk, blurb: 'Damage-increasing weapon traits' },
  { id: 'origin', name: 'Origin Traits', glyph: 'trait', color: C.origin, blurb: 'Foundry, activity and destination traits' },
  { id: 'exotics', name: 'Exotics', glyph: 'exotic', color: C.exotic, blurb: 'Exotic armor and weapon damage intrinsics', facets: ['class'] },
  { id: 'artifact', name: 'Artifact', glyph: 'artifact', color: C.amp, blurb: 'Artifact perks and seasonal modifiers' },
  { id: 'activity', name: 'World & Activity', glyph: 'activity', color: C.activity, blurb: 'Activity surges, boons and overcharged weapons' },
];

export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((category) => [category.id, category]));

/* Helpers */

const tidy = (n) => (Math.abs(n) < 1e-12 ? 0 : n);
const flat = (value) => () => value;

/** A fixed bonus with an optional enhanced value. */
const pick = (base, enhanced = base) => (_state, _count, _target, isEnhanced) => (
  isEnhanced ? enhanced : base
);

/** A stack option list with optional enhanced values. */
const stackPick = (base, enhanced = null) => (_state, count, _target, isEnhanced) => {
  const index = Math.max(0, Math.min(base.length - 1, Math.round(count) - 1));
  const values = isEnhanced && enhanced ? enhanced : base;
  return values[index] ?? 0;
};

/** Linear interpolation between two percentages. */
const lerp = (from, to, at, start, end) => {
  const t = Math.max(0, Math.min(1, (at - start) / (end - start)));
  return from + (to - from) * t;
};

const ALL = TARGET_IDS;
const RANKS = ['minor', 'major', 'champion', 'boss'];
const NO_BOSS = ['minor', 'major', 'champion', 'shield', 'construct'];
const BOSSISH = ['champion', 'boss', 'shield', 'construct'];
const CONSTRUCTS_ONLY = ['construct'];
const SHIELDS_ONLY = ['shield'];

const constructId = (state) => CONSTRUCTS[Number(state.__construct) || 0]?.id ?? 'vehicle';
const shieldType = (state) => SHIELD_TYPES[Number(state.__shield) || 0] ?? SHIELD_TYPES[0];

/* Sources */

export const SOURCES = [
  /* General */
  {
    id: 'weapons-stat',
    code: 'ws',
    cat: 'general',
    name: 'Weapons Stat',
    note: 'Character stat weapon damage bonus',
    info: 'Weapons Stat adds weapon damage against combatants. Primary/Special weapons gain +0.15% per point, Heavy weapons +0.10% per point. Points 0–100 apply to Minors and Majors; points 101–200 apply to Bosses only.',
    detail: 'At 200 stat a Primary/Special weapon has +15% against Bosses. The first 100 points give +15% against Minors/Majors and the second 100 add nothing there. Champions/Minibosses, shields and constructs receive no Weapons Stat bonus.',
    glyph: 'target',
    color: C.neutral,
    kind: 'stat',
    stat: {
      initial: 0,
      input: { min: 0, max: 200, step: 1, label: 'Weapons Stat' },
    },
    mode: { key: 'ammo', options: ['standard', 'power'], labels: ['Primary / Special', 'Heavy'], initial: 0 },
    targets: ALL,
    bonus: (state, count, target, enhanced) => {
      const stat = Number(count) || 0;
      const rate = (Number(state[modeKeyFor('weapons-stat')]) === 1) ? 0.001 : 0.0015;
      if (target === 'minor' || target === 'major') return rate * Math.min(stat, 100);
      if (target === 'boss') return rate * Math.max(0, stat - 100);
      return 0;
    },
  },
  {
    id: 'kinetic-intrinsic',
    code: 'kin',
    cat: 'general',
    name: 'Kinetic Intrinsic',
    note: 'Extra base damage on kinetic ammo',
    info: 'Kinetic Primary weapons deal 10% more damage and Kinetic Special weapons 15% more against non-boss combatants. Bosses do not take the bonus.',
    detail: 'Applies to Minors, Majors, Champions/Minibosses, shields and most vehicles. There are no Kinetic Heavy weapons.',
    glyph: 'weapon',
    color: C.kinetic,
    kind: 'toggle',
    mode: { key: 'ammo', options: ['primary', 'special'], labels: ['Primary (+10%)', 'Special (+15%)'], initial: 0 },
    targets: NO_BOSS,
    bonus: (state, _count, target) => {
      if (target === 'construct' && constructId(state) !== 'vehicle') return 0;
      return Number(state[modeKeyFor('kinetic-intrinsic')]) === 1 ? 0.15 : 0.10;
    },
  },
  {
    id: 'shield-damage-type',
    code: 'sdt',
    cat: 'general',
    name: 'Shield damage type',
    note: 'Elemental damage vs combatant shields',
    info: 'Against combatant shields, elemental damage deals 100% more than Kinetic, and matching-element damage deals 200% more than Kinetic (50% more than a non-matching element).',
    detail: 'This is separate from weapon damage buffs. Use it to compare shield damage; it never applies to health or constructs.',
    glyph: 'shield',
    color: C.shield,
    kind: 'toggle',
    hideMode: true,
    mode: {
      key: 'type',
      options: ['kinetic', 'nonmatching', 'matching'],
      labels: ['Kinetic (×1)', 'Non-matching element (+100%)', 'Matching element (+200%)'],
      initial: 0,
    },
    targets: SHIELDS_ONLY,
    bonus: (state) => shieldType(state).bonus,
  },

  /* Weapon Perks */
  {
    id: 'aggregate-charge',
    code: 'ac',
    cat: 'perks',
    name: 'Aggregate Charge',
    note: 'Vs elementally debuffed enemies',
    info: 'Deals 10% / 20% / 30% increased damage against enemies carrying 1 / 2 / 3 unique elemental debuffs.',
    detail: 'Unique debuffs: Blind/Jolt, Scorch/Ignition, Suppression/Volatile/Weaken, Slow/Freeze/Shatter, Sever/Suspend/Unravel.',
    icon: pic('Aggregate Charge'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 3, step: 1, label: 'debuffs', prefix: 'x' }, initial: 1 },
    bonus: (_state, count, _target, enhanced) => (enhanced ? 0.11 : 0.10) * Math.max(0, Math.min(3, Math.round(count))),
  },
  {
    id: 'elemental-honing',
    code: 'eh',
    cat: 'perks',
    name: 'Elemental Honing',
    note: 'Elemental vs kinetic alignment',
    info: 'Each unique element used grants a stack. Elemental weapon damage rises from 2.5% to 35%; kinetic weapon damage rises from 10% to 40% at x1–x5.',
    detail: 'Kinetic damage does not trigger the buff. Stacks persist through stow.',
    icon: pic('Elemental Honing'),
    color: C.perk,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4, 5], labels: ['x1', 'x2', 'x3', 'x4', 'x5'], initial: 1, label: 'elements' },
    mode: { key: 'weapon', options: ['elemental', 'kinetic'], labels: ['Elemental weapon', 'Kinetic weapon'], initial: 0 },
    bonus: (state, count) => {
      const index = Math.max(0, Math.min(4, Math.round(count) - 1));
      const kinetic = Number(state[modeKeyFor('elemental-honing')]) === 1;
      const values = kinetic
        ? [0.10, 0.20, 0.30, 0.35, 0.40]
        : [0.025, 0.10, 0.20, 0.30, 0.35];
      return values[index] ?? 0;
    },
  },
  {
    id: 'trench-barrel',
    code: 'tb',
    cat: 'perks',
    name: 'Trench Barrel',
    note: 'Melee-triggered burst window',
    info: 'After melee damage, the next 3 shots within 5 seconds deal 50% increased damage.',
    detail: 'Also reduces falloff and grants handling/reload. Removed on stow.',
    icon: pic('Trench Barrel'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.50),
  },
  {
    id: 'reapers-tithe',
    code: 'rt',
    cat: 'perks',
    name: "Reaper's Tithe",
    note: 'Multi-kill weapon window',
    info: 'Killing 2 / 3 / 4 enemies at once grants 20% / 30% / 40% increased weapon damage for 15 seconds.',
    detail: 'Further weapon kills extend the duration. A higher simultaneous kill count does not upgrade an existing buff.',
    icon: pic("Reaper's Tithe"),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 2, max: 4, step: 1, label: 'kills' }, initial: 2 },
    bonus: (_state, count) => 0.10 * Math.max(0, Math.min(4, Math.round(count))),
  },
  {
    id: 'chaos-reshaped',
    code: 'cr',
    cat: 'perks',
    name: 'Chaos Reshaped',
    note: 'Sustained combat damage',
    info: 'After maintaining combat for 12 seconds, chaos reshaped x1 grants 20% increased damage; x2 grants 35% and a healing effect.',
    detail: 'Dealing or receiving damage refreshes the buff. Stacks persist through stow.',
    icon: pic('Chaos Reshaped'),
    color: C.perk,
    kind: 'stacks',
    stacks: { options: [1, 2], labels: ['x1', 'x2'], initial: 1, label: 'stacks' },
    bonus: stackPick([0.20, 0.35]),
  },
  {
    id: 'explosive-payload',
    code: 'ep',
    cat: 'perks',
    name: 'Explosive Payload',
    note: 'Bodyshot damage increase',
    info: '50% of non-precision impact damage becomes explosive. Overall bodyshot damage rises by 15% of the weapon\'s bodyshot damage; the precision increase is 15% divided by the precision multiplier.',
    detail: 'Bodyshot damage is unchanged; precision damage stays roughly the same. The card shows the bodyshot increase.',
    icon: pic('Explosive Payload'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.15),
  },
  {
    id: 'timed-payload',
    code: 'tp',
    cat: 'perks',
    name: 'Timed Payload',
    note: 'Bodyshot damage increase',
    info: '55% of non-precision impact damage becomes a timed payload. Overall bodyshot damage rises by 16.5% of the weapon\'s bodyshot damage; the precision increase is smaller.',
    detail: 'Bodyshot damage is unchanged; precision damage stays roughly the same. The card shows the bodyshot increase.',
    icon: pic('Timed Payload'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.165),
  },
  {
    id: 'all-star',
    code: 'as',
    cat: 'perks',
    name: 'All-Star',
    note: 'Ammo brick damage window',
    info: 'Picking up an ammo brick grants 35% increased damage, +100 reload and faster reload for 6 seconds.',
    detail: 'Kinetic synthesis or special bricks extend it; heavy bricks grant 8 seconds.',
    icon: pic('All-Star'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.35),
  },
  {
    id: 'mega-kill-clip',
    code: 'mkc',
    cat: 'perks',
    name: 'Mega Kill Clip',
    note: 'Reload after a kill',
    info: 'Finishing a reload within 10 seconds of a weapon kill grants 40% increased damage for (2 × kills) + 2 seconds.',
    detail: 'The damage is fixed at 40%; additional kills only extend the duration.',
    icon: pic('Mega Kill Clip'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.40),
  },
  {
    id: 'redirection',
    code: 'red',
    cat: 'perks',
    name: 'Redirection',
    note: 'Consume stacks vs tougher targets',
    info: 'Hits on Rank-and-File build stacks. Hits on Elites, Minibosses, Champions, Bosses and vehicles consume up to 3 stacks, granting 33% increased damage per stack (up to 100%).',
    detail: 'Enhanced: 50% per stack, up to 100% at 2 stacks. This card applies to Majors, Champions/Minibosses, Bosses and vehicles; it does not affect Minors or non-vehicle constructs.',
    icon: pic('Redirection'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 3, step: 1, label: 'stacks', prefix: 'x' }, initial: 3 },
    targets: ['major', 'champion', 'boss', 'construct'],
    bonus: (state, count, target, enhanced) => {
      if (target === 'construct' && constructId(state) !== 'vehicle') return 0;
      return Math.min(1, (enhanced ? 0.50 : 0.33) * Math.max(0, Math.min(3, Math.round(count))));
    },
  },
  {
    id: 'bait-and-switch',
    code: 'bs',
    cat: 'perks',
    name: 'Bait and Switch',
    note: 'Hit with all three weapons',
    info: 'Dealing damage with each equipped weapon within 7 seconds grants 30% increased damage for 10 seconds.',
    detail: 'Cannot be refreshed until it expires; persists through stow.',
    icon: pic('Bait and Switch'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.30),
  },
  {
    id: 'high-ground',
    code: 'hg',
    cat: 'perks',
    name: 'High Ground',
    note: 'Kill or height advantage',
    info: 'Kills or dealing damage from above grant stacks. At x1 / x2 / x3 the weapon deals 10% / 17.5% / 25% increased damage.',
    detail: 'Requires being grounded and above the target. Persists through stow.',
    icon: pic('High Ground'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 3, step: 1, label: 'stacks', prefix: 'x' }, initial: 3 },
    bonus: (_state, count) => 0.10 + 0.075 * (Math.max(1, Math.min(3, Math.round(count))) - 1),
  },
  {
    id: 'lasting-impression',
    code: 'li',
    cat: 'perks',
    name: 'Lasting Impression',
    note: 'Delayed rocket explosion',
    info: 'Rockets attach on impact and detonate after 3 seconds, dealing an additional 35% explosive damage.',
    detail: 'Also grants +50 blast radius. The delay means the damage is not immediate.',
    icon: pic('Lasting Impression'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.35),
  },
  {
    id: 'desperate-measures',
    code: 'dm',
    cat: 'perks',
    name: 'Desperate Measures',
    note: 'Kills and ability kills',
    info: 'Weapon kills grant x1 (10%). Grenade or melee kills grant x2 (20%); another ability kill while x2 is active grants x3 (30%).',
    detail: 'Weapon kills refresh the duration. Persists through stow.',
    icon: pic('Desperate Measures'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 3, step: 1, label: 'stacks', prefix: 'x' }, initial: 1 },
    bonus: (_state, count) => 0.10 * Math.max(0, Math.min(3, Math.round(count))),
  },
  {
    id: 'master-of-arms',
    code: 'moa',
    cat: 'perks',
    name: 'Master of Arms',
    note: 'Weapon-kill chaining',
    info: 'A weapon kill grants x1 (15%). Another kill while x1 is active grants x2 (25%).',
    detail: 'x2 drops back to x1 when it expires; persists through stow.',
    icon: pic('Master of Arms'),
    color: C.perk,
    kind: 'stacks',
    stacks: { options: [1, 2], labels: ['x1', 'x2'], initial: 1, label: 'stacks' },
    bonus: stackPick([0.15, 0.25]),
  },
  {
    id: 'rampage',
    code: 'ram',
    cat: 'perks',
    name: 'Rampage',
    note: 'Kill stacks',
    info: 'Weapon kills grant 11% / 22% / 33% increased damage at x1 / x2 / x3.',
    detail: 'Additional kills refresh the duration; stacks decay one at a time and persist through stow.',
    icon: pic('Rampage'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 3, step: 1, label: 'stacks', prefix: 'x' }, initial: 3 },
    bonus: (_state, count) => 0.11 * Math.max(0, Math.min(3, Math.round(count))),
  },
  {
    id: 'explosive-light',
    code: 'el',
    cat: 'perks',
    name: 'Explosive Light',
    note: 'Orb-charged explosive damage',
    info: 'Firing consumes a stack. Grenade Launchers receive 60% increased explosive damage; Rocket Launchers receive 25% increased impact and explosive damage.',
    detail: 'Does not increase Wolfpack Rounds. Stacks are lost on death.',
    icon: pic('Explosive Light'),
    color: C.perk,
    kind: 'toggle',
    mode: { key: 'weapon', options: ['gl', 'rl'], labels: ['Grenade Launcher (+60%)', 'Rocket Launcher (+25%)'], initial: 1 },
    bonus: (state) => (Number(state[modeKeyFor('explosive-light')]) === 0 ? 0.60 : 0.25),
  },
  {
    id: 'whirlwind-blade',
    code: 'wb',
    cat: 'perks',
    name: 'Whirlwind Blade',
    note: 'Sword hit stacks',
    info: 'Powered Sword hits grant 3% increased damage per stack, up to 30% at 10 stacks.',
    detail: 'Blocking or stowing removes all stacks.',
    icon: pic('Whirlwind Blade'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 10, step: 1, label: 'stacks', prefix: 'x' }, initial: 10 },
    bonus: (_state, count) => 0.03 * Math.max(0, Math.min(10, Math.round(count))),
  },
  {
    id: 'golden-tricorn',
    code: 'gt',
    cat: 'perks',
    name: 'Golden Tricorn',
    note: 'Kill, then matching ability kill',
    info: 'A weapon kill grants x1 (15%). A matching grenade or powered melee kill while active grants x2 (50%).',
    detail: 'Removed on stow.',
    icon: pic('Golden Tricorn'),
    color: C.perk,
    kind: 'stacks',
    stacks: { options: [1, 2], labels: ['x1', 'x2'], initial: 1, label: 'stacks' },
    bonus: stackPick([0.15, 0.50]),
  },
  {
    id: 'gear-shift',
    code: 'gs',
    cat: 'perks',
    name: 'Gear Shift',
    note: 'Reload after kill or Amplified',
    info: 'Reloading within the window or becoming Amplified grants stacks: 15% / 20% / 25% / 30% / 35% at x1–x5.',
    detail: 'Persists through stow.',
    icon: pic('Gear Shift'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 5, step: 1, label: 'stacks', prefix: 'x' }, initial: 5 },
    bonus: (_state, count) => 0.10 + 0.05 * Math.max(1, Math.min(5, Math.round(count))),
  },
  {
    id: 'focused-fury',
    code: 'ff',
    cat: 'perks',
    name: 'Focused Fury',
    note: 'Precision-hit window',
    info: 'Scoring 35% of the magazine as precision hits grants 25% increased damage for 10.5 seconds.',
    detail: 'Does not increase the damage of Explosive Damage perks. The precision counter resets on reload or stow.',
    icon: pic('Focused Fury'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.25),
  },
  {
    id: 'one-for-all',
    code: 'ofa',
    cat: 'perks',
    name: 'One for All',
    note: 'Hit three enemies',
    info: 'Damaging 3 separate enemies within 3 seconds grants 35% increased damage for 10 seconds.',
    detail: 'Cannot be refreshed until it expires; persists through stow.',
    icon: pic('One for All'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.35),
  },
  {
    id: 'surrounded',
    code: 'sur',
    cat: 'perks',
    name: 'Surrounded',
    note: 'Within 15m of three enemies',
    info: 'While within 15 metres of 3 enemies, deals 40% increased damage. Swords and explosive GL/RL damage receive 35%; direct GL/RL impact damage receives 40%.',
    detail: 'Enhanced: 47% (35% becomes 41.8%). The buff lingers for 1.5 seconds after the condition ends.',
    icon: pic('Surrounded'),
    color: C.perk,
    kind: 'toggle',
    mode: { key: 'weapon', options: ['explosive', 'impact'], labels: ['Sword / GL / RL explosion', 'GL / RL impact'], initial: 0 },
    bonus: (state, _count, _target, enhanced) => {
      const impact = Number(state[modeKeyFor('surrounded')]) === 1;
      if (impact) return enhanced ? 0.47 : 0.40;
      return enhanced ? 0.418 : 0.35;
    },
  },
  {
    id: 'killing-tally',
    code: 'kt',
    cat: 'perks',
    name: 'Killing Tally',
    note: 'Kill stacks before stow',
    info: 'Weapon kills grant 10% / 20% / 30% increased damage at x1 / x2 / x3.',
    detail: 'Stacks are removed on stow or reload.',
    icon: pic('Killing Tally'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 3, step: 1, label: 'stacks', prefix: 'x' }, initial: 3 },
    bonus: (_state, count) => 0.10 * Math.max(0, Math.min(3, Math.round(count))),
  },
  {
    id: 'recombination',
    code: 'rec',
    cat: 'perks',
    name: 'Recombination',
    note: 'Elemental-kill stacks',
    info: 'Elemental kills grant 10% increased damage for the next shot per stack, up to 100% at 10 stacks.',
    detail: 'Enhanced: 12.5% per stack, up to 100% at 8 stacks. Stacks persist through stow.',
    icon: pic('Recombination'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 10, step: 1, label: 'stacks', prefix: 'x' }, initial: 10 },
    bonus: stackPick(
      [0.10, 0.20, 0.30, 0.40, 0.50, 0.60, 0.70, 0.80, 0.90, 1.00],
      [0.125, 0.25, 0.375, 0.50, 0.625, 0.75, 0.875, 1.00, 1.00, 1.00],
    ),
  },
  {
    id: 'collective-action',
    code: 'ca',
    cat: 'perks',
    name: 'Collective Action',
    note: 'Elemental pickup window',
    info: 'Picking up an elemental pickup grants 30% increased damage for a pickup-based duration.',
    detail: 'Enhanced: 33%. Firesprites and Void Breaches add 8 seconds; other pickups add 4 seconds, up to 16 seconds.',
    icon: pic('Collective Action'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.30, 0.33),
  },
  {
    id: 'reservoir-burst',
    code: 'rb',
    cat: 'perks',
    name: 'Reservoir Burst',
    note: 'Full-magazine window',
    info: 'While at or above 100% magazine capacity, deals 30% increased damage.',
    detail: 'Enhanced: 33%. The buff lingers 0.35 seconds so the final burst benefits.',
    icon: pic('Reservoir Burst'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.30, 0.33),
  },
  {
    id: 'adrenaline-junkie',
    code: 'aj',
    cat: 'perks',
    name: 'Adrenaline Junkie',
    note: 'Weapon and grenade kills',
    info: 'Weapon or grenade kills grant 6.7% / 13.3% / 20% / 26.6% / 33.3% increased damage at x1–x5.',
    detail: 'Grenade kills grant 5 stacks. Persists through stow.',
    icon: pic('Adrenaline Junkie'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 5, step: 1, label: 'stacks', prefix: 'x' }, initial: 5 },
    bonus: (_state, count) => 0.0667 * Math.max(0, Math.min(5, Math.round(count))),
  },
  {
    id: 'frenzy',
    code: 'frz',
    cat: 'perks',
    name: 'Frenzy',
    note: 'Sustained combat',
    info: 'After maintaining combat for 12 seconds, grants 15% increased damage for 7 seconds.',
    detail: 'Dealing or receiving damage refreshes it; persists through stow.',
    icon: pic('Frenzy'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.15),
  },
  {
    id: 'vorpal-weapon',
    code: 'vw',
    cat: 'perks',
    name: 'Vorpal Weapon',
    note: 'Bonus vs bosses and vehicles',
    info: 'Increases damage against Minibosses, Champions, Bosses and vehicles. Primary weapons +20%, Special +15%, Heavy +10%.',
    detail: 'Does not apply to Minors or Majors. Vehicles only among constructs.',
    icon: pic('Vorpal Weapon'),
    color: C.perk,
    kind: 'toggle',
    mode: { key: 'ammo', options: ['primary', 'special', 'power'], labels: ['Primary (+20%)', 'Special (+15%)', 'Heavy (+10%)'], initial: 0 },
    targets: BOSSISH,
    bonus: (state, _count, target) => {
      if (target === 'construct' && constructId(state) !== 'vehicle') return 0;
      const mode = Math.max(0, Math.min(2, Math.round(Number(state[modeKeyFor('vorpal-weapon')]) || 0)));
      return [0.20, 0.15, 0.10][mode];
    },
  },
  {
    id: 'paracausal-affinity',
    code: 'pa',
    cat: 'perks',
    name: 'Paracausal Affinity',
    note: 'Alignment-matching kills',
    info: 'Killing with a source matching the weapon\'s alignment grants 20% increased damage for 7 seconds.',
    detail: 'Light = Arc/Solar/Void; Darkness = Stasis/Strand. Persists through stow.',
    icon: pic('Paracausal Affinity'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.20),
  },
  {
    id: 'box-breathing',
    code: 'bb',
    cat: 'perks',
    name: 'Box Breathing',
    note: 'ADS precision window',
    info: 'After 1.5 seconds of ADS without firing, the next shot deals 40% increased weakspot damage. Heavy Sniper Rifles and Glaives receive 30%.',
    detail: 'Precision hits only. Does not work on a Divinity bubble.',
    icon: pic('Box Breathing'),
    color: C.perk,
    kind: 'toggle',
    mode: { key: 'weapon', options: ['other', 'heavy'], labels: ['Other weapons (+40%)', 'Heavy Sniper / Glaive (+30%)'], initial: 0 },
    bonus: (state) => (Number(state[modeKeyFor('box-breathing')]) === 1 ? 0.30 : 0.40),
  },
  {
    id: 'controlled-burst',
    code: 'cb',
    cat: 'perks',
    name: 'Controlled Burst',
    note: 'Full-burst hits',
    info: 'Hitting with every bolt in a burst, or scoring a kill, grants 20% increased damage for 2 seconds.',
    detail: 'Persists through stow.',
    icon: pic('Controlled Burst'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.20),
  },
  {
    id: 'firing-line',
    code: 'fl',
    cat: 'perks',
    name: 'Firing Line',
    note: 'Precision damage near allies',
    info: 'While within 15 metres of 2 allies, deals 20% increased precision damage.',
    detail: 'Precision hits only. Also grants +10 handling.',
    icon: pic('Firing Line'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.20),
  },
  {
    id: 'swashbuckler',
    code: 'sw',
    cat: 'perks',
    name: 'Swashbuckler',
    note: 'Weapon and melee kills',
    info: 'Weapon or melee kills grant 6.7% / 13.3% / 20% / 26.6% / 33.3% increased damage at x1–x5.',
    detail: 'Melee kills grant 5 stacks and a longer duration. Removed on stow.',
    icon: pic('Swashbuckler'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 5, step: 1, label: 'stacks', prefix: 'x' }, initial: 5 },
    bonus: (_state, count) => 0.0667 * Math.max(0, Math.min(5, Math.round(count))),
  },
  {
    id: 'close-to-melee',
    code: 'ctm',
    cat: 'perks',
    name: 'Close to Melee',
    note: 'Glaive melee damage',
    info: 'A Glaive projectile kill grants 60% increased Glaive melee damage for 10 seconds.',
    detail: 'Melee damage bonuses are additive with each other. Persists through stow.',
    icon: pic('Close to Melee'),
    color: C.perk,
    kind: 'toggle',
    group: 'melee',
    bonus: pick(0.60),
  },
  {
    id: 'sword-logic',
    code: 'sl',
    cat: 'perks',
    name: 'Sword Logic',
    note: 'Stack chosen by rank killed',
    info: 'The rank of the highest enemy killed sets the buff: Rank-and-File 15%, Elite 25%, Champion/Miniboss 35%, Boss 50%.',
    detail: 'The buff applies to all targets; the selector is the rank you killed. Persists through stow.',
    icon: pic('Sword Logic'),
    color: C.perk,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4], labels: ['Rank-and-File kill', 'Elite kill', 'Champion/Miniboss kill', 'Boss kill'], initial: 4, label: 'kill type' },
    bonus: stackPick([0.15, 0.25, 0.35, 0.50]),
  },
  {
    id: 'target-lock',
    code: 'tl',
    cat: 'perks',
    name: 'Target Lock',
    note: 'Sustained-hit ramp',
    info: 'Sustained hits ramp damage from 16.7% to 40% over a magazine, averaging about 25%.',
    detail: 'Enhanced: 18.8% start, 45% cap, 28.3% average. Select the point in the ramp you want to model.',
    icon: pic('Target Lock'),
    color: C.perk,
    kind: 'stacks',
    stacks: { options: [1, 2, 3], labels: ['Start', 'Average', 'Max'], initial: 2, label: 'ramp' },
    bonus: stackPick([0.167, 0.25, 0.40], [0.188, 0.283, 0.45]),
  },
  {
    id: 'stopping-power',
    code: 'sp',
    cat: 'perks',
    name: 'Stopping Power',
    note: 'Low-health target bonus',
    info: 'Deals 7% / 10% / 15% increased damage while the target is below 30% / 23% / 18% health. Enhanced raises the first threshold to 33%.',
    detail: 'Shields are ignored when checking the health thresholds.',
    icon: pic('Stopping Power'),
    color: C.perk,
    kind: 'stacks',
    stacks: { options: [1, 2, 3], labels: ['<30% HP', '<23% HP', '<18% HP'], initial: 3, label: 'target health' },
    bonus: stackPick([0.07, 0.10, 0.15]),
  },
  {
    id: 'deconstruct',
    code: 'dec',
    cat: 'perks',
    name: 'Deconstruct',
    note: 'Construct and vehicle damage',
    info: 'Sustained hits grant 40% increased damage against constructs and vehicles.',
    detail: 'Constructs include barricades, turrets, Stasis crystals and other objects created in the field. Does not affect combatant ranks. Also refills 10% of the magazine.',
    icon: pic('Deconstruct'),
    color: C.perk,
    kind: 'toggle',
    targets: CONSTRUCTS_ONLY,
    bonus: pick(0.40),
  },
  {
    id: 'en-garde',
    code: 'eg',
    cat: 'perks',
    name: 'En Garde',
    note: 'Sword ready window',
    info: 'Readying a Sword grants 30% increased damage for 1 second.',
    detail: 'Cannot be refreshed until it expires.',
    icon: pic('En Garde'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.30),
  },
  {
    id: 'counterattack',
    code: 'cnt',
    cat: 'perks',
    name: 'Counterattack',
    note: 'Guard, then strike',
    info: 'Taking damage within 0.5 seconds of starting to guard grants 50% increased damage for 2 seconds.',
    detail: 'Sword guard only.',
    icon: pic('Counterattack'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.50),
  },
  {
    id: 'circle-of-life',
    code: 'col',
    cat: 'perks',
    name: 'Circle of Life',
    note: 'Support Frame boost',
    info: 'Triggering Support Frame Boost grants 25% increased damage for 10 seconds.',
    detail: 'Persists through stow.',
    icon: pic('Circle of Life'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.25),
  },
  {
    id: 'kill-clip',
    code: 'kc',
    cat: 'perks',
    name: 'Kill Clip',
    note: 'Reload after kill',
    info: 'Finishing a reload within 3.5 seconds of a weapon kill grants 25% increased damage for 5 seconds.',
    detail: 'Does not increase the damage of Explosive Damage perks. Removed on stow.',
    icon: pic('Kill Clip'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.25),
  },
  {
    id: 'precision-instrument',
    code: 'pi',
    cat: 'perks',
    name: 'Precision Instrument',
    note: 'Precision-hit stacks',
    info: 'Direct hits grant precision damage stacks: 4.17% / 8.33% / 12.5% / 16.67% / 20.83% / 25% at x1–x6.',
    detail: 'Enhanced: 5% per stack up to 30%. All stacks are removed on a miss.',
    icon: pic('Precision Instrument'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 6, step: 1, label: 'stacks', prefix: 'x' }, initial: 6 },
    bonus: (_state, count, _target, enhanced) => (enhanced ? 0.05 : 0.0417) * Math.max(0, Math.min(6, Math.round(count))),
  },
  {
    id: 'binary-orbit',
    code: 'bo',
    cat: 'perks',
    name: 'Binary Orbit',
    note: 'Opposing-alignment kill',
    info: 'Killing with an opposing-alignment source grants 25% increased damage for 8.5 seconds.',
    detail: 'Light kill buffs Darkness weapons and vice versa. Persists through stow.',
    icon: pic('Binary Orbit'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.25),
  },
  {
    id: 'harmony',
    code: 'har',
    cat: 'perks',
    name: 'Harmony',
    note: 'Kill with another weapon',
    info: 'Readying a weapon within 3 seconds of a kill with a different weapon grants 20% increased damage for 7 seconds.',
    detail: 'Persists through stow.',
    icon: pic('Harmony'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.20),
  },
  {
    id: 'blunt-execution-rounds',
    code: 'ber',
    cat: 'perks',
    name: 'Blunt Execution Rounds',
    note: 'Melee-triggered burst',
    info: 'Melee damage within 15 metres grants 500% increased damage for the next burst within 10 seconds.',
    detail: 'Removed on stow if active. Some sprint/slide/slam melees do not trigger it.',
    icon: pic('Blunt Execution Rounds'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(5.00),
  },
  {
    id: 'full-court',
    code: 'fc',
    cat: 'perks',
    name: 'Full Court',
    note: 'Projectile flight time',
    info: 'Explosive and burn damage scale with projectile lifetime: 0% at 0.2 seconds up to 35% at 1.1 seconds.',
    detail: 'The card models mid-flight (17.5%) and maximum (35%).',
    icon: pic('Full Court'),
    color: C.perk,
    kind: 'stacks',
    stacks: { options: [1, 2], labels: ['Mid flight', 'Max'], initial: 2, label: 'flight time' },
    bonus: stackPick([0.175, 0.35]),
  },
  {
    id: 'thermal-atomization',
    code: 'ta',
    cat: 'perks',
    name: 'Thermal Atomization',
    note: 'Heat-based impact damage',
    info: 'As heat rises from 50% to 100%, impact damage increases from 8.25% to 15%.',
    detail: '8.6% at 60%, 9.7% at 70%, 10.9% at 80%, 15% at 90%+. Does not increase Explosive Damage perks.',
    icon: pic('Thermal Atomization'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 50, max: 100, step: 5, label: 'heat' }, initial: 90 },
    bonus: (_state, count) => {
      const heat = Math.max(50, Math.min(100, Number(count) || 50));
      if (heat >= 90) return 0.15;
      if (heat >= 80) return 0.109;
      if (heat >= 70) return 0.097;
      if (heat >= 60) return 0.086;
      return 0.0825;
    },
  },
  {
    id: 'assassins-blade',
    code: 'ab',
    cat: 'perks',
    name: "Assassin's Blade",
    note: 'Weapon-kill window',
    info: 'A weapon kill grants 15% increased damage for 5 seconds.',
    detail: 'Also grants movement speed. Remains active while stowed.',
    icon: pic("Assassin's Blade"),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.15),
  },
  {
    id: 'multikill-clip',
    code: 'mkc2',
    cat: 'perks',
    name: 'Multikill Clip',
    note: 'Multi-kill reload',
    info: 'Reloading after 1 / 2 / 3+ rapid kills grants 16.7% / 33.3% / 50% increased damage.',
    detail: 'The buff is overwritten on reactivation and removed on stow.',
    icon: pic('Multikill Clip'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 3, step: 1, label: 'kills' }, initial: 3 },
    bonus: (_state, count) => { const n = Math.max(0, Math.min(3, Math.round(count))); return n >= 3 ? 0.50 : 0.1667 * n; },
  },
  {
    id: 'adagio',
    code: 'ada',
    cat: 'perks',
    name: 'Adagio',
    note: 'Slower, harder-hitting shots',
    info: 'A weapon kill grants 30% increased damage (27% on Hand Cannons) for 7 seconds.',
    detail: 'Also slows the refire/charge/draw rate. Removed on stow.',
    icon: pic('Adagio'),
    color: C.perk,
    kind: 'toggle',
    mode: { key: 'weapon', options: ['other', 'hc'], labels: ['Other weapons (+30%)', 'Hand Cannon (+27%)'], initial: 0 },
    bonus: (state) => (Number(state[modeKeyFor('adagio')]) === 1 ? 0.27 : 0.30),
  },
  {
    id: 'magnificent-howl',
    code: 'mh',
    cat: 'perks',
    name: 'Magnificent Howl',
    note: 'Precision-kill shots',
    info: 'Reloading with Precision Final Blows converts them into Magnificent Howl shots. Each shot deals 50% increased damage.',
    detail: 'Enhanced: 55%. Stacks persist through stow.',
    icon: pic('Magnificent Howl'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.50, 0.55),
  },
  {
    id: 'high-impact-reserves',
    code: 'hir',
    cat: 'perks',
    name: 'High-Impact Reserves',
    note: 'Low-magazine damage',
    info: 'As the magazine falls below 50%, direct damage rises from 12.1% to 25.6% at 7.5% magazine. Fusion Rifles and Aggressive LFRs use 10.3% to 22.9%.',
    detail: 'Does not increase the damage of Explosive Damage perks. Set the magazine percentage you want to model.',
    icon: pic('High-Impact Reserves'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 50, step: 1, label: 'magazine' }, initial: 50 },
    mode: { key: 'weapon', options: ['standard', 'fusion'], labels: ['Standard', 'Fusion / Aggressive LFR'], initial: 0 },
    bonus: (state, count) => {
      const fusion = Number(state[modeKeyFor('high-impact-reserves')]) === 1;
      const mag = Math.max(1, Math.min(50, Number(count) || 50));
      return lerp(fusion ? 0.103 : 0.121, fusion ? 0.229 : 0.256, 50 - mag, 0, 42.5);
    },
  },
  {
    id: 'kickstart',
    code: 'ks',
    cat: 'perks',
    name: 'Kickstart',
    note: 'Slide-triggered window',
    info: 'Sliding after a 1.5-second sprint grants 15% increased damage for 1.3 seconds.',
    detail: 'Also improves charge time.',
    icon: pic('Kickstart'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.15),
  },
  {
    id: 'shattering-blade',
    code: 'sb',
    cat: 'perks',
    name: 'Shattering Blade',
    note: 'Final heavy-ammo attack',
    info: 'If a Heavy Attack consumes all remaining Heavy Ammo, it grants 65% increased damage (70% for explosive/splash damage).',
    detail: 'Grounded Heavy Attack only.',
    icon: pic('Shattering Blade'),
    color: C.perk,
    kind: 'toggle',
    mode: { key: 'type', options: ['ground', 'explosive'], labels: ['Grounded heavy (+65%)', 'Explosive/splash (+70%)'], initial: 0 },
    bonus: (state) => (Number(state[modeKeyFor('shattering-blade')]) === 1 ? 0.70 : 0.65),
  },

  /* Origin Traits */
  {
    id: 'forges-kin',
    code: 'fk',
    cat: 'origin',
    name: "Forge's Kin",
    note: 'Black Armory stacking trait',
    info: 'With 2 Black Armory weapons, grants 5% increased damage; with 3, 10%. A single weapon grants no damage bonus.',
    detail: 'Enhanced: 6.5% / 13%. Also grants reload and ammo generation.',
    icon: pic("Forge's Kin"),
    color: C.origin,
    kind: 'stacks',
    stacks: { input: { min: 2, max: 3, step: 1, label: 'weapons' }, initial: 3 },
    bonus: (_state, count, _target, enhanced) => { const n = Math.max(2, Math.min(3, Math.round(count))); return enhanced ? (n === 3 ? 0.13 : 0.065) : (n === 3 ? 0.10 : 0.05); },
  },
  {
    id: 'accelerated-assault',
    code: 'aa',
    cat: 'origin',
    name: 'Accelerated Assault',
    note: 'Sustained-hit trait',
    info: 'Three hits within the window grant 5% increased damage for 4 seconds.',
    detail: 'Enhanced: 6%. Single-shot weapons and Swords use a longer window and grant 8 seconds.',
    icon: pic('Accelerated Assault'),
    color: C.origin,
    kind: 'toggle',
    bonus: pick(0.05, 0.06),
  },
  {
    id: 'heretical-behavior',
    code: 'hb',
    cat: 'origin',
    name: 'Heretical Behavior',
    note: 'Sustained-hit trait',
    info: 'Four hits within 3 seconds grant 10% increased damage for 7.5 seconds.',
    detail: 'Revives grant a longer duration. Also grants handling and reload.',
    icon: pic('Heretical Behavior'),
    color: C.origin,
    kind: 'toggle',
    bonus: pick(0.10),
  },
  {
    id: 'tenacity',
    code: 'ten',
    cat: 'origin',
    name: 'Tenacity',
    note: 'Kill stacks',
    info: 'Each stack grants 0.5% increased damage, up to 10% at 20 stacks.',
    detail: 'Stacks persist until death. Also grants handling and reload.',
    icon: pic('Tenacity'),
    color: C.origin,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 20, step: 1, label: 'stacks', prefix: 'x' }, initial: 20 },
    bonus: (_state, count) => 0.005 * Math.max(0, Math.min(20, Math.round(count))),
  },
  {
    id: 'advanced-reflexes',
    code: 'ar',
    cat: 'origin',
    name: 'Advanced Reflexes',
    note: 'Damage-response window',
    info: 'ADS or guarding within 1.5 seconds of taking damage grants 5% increased damage for 7.5 seconds.',
    detail: 'Cannot be refreshed until it expires; persists through stow.',
    icon: pic('Advanced Reflexes'),
    color: C.origin,
    kind: 'toggle',
    bonus: pick(0.05),
  },
  {
    id: 'imperial-allegiance',
    code: 'ia',
    cat: 'origin',
    name: 'Imperial Allegiance',
    note: 'Allies nearby, above 50% heat',
    info: 'Each ally within 15 metres grants 3.5% increased damage while above 50% heat, up to 10.5% at 3 allies.',
    detail: 'Also improves cooling.',
    icon: pic('Imperial Allegiance'),
    color: C.origin,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 3, step: 1, label: 'allies' }, initial: 3 },
    bonus: (_state, count) => 0.035 * Math.max(0, Math.min(3, Math.round(count))),
  },
  {
    id: 'ambush',
    code: 'amb',
    cat: 'origin',
    name: 'Ambush',
    note: 'Out-of-combat opening shot',
    info: 'After 5 seconds without dealing or receiving damage, the next window grants increased damage against combatants: 10.78% for most weapon types, 8.88% for Linear Fusion Rifles.',
    detail: 'Lasts 2 seconds after dealing or receiving damage. Bows also draw faster.',
    icon: pic('Ambush'),
    color: C.origin,
    kind: 'toggle',
    mode: { key: 'weapon', options: ['other', 'lfr'], labels: ['Bow/Glaive/MG/Pulse/Trace (+10.78%)', 'Linear Fusion (+8.88%)'], initial: 0 },
    bonus: (state) => (Number(state[modeKeyFor('ambush')]) === 1 ? 0.0888 : 0.1078),
  },
  {
    id: 'frame-of-reference',
    code: 'for',
    cat: 'origin',
    name: 'Frame of Reference',
    note: 'Kill stacks',
    info: 'Each stack grants 1.4% increased weapon damage, up to 7% at x5.',
    detail: 'Also grants range and reload. Persists while stowed.',
    icon: pic('Frame of Reference'),
    color: C.origin,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 5, step: 1, label: 'stacks', prefix: 'x' }, initial: 5 },
    bonus: (_state, count) => 0.014 * Math.max(0, Math.min(5, Math.round(count))),
  },
  {
    id: 'eyes-up',
    code: 'eu',
    cat: 'origin',
    name: 'Eyes Up',
    note: 'Combat-start stacks',
    info: 'Kills after entering combat grant stacks of Eyes Up. Damage scales from 1.27% at x1 to 5% at x15.',
    detail: 'Also grants range and reload. Stacks persist through stow.',
    icon: pic('Eyes Up'),
    color: C.origin,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 15, step: 1, label: 'stacks', prefix: 'x' }, initial: 15 },
    bonus: (_state, count) => lerp(0.0127, 0.05, Math.max(1, Math.min(15, Number(count) || 1)), 1, 15),
  },
  {
    id: 'hakke-breach-armaments',
    code: 'hba',
    cat: 'origin',
    name: 'Häkke Breach Armaments',
    note: 'Construct damage',
    info: 'Deals increased damage to constructs and vehicles: 15% to vehicles and automatons, 30% to turrets/sentries/emplacements, 45% to Stasis crystals.',
    detail: 'Only affects constructs; does not change combatant-rank damage.',
    icon: pic('Häkke Breach Armaments'),
    color: C.origin,
    kind: 'toggle',
    targets: CONSTRUCTS_ONLY,
    bonus: (state) => ({
      vehicle: 0.15,
      automaton: 0.15,
      turret: 0.30,
      sentry: 0.30,
      emplacement: 0.30,
      crystal: 0.45,
    }[constructId(state)] ?? 0.15),
  },
  {
    id: 'photoinhibition',
    code: 'pho',
    cat: 'origin',
    name: 'Photoinhibition',
    note: 'Shield damage',
    info: 'Deals 35% increased damage against combatant elemental shields and Barrier Champion shields.',
    detail: 'Enhanced: 40%. Breaking a matching shield disorients nearby enemies.',
    icon: pic('Photoinhibition'),
    color: C.origin,
    kind: 'toggle',
    targets: SHIELDS_ONLY,
    bonus: pick(0.35, 0.40),
  },
  {
    id: 'harmonic-resonance',
    code: 'hr',
    cat: 'origin',
    name: 'Harmonic Resonance',
    note: 'Dread and Lucent Hive only',
    info: 'With 2 Root of Nightmares weapons, deals 3.33% increased damage; with 3, 10%.',
    detail: 'Only applies to Dread Combatants (including Nezarec) and Lucent Hive Lightbearers. Does nothing to Guardians.',
    icon: pic('Harmonic Resonance'),
    color: C.origin,
    kind: 'stacks',
    stacks: { options: [2, 3], labels: ['2 weapons', '3 weapons'], initial: 3, label: 'weapons' },
    bonus: stackPick([0.0333, 0.10]),
  },
  {
    id: 'nail-meet-hammer',
    code: 'nmh',
    cat: 'origin',
    name: 'Nail, Meet Hammer',
    note: 'Shield damage',
    info: 'Passively deals 8% increased damage against combatant shields.',
    detail: 'Breaking a shield grants ammo progress.',
    icon: pic('Nail, Meet Hammer'),
    color: C.origin,
    kind: 'toggle',
    targets: SHIELDS_ONLY,
    bonus: pick(0.08),
  },
  {
    id: 'crossing-over',
    code: 'co',
    cat: 'origin',
    name: 'Crossing Over',
    note: 'Bottom-half magazine',
    info: 'While in the bottom half of the magazine, damage increases from 1.5% up to 3%.',
    detail: 'Enhanced: 2.1% up to 4%. Also grants range and handling in the top half.',
    icon: pic('Crossing Over'),
    color: C.origin,
    kind: 'stacks',
    stacks: { options: [1, 2], labels: ['Half empty', 'Empty'], initial: 2, label: 'magazine' },
    bonus: stackPick([0.015, 0.03], [0.021, 0.04]),
  },

  /* Global Debuffs */
  {
    id: 'weaken',
    code: 'wk',
    cat: 'debuffs',
    name: 'Weaken',
    note: '15% / 30% / 35% · strongest applies',
    info: 'A Weakened target takes 15%, 30% or 35% more damage from all sources.',
    detail: 'Select a tier or let an active source grant it: Demoralize and Withering Gaze grant 15%; Tractor Cannon, Felwinter\'s Helm, Fafnir and Moebius Tether grant 30%; Deadfall Tether grants 35%. Expanding Abyss raises the Weaken value for Void damage. Only the strongest Global Debuff applies.',
    icon: pic('Weaken'),
    color: C.debuff,
    kind: 'stacks',
    stacks: { options: [15, 30, 35], labels: ['15%', '30%', '35%'], initial: 15, label: 'weaken' },
    group: 'global',
    bonus: (state) => expandedWeaken(state) / 100,
  },
  {
    id: 'demoralize',
    code: 'dem',
    cat: 'debuffs',
    name: 'Demoralize',
    note: 'Void weapon perk',
    info: 'Precision kills create a Void burst that applies 15% Weaken to enemies within 7 metres for 6 seconds.',
    detail: 'This source grants Weaken; the Weaken card applies the damage increase. Only the strongest Global Debuff applies.',
    icon: pic('Demoralize'),
    color: C.debuff,
    kind: 'toggle',
    weakenGrant: 15,
  },
  {
    id: 'withering-gaze',
    code: 'wg',
    cat: 'debuffs',
    name: 'Withering Gaze',
    note: 'Void weapon perk',
    info: 'Aiming down sights for 1.5 seconds (1.4 seconds enhanced) without firing loads a shot that applies 15% Weaken for 6 seconds.',
    detail: 'This source grants Weaken; the Weaken card applies the damage increase. Only the strongest Global Debuff applies.',
    icon: pic('Withering Gaze'),
    color: C.debuff,
    kind: 'toggle',
    weakenGrant: 15,
  },
  {
    id: 'tractor-cannon',
    code: 'tc',
    cat: 'debuffs',
    name: 'Tractor Cannon',
    note: 'Heavy Shotgun',
    info: 'Damage hits apply a 30% Weaken for 10 seconds and Suppress the target.',
    detail: 'This source grants Weaken; the Weaken card applies the damage increase. Its duration can be refreshed by itself or extended by any Weaken effect.',
    icon: pic('Tractor Cannon'),
    color: C.debuff,
    kind: 'toggle',
    weakenGrant: 30,
  },
  {
    id: 'felwinters-helm',
    code: 'fh',
    cat: 'debuffs',
    name: "Felwinter's Helm",
    note: 'Kill burst',
    info: 'Powered melee and finisher kills create a burst that applies 30% Weaken. Powered melee hits apply a 15% Weaken instead.',
    detail: 'This source grants the 30% kill burst; the generic Weaken card can model the 15% hit. Only the strongest Global Debuff applies.',
    icon: pic("Felwinter's Helm"),
    color: C.debuff,
    kind: 'toggle',
    weakenGrant: 30,
  },
  {
    id: 'fafnir',
    code: 'faf',
    cat: 'debuffs',
    name: 'Fafnir',
    note: 'Linear Fusion',
    info: 'While Quantum Nova is active, hits apply a 30% Weaken for 5 seconds.',
    detail: 'Quantum Nova consumes reserve ammo; its duration scales with the ammo consumed. This source grants Weaken; the Weaken card applies the damage increase.',
    icon: pic('Fafnir'),
    color: C.debuff,
    kind: 'toggle',
    weakenGrant: 30,
  },
  {
    id: 'moebius-tether',
    code: 'moe',
    cat: 'debuffs',
    name: 'Moebius Tether',
    note: 'Void Hunter Super',
    info: 'Moebius Quiver anchors apply a 30% Weaken on connect.',
    detail: 'Overrides other Weakens and cannot be extended by them. Deadfall Tether is the stronger 35% version.',
    icon: pic('Moebius Tether'),
    color: C.debuff,
    kind: 'toggle',
    weakenGrant: 30,
  },
  {
    id: 'deadfall-tether',
    code: 'dt',
    cat: 'debuffs',
    name: 'Deadfall Tether',
    note: 'Void Hunter Super',
    info: 'Deadfall anchors apply a 35% Weaken on connect.',
    detail: 'Overrides all other Weaken sources and cannot be extended by them. Moebius Tether is the 30% version.',
    icon: pic('Deadfall Tether'),
    color: C.debuff,
    kind: 'toggle',
    weakenGrant: 35,
  },
  {
    id: 'divinity',
    code: 'div',
    cat: 'debuffs',
    name: 'Divinity',
    note: 'Vex Cage · not Weaken',
    info: 'Targets inside the Vex Cage take 15% more damage from all sources; Divinity\'s own damage gets 30%. This is a Vex Cage debuff, not a Weaken.',
    detail: 'Unaffected by Expanding Abyss and cannot be extended by Weaken sources. Overrides Particle Reconstruction. Shares the Global Debuff slot, so only the strongest applies.',
    icon: pic('Divinity'),
    color: C.debuff,
    kind: 'toggle',
    group: 'global',
    mode: { key: 'cage', options: ['all', 'divinity'], labels: ['All sources (15%)', 'Divinity itself (30%)'], initial: 0 },
    bonus: (state) => (Number(state[modeKeyFor('divinity')]) === 1 ? 0.30 : 0.15),
  },
  {
    id: 'particle-reconstruction',
    code: 'pr',
    cat: 'debuffs',
    name: 'Particle Reconstruction',
    note: 'Fusion/LFR stacking debuff',
    info: 'Fusion and Linear Fusion damage applies a stacking debuff: 5% / 10.3% / 15.8% / 21.6% / 27.6% at x1–x5.',
    detail: 'Overridden by any 30% or 35% Weaken and by Divinity. Only the strongest Global Debuff counts.',
    icon: pic('Particle Reconstruction'),
    color: C.debuff,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4, 5], labels: ['x1', 'x2', 'x3', 'x4', 'x5'], initial: 5, label: 'debuffs' },
    group: 'global',
    bonus: stackPick([0.05, 0.103, 0.158, 0.216, 0.276]),
  },

  /* Empowering Buffs */
  {
    id: 'radiant',
    code: 'rad',
    cat: 'empowering',
    name: 'Radiant',
    note: '20%, or 30% vs Champions',
    info: 'Radiant grants 20% increased weapon damage, increased to 30% against Champions.',
    detail: 'Empowering buffs share one slot: only the strongest applies. Well of Radiance\'s 25% overrides the 30% Radiant bonus against Champions.',
    icon: pic('Radiant'),
    color: C.empowering,
    kind: 'toggle',
    group: 'empowering',
    bonus: (_state, _count, target) => (target === 'champion' ? 0.30 : 0.20),
  },
  {
    id: 'well-of-radiance',
    code: 'wor',
    cat: 'empowering',
    name: 'Well of Radiance',
    note: '25% while inside',
    info: 'Standing inside a Well of Radiance grants 25% increased damage.',
    detail: 'Leaving the Well grants Radiant (20%) for 8 seconds. Empowering buffs do not stack. Well of Radiance overrides Radiant\'s 30% bonus against Champions.',
    icon: pic('Well of Radiance'),
    color: C.empowering,
    kind: 'toggle',
    group: 'empowering',
    bonus: pick(0.25),
  },
  {
    id: 'weapons-of-light',
    code: 'wol',
    cat: 'empowering',
    name: 'Weapons of Light',
    note: '25% inside Ward of Dawn',
    info: 'Standing inside a Ward of Dawn grants 25% increased weapon damage.',
    detail: 'Helm of Saint-14 extends it outside the bubble. Empowering buffs do not stack.',
    glyph: 'empowering',
    color: C.empowering,
    kind: 'toggle',
    group: 'empowering',
    bonus: pick(0.25),
  },
  {
    id: 'banner-shield',
    code: 'bsh',
    cat: 'empowering',
    name: 'Banner Shield',
    note: '25% behind the shield',
    info: 'Standing behind a Banner Shield grants 25% increased weapon damage.',
    detail: 'Empowering buffs do not stack.',
    glyph: 'empowering',
    color: C.empowering,
    kind: 'toggle',
    group: 'empowering',
    bonus: pick(0.25),
  },
  {
    id: 'empowering-rift',
    code: 'er',
    cat: 'empowering',
    name: 'Empowering Rift',
    note: '20% inside the rift',
    info: 'Standing inside an Empowering Rift grants 20% increased damage.',
    detail: 'Empowering buffs do not stack.',
    icon: pic('Empowering Rift'),
    color: C.empowering,
    kind: 'toggle',
    group: 'empowering',
    bonus: pick(0.20),
  },
  {
    id: 'lumina',
    code: 'lum',
    cat: 'empowering',
    name: 'Lumina',
    note: '35% Blessing of the Sky',
    info: 'Noble Rounds fired at allies grant 35% increased damage.',
    detail: 'Synergises with Boots of the Assembler. Empowering buffs do not stack.',
    icon: pic('Lumina'),
    color: C.empowering,
    kind: 'toggle',
    group: 'empowering',
    bonus: pick(0.35),
  },
  {
    id: 'gyrfalcons-hauberk',
    code: 'gyr',
    cat: 'empowering',
    name: "Gyrfalcon's Hauberk",
    note: '35% after a finisher',
    info: 'Finishing while invisible grants 35% increased damage for 6 seconds.',
    detail: 'PvE only. Empowering buffs do not stack.',
    icon: pic("Gyrfalcon's Hauberk"),
    color: C.empowering,
    kind: 'toggle',
    group: 'empowering',
    bonus: pick(0.35),
  },
  {
    id: 'sealed-ahamkara',
    code: 'sag',
    cat: 'empowering',
    name: 'Sealed Ahamkara Grasps',
    note: '35% Nightmare Fuel',
    info: 'Powered melee and finisher kills grant Nightmare Fuel, a 35% weapon damage buff.',
    detail: 'Empowering buffs do not stack.',
    icon: pic('Sealed Ahamkara Grasps'),
    color: C.empowering,
    kind: 'toggle',
    group: 'empowering',
    bonus: pick(0.35),
  },
  {
    id: 'boots-of-the-assembler',
    code: 'bota',
    cat: 'empowering',
    name: 'Boots of the Assembler',
    note: '35% Noble Seekers',
    info: 'Empowering Rift Noble Seekers grant 35% increased damage.',
    detail: 'Empowering buffs do not stack.',
    icon: pic('Boots of the Assembler'),
    color: C.empowering,
    kind: 'toggle',
    group: 'empowering',
    bonus: pick(0.35),
  },
  {
    id: 'no-backup-plans',
    code: 'nbp',
    cat: 'empowering',
    name: 'No Backup Plans',
    note: '35%, Shotguns only',
    info: 'While an elemental buff is active, Shotguns deal 35% increased damage.',
    detail: 'Applies to Shotguns only. Empowering buffs do not stack.',
    icon: pic('No Backup Plans'),
    color: C.empowering,
    kind: 'toggle',
    group: 'empowering',
    bonus: pick(0.35),
  },
  {
    id: 'hazardous-propulsion',
    code: 'hp',
    cat: 'empowering',
    name: 'Hazardous Propulsion',
    note: '35%, rockets and GLs',
    info: 'At 6 Exodus Rocket stacks, Micro-Missiles, Rocket Launchers and Grenade Launchers deal 35% increased damage.',
    detail: 'Applies to those weapons only. Empowering buffs do not stack.',
    icon: pic('Hazardous Propulsion'),
    color: C.empowering,
    kind: 'toggle',
    group: 'empowering',
    bonus: pick(0.35),
  },
  {
    id: 'wormgod-caress',
    code: 'wc',
    cat: 'empowering',
    name: 'Wormgod Caress',
    note: 'Weapon damage stacks',
    info: 'Burning Fists grants weapon damage: 20% / 25% / 30% / 35% at x2–x5. x1 grants no bonus.',
    detail: 'Stacks decay over time. Empowering buffs do not stack.',
    icon: pic('Wormgod Caress'),
    color: C.empowering,
    kind: 'stacks',
    stacks: { input: { min: 2, max: 5, step: 1, label: 'stacks', prefix: 'x' }, initial: 5 },
    group: 'empowering',
    bonus: (_state, count) => 0.10 + 0.05 * Math.max(2, Math.min(5, Math.round(count))),
  },
  {
    id: 'song-of-flame',
    code: 'sof',
    cat: 'empowering',
    name: 'Song of Flame',
    note: '20% during the Super',
    info: 'Song of Flame grants the user 20% increased weapon damage during the Super.',
    detail: 'Provides Radiant for the user only. Empowering buffs do not stack.',
    icon: pic('Song of Flame'),
    color: C.empowering,
    kind: 'toggle',
    group: 'empowering',
    bonus: pick(0.20),
  },

  /* Weapon Surges */
  {
    id: 'weapon-surge',
    code: 'wsg',
    cat: 'surges',
    name: 'Weapon Surge',
    note: '1–3 armor mods; exotics grant x4',
    info: 'Matching-element weapons gain 10% / 17% / 22% increased damage with 1 / 2 / 3 Armor Surge mods. Exotic and artifact sources can grant the x4 25% tier.',
    detail: 'Armor mods, exotic surges and artifact surges share one slot: only the highest same-element surge applies. Activity Surge is separate and stacks. Exotic and artifact providers are listed in their own categories. Select an armor-mod tier or let an active source grant the surge.',
    icon: pic('Weapon Surge'),
    color: C.surge,
    kind: 'stacks',
    stacks: { options: [1, 2, 3], labels: ['1 mod', '2 mods', '3 mods'], initial: 3, label: 'mods' },
    group: 'surge',
    bonus: (state) => surgeBonusFor(surgeTier(state)),
  },

  /* Artifact */
  {
    id: 'mask-of-bakris',
    code: 'mob',
    cat: 'exotics',
    classes: ['hunter'],
    name: 'Mask of Bakris',
    note: 'Arc/Stasis weapon stacks',
    info: 'Light Shift grants 10% / 21% / 33% increased Arc and Stasis weapon damage at x1–x3.',
    detail: 'Also affects Lord of Wolves. Requires an Arc or Stasis Super.',
    icon: pic('Mask of Bakris'),
    color: C.exotic,
    kind: 'stacks',
    stacks: { options: [1, 2, 3], labels: ['x1', 'x2', 'x3'], initial: 3, label: 'stacks' },
    bonus: stackPick([0.10, 0.21, 0.33]),
  },
  {
    id: 'actium-war-rig',
    code: 'awr',
    cat: 'exotics',
    classes: ['titan'],
    name: 'Actium War Rig',
    note: 'Auto Rifle / MG stacks',
    info: 'Auto Rifle or Machine Gun kills grant 1.5% increased damage per stack, up to 15% at 10 stacks.',
    detail: 'Applies to those weapon types only.',
    icon: pic('Actium War Rig'),
    color: C.exotic,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 10, step: 1, label: 'stacks', prefix: 'x' }, initial: 10 },
    bonus: (_state, count) => 0.015 * Math.max(0, Math.min(10, Math.round(count))),
  },
  {
    id: 'path-of-burning-steps',
    code: 'pbs',
    cat: 'exotics',
    classes: ['titan'],
    name: 'Path of Burning Steps',
    note: 'Solar weapon stacks',
    info: 'Roaring Flame stacks grant 6% / 9.2% / 12.4% increased Solar weapon damage at x1–x3.',
    detail: 'Requires Roaring Flames. Also increases Ignition damage.',
    icon: pic('Path of Burning Steps'),
    color: C.exotic,
    kind: 'stacks',
    stacks: { options: [1, 2, 3], labels: ['x1', 'x2', 'x3'], initial: 3, label: 'stacks' },
    bonus: stackPick([0.06, 0.092, 0.124]),
  },
  {
    id: 'the-navigator',
    code: 'nav',
    cat: 'exotics',
    name: 'The Navigator',
    note: 'Trace Rifle with Woven Mail',
    info: 'While you have Woven Mail, The Navigator deals 25% increased damage.',
    detail: 'Exotic Trace Rifle only.',
    icon: pic('The Navigator'),
    color: C.exotic,
    kind: 'toggle',
    bonus: pick(0.25),
  },
  {
    id: 'remote-shield',
    code: 'rs',
    cat: 'exotics',
    classes: ['titan'],
    name: 'Remote Shield',
    note: 'Edge of Action buff',
    info: 'Passing through a Protective Shield grants 5% increased weapon damage for 10 seconds.',
    detail: 'Refreshes by passing through the shield again.',
    icon: pic('Remote Shield'),
    color: C.exotic,
    kind: 'toggle',
    bonus: pick(0.05),
  },
  {
    id: 'sect-of-force',
    code: 'sof2',
    cat: 'exotics',
    name: 'Sect of Force',
    note: 'Aeon Arms mod · marked target',
    info: 'Scoring 4 precision hits in 3 seconds, or stunning a Champion, marks an Elite, Miniboss or Champion to take 20% more damage from your fireteam for 30 seconds.',
    detail: 'Duration cannot be refreshed. Does not affect Bosses or Minors. The mark is unique and stacks with all other buffs and debuffs.',
    icon: pic('Sect of Force'),
    color: C.exotic,
    kind: 'toggle',
    targets: ['major', 'champion'],
    bonus: pick(0.20),
  },
  {
    id: 'arc-compounding',
    code: 'arc',
    cat: 'artifact',
    name: 'Arc Compounding',
    note: 'Vs Arc-blinded targets',
    info: 'Arc sources deal 15% increased damage to targets afflicted by Arc Blind.',
    detail: 'Only Arc Blind triggers it; Disorient does not.',
    icon: pic('Arc Compounding'),
    color: C.amp,
    kind: 'toggle',
    bonus: pick(0.15),
  },
  {
    id: 'argent-blade',
    code: 'agb',
    cat: 'artifact',
    name: 'Argent Blade',
    note: 'Sword damage with Armor Charge',
    info: 'While Armor Charge is active, Sword damage grants 15% increased damage for 5 seconds.',
    detail: 'Swords only.',
    icon: pic('Argent Blade'),
    color: C.amp,
    kind: 'toggle',
    bonus: pick(0.15),
  },
  {
    id: 'argent-ordnance',
    code: 'ago',
    cat: 'artifact',
    name: 'Argent Ordnance',
    note: 'Rocket damage with Armor Charge',
    info: 'Firing a Rocket Launcher with Armor Charge grants 15% increased damage for 4.5 seconds.',
    detail: 'Rocket Launchers only; more stacks are not consumed while active.',
    icon: pic('Argent Ordnance'),
    color: C.amp,
    kind: 'toggle',
    bonus: pick(0.15),
  },
  {
    id: 'argent-quiver',
    code: 'agq',
    cat: 'artifact',
    name: 'Argent Quiver',
    note: 'Bow damage with Armor Charge',
    info: 'Reloading a bow with Armor Charge grants 35% increased damage on Primaries or 25% on Heavies.',
    detail: 'Bows only.',
    icon: pic('Argent Quiver'),
    color: C.amp,
    kind: 'toggle',
    mode: { key: 'weapon', options: ['primary', 'heavy'], labels: ['Primary (+35%)', 'Heavy (+25%)'], initial: 0 },
    bonus: (state) => (Number(state[modeKeyFor('argent-quiver')]) === 1 ? 0.25 : 0.35),
  },
  {
    id: 'combination-argent-blade',
    code: 'cab',
    cat: 'artifact',
    name: 'Combination Argent Blade',
    note: 'Sword attack rhythm',
    info: 'Attacking, waiting, then attacking again grants Argent Blade: 15% increased Sword damage for 5 seconds.',
    detail: 'Cannot be refreshed.',
    icon: pic('Combination Argent Blade'),
    color: C.amp,
    kind: 'toggle',
    bonus: pick(0.15),
  },
  {
    id: 'elemental-overdrive',
    code: 'eo',
    cat: 'artifact',
    name: 'Elemental Overdrive',
    note: 'Matching-element pickup buff',
    info: 'Picking up an Elemental pickup or Tangle grants 22% increased damage to weapons of the same element for 7 seconds.',
    detail: 'This is not a Weapon Surge. It is its own multiplicative buff and stacks with Weapon Surge despite the in-game UI label.',
    icon: pic('Elemental Overdrive'),
    color: C.amp,
    kind: 'toggle',
    bonus: pick(0.22),
  },
  {
    id: 'harsh-refraction',
    code: 'href',
    cat: 'artifact',
    name: 'Harsh Refraction',
    note: 'Trace Rifle vs element debuffs',
    info: 'Trace Rifles deal 50% increased damage to enemies with a matching elemental debuff. Exotics receive 35%; Microcosm receives 20% against any elemental debuff.',
    detail: '4-second window. Element debuffs: Blind/Jolt, Scorch, Suppress/Volatile/Weaken, Slow/Freeze, Sever/Suspend/Unravel.',
    icon: pic('Harsh Refraction'),
    color: C.amp,
    kind: 'toggle',
    mode: { key: 'weapon', options: ['legendary', 'exotic', 'microcosm'], labels: ['Legendary (+50%)', 'Exotic (+35%)', 'Microcosm (+20%)'], initial: 0 },
    bonus: (state) => {
      const mode = Math.max(0, Math.min(2, Math.round(Number(state[modeKeyFor('harsh-refraction')]) || 0)));
      return [0.50, 0.35, 0.20][mode];
    },
  },
  {
    id: 'that-fresh-bullets-smell',
    code: 'tfb',
    cat: 'artifact',
    name: 'That Fresh Bullets Smell',
    note: 'Ammo pickup · grants Kinetic surge',
    info: 'Picking up an ammo brick grants Kinetic Weapon Surge for 10 seconds: x2 from a Special brick, x3 from a Heavy brick.',
    detail: 'Does not overwrite a stronger Weapon Surge.',
    icon: pic('That Fresh Bullets Smell'),
    color: C.amp,
    kind: 'toggle',
    mode: { key: 'ammo', options: ['special', 'heavy'], labels: ['Special brick (x2)', 'Heavy brick (x3)'], initial: 0 },
    surgeGrant: (state) => (Number(state[modeKeyFor('that-fresh-bullets-smell')]) === 1 ? 3 : 2),
  },
  {
    id: 'void-weapon-channeling',
    code: 'vwc',
    cat: 'artifact',
    name: 'Void Weapon Channeling',
    note: 'Void ability charges · grants surge',
    info: 'A Void weapon kill while at least one Void ability is charged grants Weapon Surge equal to the number of charged Void abilities, up to x4, for 11 seconds.',
    detail: 'Works on Prismatic. Select the number of charged Void abilities.',
    icon: pic('Void Weapon Channeling'),
    color: C.amp,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 4, step: 1, label: 'abilities' }, initial: 4 },
    surgeGrant: (state) => stacksIn(state, 'void-weapon-channeling') || 4,
  },
  {
    id: 'expanding-abyss',
    code: 'ea',
    cat: 'artifact',
    name: 'Expanding Abyss',
    note: 'Void damage vs Weakened targets',
    info: 'Void damage treats a Weakened target as if the Weaken were stronger: 15% becomes 25%, 30% becomes 35%, and 35% becomes 40%.',
    detail: 'Artifact perk (Hunter\'s Journal). Void damage only. Does not affect Divinity, which is its own Vex Cage debuff. If another Global Debuff is already stronger, there is no extra gain.',
    icon: pic('Expanding Abyss'),
    color: C.amp,
    kind: 'toggle',
    modifierOnly: true,
    bonus: (state) => expandingAbyssGain(state),
  },
  {
    id: 'snipers-mediation',
    code: 'sm',
    cat: 'artifact',
    name: "Sniper's Meditation",
    note: 'Sniper hit stacks',
    info: 'Sniper Rifle direct hits grant 2.8% / 5.7% / 9% / 12% / 15% increased damage at x1–x5.',
    detail: 'Sniper Rifles only. Refreshes on hits.',
    icon: pic("Sniper's Meditation"),
    color: C.amp,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 5, step: 1, label: 'hits' }, initial: 5 },
    bonus: stackPick([0.028, 0.057, 0.09, 0.12, 0.15]),
  },
  {
    id: 'solo-operative',
    code: 'so',
    cat: 'artifact',
    name: 'Solo Operative',
    note: 'Solo precision-kill stacks',
    info: 'While solo, precision kills grant 1.2% increased damage per stack, up to 30% at 25 stacks.',
    detail: 'Stacks up to infinity in game; this card caps at the listed 25× example.',
    icon: pic('Solo Operative'),
    color: C.amp,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 25, step: 1, label: 'stacks', prefix: 'x' }, initial: 25 },
    bonus: (_state, count) => 0.012 * Math.max(0, Math.min(25, Math.round(count))),
  },
  {
    id: 'targeting-autoloader',
    code: 'tal',
    cat: 'artifact',
    name: 'Targeting Autoloader',
    note: 'Auto Rifle kill stacks',
    info: 'Defeating combatants with an Auto Rifle grants 10% / 13% / 16% / 18% / 20% increased damage at x1–x5.',
    detail: 'Auto Rifles only. 15-second window.',
    icon: pic('Targeting Autoloader'),
    color: C.amp,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4, 5], labels: ['x1', 'x2', 'x3', 'x4', 'x5'], initial: 5, label: 'stacks' },
    bonus: stackPick([0.10, 0.13, 0.16, 0.18, 0.20]),
  },
  {
    id: 'torch',
    code: 'tor',
    cat: 'artifact',
    name: 'Torch',
    note: 'Radiant vs Stasis/Strand debuffs',
    info: 'While Radiant, non-boss combatants affected by Stasis or Strand debuffs take 5% increased damage. Stasis Crystals and Tangles take 20%.',
    detail: 'Non-boss only. Debuffs: Slow, Freeze, Sever, Suspend, Unravel. Requires Radiant.',
    icon: pic('Torch'),
    color: C.amp,
    kind: 'toggle',
    mode: { key: 'target', options: ['debuffed', 'crystal'], labels: ['Debuffed combatant', 'Stasis Crystal / Tangle'], initial: 0 },
    targets: NO_BOSS,
    bonus: (state, _count, target) => {
      if (!isActive(SOURCE_BY_ID.radiant, state)) return 0;
      if (Number(state[modeKeyFor('torch')]) !== 1) return 0.05;
      return target === 'construct' ? 0.20 : 0;
    },
  },
  {
    id: 'skyburners-oath',
    code: 'sko',
    cat: 'exotics',
    name: "Skyburner's Oath",
    note: '11% vs Cabal',
    info: 'Deals 11% increased damage against Cabal combatants.',
    detail: 'Exotic Scout Rifle intrinsic. Faction-specific, applies to any rank of that faction.',
    icon: pic("Skyburner's Oath"),
    color: C.exotic,
    kind: 'toggle',
    bonus: pick(0.11),
  },
  {
    id: 'vexcalibur',
    code: 'vex',
    cat: 'exotics',
    name: 'Vexcalibur',
    note: '25% vs Vex',
    info: 'Deals 25% increased damage against Vex combatants.',
    detail: 'Exotic Glaive intrinsic. Faction-specific, applies to any rank of that faction.',
    icon: pic('Vexcalibur'),
    color: C.exotic,
    kind: 'toggle',
    bonus: pick(0.25),
  },
  {
    id: 'slayers-fang',
    code: 'sf',
    cat: 'exotics',
    name: "Slayer's Fang",
    note: 'Nightsworn Sight vs Fallen and Scorn',
    info: 'While Nightsworn Sight is active, deals 10% increased damage against Fallen and Scorn combatants. Nightsworn Sight also grants +15% precision damage.',
    detail: 'Nightsworn Sight lasts 7 seconds after a kill or Void Breach pickup. The 15% precision damage is not modelled separately here.',
    icon: pic("Slayer's Fang"),
    color: C.exotic,
    kind: 'toggle',
    bonus: pick(0.10),
  },

  /* Exotics */
  {
    id: 'lucky-pants',
    code: 'lp',
    cat: 'exotics',
    classes: ['hunter'],
    name: 'Lucky Pants',
    note: 'Hand Cannon direct-impact stacks',
    info: 'Illegally Modded Holster grants 45% increased Hand Cannon direct-impact damage per stack, up to 450% at 10 stacks.',
    detail: 'Bosses take 33% reduced damage from Lucky Pants shots, so the boss total applies a ×0.67 final multiplier. Non-direct damage is unaffected.',
    icon: pic('Lucky Pants'),
    color: C.exotic,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 10, step: 1, label: 'stacks', prefix: 'x' }, initial: 10 },
    bossScale: 0.67,
    bonus: (_state, count) => 0.45 * Math.max(0, Math.min(10, Math.round(count))),
  },
  {
    id: 'peacekeepers',
    code: 'pk',
    cat: 'exotics',
    classes: ['titan'],
    name: 'Peacekeepers',
    note: 'SMG impact stacks',
    info: 'SMG hits grant 5% increased SMG impact damage per stack, up to 100% at 20 stacks.',
    detail: 'Bosses take 33% reduced damage from Peacekeepers-buffed shots, so the boss total applies a ×0.67 final multiplier.',
    icon: pic('Peacekeepers'),
    color: C.exotic,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 20, step: 1, label: 'stacks', prefix: 'x' }, initial: 20 },
    bossScale: 0.67,
    bonus: (_state, count) => 0.05 * Math.max(0, Math.min(20, Math.round(count))),
  },
  {
    id: 'mechaneers-tricksleeves',
    code: 'mt',
    cat: 'exotics',
    classes: ['hunter'],
    name: "Mechaneer's Tricksleeves",
    note: 'Sidearm damage while critical',
    info: 'Readying a Sidearm at critical health grants 100% increased Sidearm damage.',
    detail: 'Lasts until shields recharge, then 5 seconds. Sidearms only.',
    icon: pic("Mechaneer's Tricksleeves"),
    color: C.exotic,
    kind: 'toggle',
    bonus: pick(1.00),
  },
  {
    id: 'foetracer',
    code: 'foe',
    cat: 'exotics',
    classes: ['hunter'],
    name: 'Foetracer',
    note: 'Hunter exotic · grants x4 surge',
    info: 'Dealing ability damage to an Elite, Miniboss, Champion or Boss grants x4 Weapon Surge matching the ability element for 16 seconds.',
    detail: 'The buff is not refreshable. Killing the highlighted target with a matching-element weapon spawns an Elemental pickup. Spirit of the Foetracer grants the same x4 surge.',
    icon: pic('Foetracer'),
    color: C.exotic,
    kind: 'toggle',
    surgeGrant: 4,
  },
  {
    id: 'spirit-of-the-foetracer',
    code: 'sfo',
    cat: 'exotics',
    classes: ['hunter'],
    name: 'Spirit of the Foetracer',
    note: 'Prismatic class item · grants x4 surge',
    info: 'Grants x4 Weapon Surge matching the ability element for 16 seconds after damaging a powerful target with an ability.',
    detail: 'Spirit of the Foetracer on the Relativism class item. Same effect as Foetracer.',
    icon: pic('Spirit of the Foetracer'),
    color: C.exotic,
    kind: 'toggle',
    surgeGrant: 4,
  },
  {
    id: 'frost-ee5',
    code: 'fee',
    cat: 'exotics',
    classes: ['hunter'],
    name: 'Fr0st-EE5',
    note: 'Frost Armor · grants x3 Stasis surge',
    info: 'While Frost Armor is active, grants x3 Stasis Weapon Surge.',
    detail: 'Sprinting maintains Frost Armor. The surge lasts as long as Frost Armor is active.',
    icon: pic('Fr0st-EE5'),
    color: C.exotic,
    kind: 'toggle',
    surgeGrant: 3,
  },
  {
    id: 'doom-fang-pauldron',
    code: 'dfp',
    cat: 'exotics',
    classes: ['titan'],
    name: 'Doom Fang Pauldron',
    note: 'Void kills · grants up to x4 Void surge',
    info: 'Void kills grant x1 Void Weapon Surge per 2 kills, up to x4. A Void powered-melee kill grants x4 instantly.',
    detail: 'Select the surge tier you have reached.',
    icon: pic('Doom Fang Pauldron'),
    color: C.exotic,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4], labels: ['x1', 'x2', 'x3', 'x4'], initial: 4, label: 'surge' },
    surgeGrant: (state) => stacksIn(state, 'doom-fang-pauldron') || 4,
  },
  {
    id: 'eternal-warrior',
    code: 'ew',
    cat: 'exotics',
    classes: ['titan'],
    name: 'Eternal Warrior',
    note: 'Arc kills · grants up to x4 Arc surge',
    info: 'Arc kills grant x1 Arc Weapon Surge per 2 kills, up to x4. Fists of Havoc ending grants x4 for 30 seconds.',
    detail: 'Select the surge tier you have reached.',
    icon: pic('Eternal Warrior'),
    color: C.exotic,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4], labels: ['x1', 'x2', 'x3', 'x4'], initial: 4, label: 'surge' },
    surgeGrant: (state) => stacksIn(state, 'eternal-warrior') || 4,
  },
  {
    id: 'spirit-of-the-eternal-warrior',
    code: 'sew',
    cat: 'exotics',
    classes: ['titan'],
    name: 'Spirit of the Eternal Warrior',
    note: 'Prismatic class item · grants x4 surge',
    info: 'Grants x4 Weapon Surge matching the Super element for 30 seconds when your Super ends.',
    detail: 'Spirit of the Eternal Warrior on the Stoicism class item.',
    icon: pic('Spirit of the Eternal Warrior'),
    color: C.exotic,
    kind: 'toggle',
    surgeGrant: 4,
  },
  {
    id: 'mantle-of-battle-harmony',
    code: 'mbh',
    cat: 'exotics',
    classes: ['warlock'],
    name: 'Mantle of Battle Harmony',
    note: 'Super charged · grants x4 surge',
    info: 'Matching-element weapon kills while your Super is charged grant x4 matching Weapon Surge for 11 seconds. Casting your Super grants x4 surge for all five elements for 10 seconds.',
    detail: 'Also grants Harmonic Munitions for 15 seconds after casting your Super.',
    icon: pic('Mantle of Battle Harmony'),
    color: C.exotic,
    kind: 'toggle',
    surgeGrant: 4,
  },
  {
    id: 'sanguine-alchemy',
    code: 'sa',
    cat: 'exotics',
    classes: ['warlock'],
    name: 'Sanguine Alchemy',
    note: 'Rift or Well · grants x4 surge',
    info: 'While inside any Rift or Well of Radiance, grants x4 Weapon Surge matching your Super element.',
    detail: 'Swapping to Sanguine Alchemy in combat disables its effects for 10 seconds.',
    icon: pic('Sanguine Alchemy'),
    color: C.exotic,
    kind: 'toggle',
    surgeGrant: 4,
  },
  {
    id: 'ballidorse-wrathweavers',
    code: 'bw',
    cat: 'exotics',
    classes: ['warlock'],
    name: 'Ballidorse Wrathweavers',
    note: 'Stasis · grants x2 or x4 surge',
    info: 'Frostpulse grants x2 Stasis Weapon Surge. The Winter\'s Wrath heavy attack grants allies x4 for 15 seconds, and the Super ending grants you x4 for 11 seconds.',
    detail: 'Select the trigger you want to model.',
    icon: pic('Ballidorse Wrathweavers'),
    color: C.exotic,
    kind: 'toggle',
    mode: { key: 'trigger', options: ['pulse', 'super'], labels: ['Frostpulse (x2)', "Winter's Wrath (x4)"], initial: 1 },
    surgeGrant: (state) => (Number(state[modeKeyFor('ballidorse-wrathweavers')]) === 0 ? 2 : 4),
  },

  /* World & Activity */
  {
    id: 'activity-surge',
    code: 'asg',
    cat: 'activity',
    name: 'Activity Surge',
    note: '25% elemental activity boost',
    info: 'Activity Surge or the Elemental Surge boon grants 25% increased matching-element damage.',
    detail: 'Stacks with Armor Surges. Does not stack with Overcharge; the activity group keeps the highest.',
    icon: pic('Weapon Surge'),
    color: C.activity,
    kind: 'toggle',
    group: 'activity',
    bonus: pick(0.25),
  },
  {
    id: 'overcharge',
    code: 'ovc',
    cat: 'activity',
    name: 'Overcharge',
    note: '25% overcharged weapon boost',
    info: 'Global or specific Overcharged Weapons grant 25% increased damage.',
    detail: 'Does not stack with Activity Surge; one instance only. Stacks with Armor Surges.',
    icon: pic('Overcharge'),
    color: C.activity,
    kind: 'toggle',
    group: 'activity',
    bonus: pick(0.25),
  },
  {
    id: 'full-throttle',
    code: 'ft',
    cat: 'activity',
    name: 'Full Throttle',
    note: 'Boon · 1% per stack, up to 100%',
    info: 'Kills grant Full Throttle stacks. Each stack grants 1% increased damage, up to 100% at 100 stacks.',
    detail: 'On death, stacks drop to 0 / 10 / 40 at the 0–9 / 10–39 / 40–100 thresholds. The melee portion is additive with other melee damage bonuses.',
    glyph: 'activity',
    color: C.activity,
    kind: 'stacks',
    stacks: { input: { min: 0, max: 100, step: 1, label: 'stacks', prefix: 'x' }, initial: 100 },
    bonus: (_state, count) => 0.01 * Math.max(0, Math.min(100, Math.round(count))),
  },
  {
    id: 'heavyweight',
    code: 'hw',
    cat: 'activity',
    name: 'Heavyweight',
    note: 'Boon · Power weapons only',
    info: 'Heavyweight grants 100% increased Power weapon damage.',
    detail: 'Also grants 1.5x Power Ammo progress. Power weapons only.',
    glyph: 'activity',
    color: C.activity,
    kind: 'toggle',
    bonus: pick(1.00),
  },
  {
    id: 'shot-caller',
    code: 'sc',
    cat: 'activity',
    name: 'Shot Caller',
    note: 'Boon · Special and Power weapons',
    info: 'After 3 Primary Ammo precision hits within 2 seconds, grants Shot Caller for 15 seconds: 20% increased Special and Power weapon damage.',
    detail: 'Also grants 20% damage resistance. Special and Power weapons only.',
    glyph: 'activity',
    color: C.activity,
    kind: 'toggle',
    bonus: pick(0.20),
  },
  {
    id: 'air-superiority',
    code: 'asu',
    cat: 'activity',
    name: 'Air Superiority',
    note: 'Boon · while airborne',
    info: 'While airborne, grants 30% increased weapon and ability damage.',
    detail: 'The negative Air Superiority modifier instead increases airborne combatant damage; this is the positive boon.',
    glyph: 'activity',
    color: C.activity,
    kind: 'toggle',
    bonus: pick(0.30),
  },
  {
    id: 'slayer',
    code: 'sly',
    cat: 'activity',
    name: 'Slayer',
    note: 'Boon · most kills in fireteam',
    info: 'The Guardian with the most kills in the fireteam gains 15% increased weapon and ability damage.',
    detail: 'Only one Guardian can hold Slayer.',
    glyph: 'activity',
    color: C.activity,
    kind: 'toggle',
    bonus: pick(0.15),
  },
  {
    id: 'carousel-of-pain',
    code: 'cop',
    cat: 'activity',
    name: 'Carousel of Pain',
    note: 'Boon · rotating element',
    info: 'Grants 30% increased damage matching the currently selected element. The element rotates Arc → Solar → Void every 30 seconds.',
    detail: 'Only the rotating element receives the bonus.',
    glyph: 'activity',
    color: C.activity,
    kind: 'toggle',
    bonus: pick(0.30),
  },
  {
    id: 'focused-fire',
    code: 'fof',
    cat: 'activity',
    name: 'Focused Fire',
    note: 'Direct damage up, splash down',
    info: 'Focused Fire increases direct/impact damage by 20–40% but decreases indirect/explosive damage by 30–50%.',
    detail: 'Set the direct-damage bonus for your weapon. The splash/AoE reduction is not modelled by this weapon-damage calculator.',
    glyph: 'activity',
    color: C.activity,
    kind: 'stacks',
    stacks: { input: { min: 20, max: 40, step: 1, label: 'direct bonus' }, initial: 30 },
    bonus: (_state, count) => Math.max(20, Math.min(40, Math.round(count))) / 100,
  },
];

export const SOURCE_BY_ID = Object.fromEntries(SOURCES.map((source) => [source.id, source]));

/* State helpers */

const MODE_GROUP = new Set(['global', 'empowering', 'surge', 'activity']);

const modeKeyFor = (id) => `__mode:${id}`;

export const modeKey = (source) => modeKeyFor(source.id);

export const stacksIn = (state, id) => {
  const value = state?.[id];
  return typeof value === 'number' && Number.isFinite(value) ? value : value ? 1 : 0;
};

export const stateKey = (source) => source.id;

export const modeIndex = (state, source) => {
  if (!source.mode) return 0;
  const value = Number(state?.[modeKey(source)]);
  return Number.isFinite(value) ? value : source.mode.initial;
};

export const modeLabel = (state, source) => {
  if (!source.mode) return '';
  if (source.id === 'shield-damage-type') {
    return SHIELD_TYPES[Number(state.__shield) || 0]?.name ?? SHIELD_TYPES[0].name;
  }
  const index = modeIndex(state, source);
  return source.mode.labels?.[index] ?? source.mode.options[index] ?? '';
};

const weakeningSource = SOURCE_BY_ID['expanding-abyss'];
const divinitySource = SOURCE_BY_ID.divinity;
const particleSource = SOURCE_BY_ID['particle-reconstruction'];

/** Highest raw Weaken tier available: the manual card or any active Weaken source. */
export const weakenTier = (state) => {
  if (!state) return 0;
  let tier = stacksIn(state, 'weaken');
  for (const source of SOURCES) {
    if (!source.weakenGrant || !isActive(source, state)) continue;
    tier = Math.max(tier, source.weakenGrant);
  }
  return tier;
};

/** The active source granting the strongest Weaken, if any. */
export const highestWeakenProvider = (state) => {
  let best = null;
  for (const source of SOURCES) {
    if (!source.weakenGrant || !isActive(source, state)) continue;
    if (!best || source.weakenGrant > best.tier) best = { source, tier: source.weakenGrant };
  }
  return best;
};

/** Weaken tier after Expanding Abyss raises it for Void damage. */
export const expandedWeaken = (state) => {
  const tier = weakenTier(state);
  if (!tier) return 0;
  if (!weakeningSource || !isActive(weakeningSource, state)) return tier;
  return tier === 15 ? 25 : tier === 30 ? 35 : tier === 35 ? 40 : tier;
};

const particleBlocked = (state) => Boolean(
  (divinitySource && isActive(divinitySource, state)) || weakenTier(state) >= 30,
);

/** The strongest Global Debuff percentage, allowing a hypothetical Weaken tier. */
const globalDebuffTier = (state, weakenOverride) => {
  let tier = weakenOverride;
  if (divinitySource && isActive(divinitySource, state)) {
    tier = Math.max(tier, valueAt(divinitySource, state, 0, 'boss') * 100);
  }
  if (particleSource && isActive(particleSource, state) && !particleBlocked(state)) {
    tier = Math.max(tier, valueAt(particleSource, state, stacksIn(state, 'particle-reconstruction'), 'boss') * 100);
  }
  return tier;
};

/** Extra multiplier Expanding Abyss adds on top of the Global Debuff slot. */
export const expandingAbyssGain = (state) => {
  if (!state || !weakeningSource || !isActive(weakeningSource, state)) return 0;
  const raw = weakenTier(state);
  const expanded = expandedWeaken(state);
  if (!raw || expanded <= raw) return 0;
  const before = globalDebuffTier(state, raw);
  const after = globalDebuffTier(state, expanded);
  if (after <= before) return 0;
  return (1 + after / 100) / (1 + before / 100) - 1;
};

/** A source's surge grant, which may depend on its mode or stacks. */
export const surgeGrantFor = (source, state) => (
  typeof source.surgeGrant === 'function' ? source.surgeGrant(state) : source.surgeGrant
);

/** Highest raw Weapon Surge tier: the manual card or an active surge-granting source. */
export const surgeTier = (state) => {
  if (!state) return 0;
  let tier = stacksIn(state, 'weapon-surge');
  for (const source of SOURCES) {
    if (!source.surgeGrant || !isActive(source, state)) continue;
    tier = Math.max(tier, surgeGrantFor(source, state));
  }
  return tier;
};

export const highestSurgeProvider = (state) => {
  let best = null;
  for (const source of SOURCES) {
    if (!source.surgeGrant || !isActive(source, state)) continue;
    const tier = surgeGrantFor(source, state);
    if (!best || tier > best.tier) best = { source, tier };
  }
  return best;
};

export const surgeBonusFor = (tier) => {
  if (!tier) return 0;
  const n = Math.max(1, Math.min(4, Math.round(tier)));
  return [0.10, 0.17, 0.22, 0.25][n - 1] ?? 0;
};

export const isActive = (source, state) => {
  if (!state) return false;
  if (source.id === 'weaken') return weakenTier(state) > 0;
  if (source.id === 'weapon-surge') return surgeTier(state) > 0;
  if (source.kind === 'stat') return true;
  const value = state[stateKey(source)];
  if (source.kind === 'stacks') return stacksIn(state, stateKey(source)) > 0;
  return Boolean(value);
};

/** Sources suppressed by another active source (Divinity and strong Weakens override Particle Reconstruction). */
export const isBlocked = (source, state) => {
  if (source.id === 'particle-reconstruction') return particleBlocked(state);
  return Boolean(source.blockedBy?.some((id) => isActive(SOURCE_BY_ID[id], state)));
};

/** The active source that suppresses this one, if any. */
export const blockerOf = (source, state) => {
  if (!isBlocked(source, state)) return null;
  if (source.id === 'particle-reconstruction') {
    const tier = weakenTier(state);
    if (tier >= 30) {
      const provider = highestWeakenProvider(state);
      return provider && provider.tier === tier ? provider.source : SOURCE_BY_ID.weaken;
    }
    return divinitySource && isActive(divinitySource, state) ? divinitySource : null;
  }
  const id = source.blockedBy?.find((key) => isActive(SOURCE_BY_ID[key], state));
  return id ? SOURCE_BY_ID[id] : null;
};

export const appliesTo = (source, target) => (source.targets ?? ALL).includes(target.id);

export const matchesClass = (source, classId) => !source.classes || source.classes.includes(classId);

/** Target-specific exceptions that are not simple blocking (Well overrides Radiant vs Champions). */
const blockedForTarget = (source, state, target) => (
  source.id === 'radiant'
  && target === 'champion'
  && isActive(SOURCE_BY_ID['well-of-radiance'], state)
);

const countFor = (source, state) => {
  if (source.kind === 'stat') return Number(state[stateKey(source)]) || 0;
  if (source.kind === 'stacks') return stacksIn(state, stateKey(source));
  return 0;
};

/** The bonus fraction a source contributes for a target, or 0. */
export const valueAt = (source, state, count, target = 'boss') => {
  if (!source.bonus) return 0;
  const targetObj = TARGET_BY_ID[target] ?? TARGET_BY_ID.boss;
  if (!appliesTo(source, targetObj)) return 0;
  const n = count ?? countFor(source, state);
  return tidy(source.bonus(state, n, target, Boolean(state.__enhanced)));
};

/** Base and enhanced display values for the details dialog. */
export const valuesFor = (source, state, countOverride) => {
  const count = countOverride ?? countFor(source, state);
  const result = {};
  for (const target of TARGETS) {
    const baseState = { ...state, __enhanced: false };
    const enhancedState = { ...state, __enhanced: true };
    result[target.id] = {
      base: valueAt(source, baseState, count, target.id),
      enhanced: valueAt(source, enhancedState, count, target.id),
    };
  }
  return result;
};

const clampStep = (n, min, max, step) => {
  const clamped = Math.min(max, Math.max(min, n));
  return Math.min(max, min + Math.round((clamped - min) / step) * step);
};

const nearest = (options, n) => options.reduce(
  (best, option) => (Math.abs(option - n) < Math.abs(best - n) ? option : best),
  options[0],
);

export const defaults = () => {
  const state = { __enhanced: true, __shield: 0, __construct: 0 };
  for (const source of SOURCES) {
    const key = stateKey(source);
    if (source.kind === 'stat') state[key] = source.stat.initial;
    else if (source.kind === 'stacks') state[key] = 0;
    else state[key] = false;
    if (source.mode) state[modeKey(source)] = source.mode.initial;
  }
  return state;
};

export const sanitizeState = (raw) => {
  const state = defaults();
  if (!raw || typeof raw !== 'object') return state;

  state.__enhanced = raw.__enhanced !== false;
  state.__shield = Math.max(0, Math.min(SHIELD_TYPES.length - 1, Math.round(Number(raw.__shield) || 0)));
  state.__construct = Math.max(0, Math.min(CONSTRUCTS.length - 1, Math.round(Number(raw.__construct) || 0)));

  for (const source of SOURCES) {
    const key = stateKey(source);
    const value = raw[key];
    if (source.mode) {
      const mode = Number(raw[modeKey(source)]);
      if (Number.isFinite(mode)) {
        state[modeKey(source)] = Math.max(0, Math.min(source.mode.options.length - 1, Math.round(mode)));
      }
    }
    if (source.kind === 'stat') {
      const n = Number(value);
      if (!Number.isFinite(n)) continue;
      const { min, max } = source.stat.input;
      state[key] = Math.min(max, Math.max(min, Math.round(n)));
    } else if (source.kind === 'stacks') {
      if (value === null || value === undefined || value === false || value === '') continue;
      const n = Number(value);
      if (!Number.isFinite(n) || n <= 0) continue;
      if (source.stacks.input) {
        const { min, max, step } = source.stacks.input;
        state[key] = clampStep(n, min, max, step);
      } else {
        state[key] = nearest(source.stacks.options, n);
      }
    } else if (value === true || value === 1 || value === '1' || value === 'true') {
      state[key] = true;
    }
  }

  // The shield selector is the single source of truth for the shield element.
  state['shield-damage-type'] = state.__shield > 0;
  return state;
};

/* Calculation */

const bestInGroup = (state, group, target) => {
  let best = null;
  for (const source of SOURCES) {
    if (source.group !== group || !isActive(source, state) || isBlocked(source, state)) continue;
    if (blockedForTarget(source, state, target)) continue;
    const bonus = valueAt(source, state, countFor(source, state), target);
    if (bonus <= 0) continue;
    if (!best || bonus > best.bonus) best = { source, bonus };
  }
  return best;
};

export const groupLeader = (state, source, target = 'boss') => {
  if (!source.group) return null;
  const best = bestInGroup(state, source.group, target);
  return best && best.source !== source ? best : null;
};

export const compute = (state) => {
  const perTarget = {};
  for (const target of TARGETS) {
    let product = 1;
    let melee = 0;
    const maxes = new Map();

    for (const source of SOURCES) {
      if (!isActive(source, state) || isBlocked(source, state)) continue;
      if (blockedForTarget(source, state, target.id)) continue;
      if (source.modifierOnly) continue;
      const bonus = valueAt(source, state, countFor(source, state), target.id);
      if (bonus <= 0) continue;

      if (source.group === 'melee') {
        melee += bonus;
        continue;
      }
      if (MODE_GROUP.has(source.group)) {
        const current = maxes.get(source.group);
        if (!current || bonus > current) maxes.set(source.group, bonus);
        continue;
      }
      let factor = 1 + bonus;
      if (target.id === 'boss' && source.bossScale) factor *= source.bossScale;
      product *= factor;
    }

    if (melee > 0) product *= 1 + melee;
    for (const bonus of maxes.values()) product *= 1 + bonus;

    perTarget[target.id] = {
      increase: tidy(product - 1),
      multiplier: product,
    };
  }

  const activeCount = SOURCES.filter((source) => (
    source.kind === 'stat'
      ? Number(state[stateKey(source)]) > 0
      : isActive(source, state)
  )).length;

  return {
    perTarget,
    activeCount,
    enhanced: Boolean(state.__enhanced),
    shieldType: shieldType(state),
    construct: CONSTRUCTS[Number(state.__construct) || 0] ?? CONSTRUCTS[0],
  };
};

/* Share tokens
 *
 * base64url(<code>,<value>,<mode> rows joined by newlines)
 *
 * Source codes are permanent. Special rows __e (enhanced), __s (shield type)
 * and __c (construct type) carry the global result options. Unknown codes are
 * ignored, so adding or removing sources cannot corrupt old links.
 */

const CODE_TO_SOURCE = new Map();
for (const source of SOURCES) {
  if (!source.code) console.warn(`Add a code to ${source.id} for shorter share links.`);
  const code = source.code ?? source.id;
  if (CODE_TO_SOURCE.has(code)) console.warn(`Duplicate share code: ${code}`);
  CODE_TO_SOURCE.set(code, source);
}

const hasCustomState = (state) => {
  if (state.__enhanced === false || state.__shield !== 0 || state.__construct !== 0) return true;
  const base = defaults();
  return SOURCES.some((source) => {
    const key = stateKey(source);
    if (state[key] !== base[key]) return true;
    return source.mode && state[modeKey(source)] !== base[modeKey(source)];
  });
};

const toBase64Url = (text) => btoa(text).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

const fromBase64Url = (token) => {
  let base64 = token.replace(/-/g, '+').replace(/_/g, '/');
  while (base64.length % 4) base64 += '=';
  return atob(base64);
};

const encodeCsv = (state) => {
  const rows = [];
  if (state.__enhanced === false) rows.push('__e,0');
  if (state.__shield) rows.push(`__s,${state.__shield}`);
  if (state.__construct) rows.push(`__c,${state.__construct}`);

  for (const source of SOURCES) {
    const key = stateKey(source);
    const active = isActive(source, state);
    const mode = source.mode ? modeIndex(state, source) : 0;
    const modeChanged = source.mode && mode !== source.mode.initial;

    if (source.kind === 'stat') {
      const value = Number(state[key]);
      if (value === source.stat.initial && !modeChanged) continue;
      rows.push(`${source.code},${value}${modeChanged ? `,${mode}` : ''}`);
      continue;
    }
    if (!active && !modeChanged) continue;
    if (source.kind === 'toggle') {
      rows.push(`${source.code},${active ? 1 : 0}${modeChanged ? `,${mode}` : ''}`);
      continue;
    }
    const value = stacksIn(state, key);
    if (value === 0 && !modeChanged) continue;
    rows.push(`${source.code},${value}${modeChanged ? `,${mode}` : ''}`);
  }
  return rows.join('\n');
};

/** Encode the active state as base64url CSV, stable across source changes. */
export const encodeShare = (state) => {
  if (!hasCustomState(state)) return '';
  return toBase64Url(encodeCsv(state));
};

/** Decode a share token. Null when the token is missing or not our format. */
export const decodeShare = (token) => {
  if (!token) return defaults();
  let csv;
  try {
    csv = fromBase64Url(token);
  } catch {
    return null;
  }
  if (!/^[a-z0-9_,\n-]*$/i.test(csv)) return null;
  const state = defaults();
  let matched = 0;
  for (const row of csv.split('\n')) {
    if (!row) continue;
    const [code, rawValue, rawMode] = row.split(',');
    if (code === '__e') { state.__enhanced = rawValue !== '0'; matched += 1; continue; }
    if (code === '__s') { state.__shield = Number(rawValue) || 0; matched += 1; continue; }
    if (code === '__c') { state.__construct = Number(rawValue) || 0; matched += 1; continue; }
    if (code === 'wkp') { state.weaken = 30; matched += 1; continue; }
    const source = CODE_TO_SOURCE.get(code);
    if (!source) continue;
    matched += 1;
    if (rawMode !== undefined && source.mode) {
      const mode = Number(rawMode);
      if (Number.isFinite(mode)) {
        state[modeKey(source)] = Math.max(0, Math.min(source.mode.options.length - 1, Math.round(mode)));
      }
    }
    if (source.kind === 'stat') {
      const value = Number(rawValue);
      if (Number.isFinite(value)) state[stateKey(source)] = value;
    } else if (source.kind === 'stacks') {
      const value = Number(rawValue);
      if (Number.isFinite(value)) state[stateKey(source)] = value;
    } else {
      state[stateKey(source)] = rawValue !== '0';
    }
  }
  return matched ? sanitizeState(state) : null;
};
