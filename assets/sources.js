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
  'Blessing of the Sky': icon('7536a5a94887c6ad71566995fce98081.png'),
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
  'Knucklehead Radar': icon('a62c52b937c81cea80d6e67689748606.jpg'),
  "Fortune's Favor": icon('aef3f0c6823ea0564d94ff81b40552f0.jpg'),
  Oathkeeper: icon('5a3826001ee01b3a28ac26a4ec34eeb5.jpg'),
  Peacekeepers: icon('98491ae0d08dc78211ff10f34e42c923.jpg'),
  "Mechaneer's Tricksleeves": icon('cec0919e3c95d134d82f701f2f6b87dd.jpg'),
  "Skyburner's Oath": icon('fc7d4da29a642c1117897e6a4b8db543.jpg'),
  Vexcalibur: icon('735baec8c23ff1416ae6a8c72c729432.jpg'),
  "Slayer's Fang": icon('45ba5d9ee8e425e1f9d50cb561fe4982.jpg'),
  Overcharge: icon('91109353677bd35e988d62d8144d53ad.png'),
  'Tractor Cannon': icon('6afd31f787ff68d32e1f574686494606.jpg'),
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
  'Buried Bloodline': icon('fcae8edcd35227d35fca0a108d831840.jpg'),
  'Collective Obligation': icon('238ab90ba2f858ebb8a5a1797a13fdd4.jpg'),
  'Deterministic Chaos': icon('d657cc9dae47ecaec19038f18f335c18.jpg'),
  Heartshadow: icon('94c6933727fa885fb2002a8c7aee5e42.jpg'),
  'Praxic Blade': icon('d63292c9248c5e3ae823605307140199.jpg'),
  Tessellation: icon('1c2e9282803d516be01561423a0ea282.jpg'),
  'Third Iteration': icon('8d3b7dcc3635e3526efa32cb119b3adf.jpg'),
  Turncoat: icon('39441735ec0f1e7f7760775f6ee4bd24.jpg'),
  'Gwisin Vest': icon('ae4ee7545ea763ea935f6386d8743361.jpg'),
  "Khepri's Sting": icon('93792e77d9b88ccf77788bdd9b25b16c.jpg'),
  'Second Chance': icon('5c2dbf43518ab15f556b39bbaac0122b.jpg'),
  'Chromatic Fire': icon('68e87c34c22f4e7350a1750bf2d3bc68.jpg'),
  'Contraverse Hold': icon('b667fa414b7d70ed4fe8b34296c76cbb.jpg'),
  'Spectral Blades': icon('1fbfacd5dfe847c5cd0262c5616653ff.png'),
  'Snare Bomb': icon('df5d0a9f49f37de0cb781b8d2fd70516.jpg'),
  'On the Prowl': icon('9afb3b5fb819f4427122736712c5dab6.jpg'),
  'Stylish Executioner': icon('ed7f8c49b77fa46f4eec87a3c167c4b1.jpg'),
  "Trapper's Ambush": icon('e91760df2b81d191da9e2c62cb3fcda7.jpg'),
  'Twilight Arsenal': icon('ad8fd9cd668f4d980b29e26ade9e4369.png'),
  'Ward of Dawn': icon('1caf1eccf1072969ab93bd35fde62599.png'),
  'Nova Warp': icon('feb001db8e9776bc822007c74564c1b6.png'),
  'Child of the Old Gods': icon('ced6965ddcda23fdc728639aaf0ebd4d.jpg'),
  'Echo of Undermining': icon('b114e9d97c42a68b19ab7876a221b354.jpg'),
  'Facet of Dominance': icon('9a8bc8a614afe98844541df966a2c274.png'),
  'Debilitating Wave': icon('2095c328d02e1f522564c25a977d6fbf.png'),
  'Maligned Harvest': icon('4a2d1e613721d89b19e1cd272fa0e4df.png'),
  'Singularity Blade': icon('f510c3b6aaee8ff2da5da4368bd4c63a.png'),
  Supernova: icon('815e319a7dd9b8675619aa2f515f03b8.png'),
  'Void Infestation': icon('5eacb6ab8ca7b9ed147dc842accdb41a.png'),
  'Weakened Clear': icon('0be012b38f318cde7d3f704e1c5f27c9.png'),
  'Enhanced Scanner Augment': icon('a43505e0bdf30bc8f1e8daedbbccea3b.png'),
  "Acrobat's Dodge": icon('7b7917cbb4697af66a810def2b558328.jpg'),
  'Facet of Dawn': icon('684547ed1f97efdca37df4f1a5c5e699.png'),
  'Ember of Torches': icon('1ef2e34dad0d52c762ed96e8c932dc38.jpg'),
  'Rain of Fire': icon('716fa9d4ffc8190e1553e9afa5ff808d.jpg'),
  'Promethium Spur': icon('1a1beec59bf0bfb0475956d19adbb9da.jpg'),
  'Lightweight Knife': icon('c267da37ac94e991cf3ac943c2aa6601.jpg'),
  'Radiant Orbs': icon('504b0ee422c64b4baa8ba5c1bbbb8ada.png'),
  'Fever and Chill': icon('8b19ceba1b2b7a5453de5198a2ca8a97.png'),
  'Heart of the Flame': icon('384727d91fc52e44109ef4544e80e191.png'),
  'Prismatic Transfer': icon('e2d5f4807e70f1f3ff310415cc44b67c.png'),
  'Shocked Glyphkeeper': icon('d59371961c3794ebdecdb03351197b10.png'),
  'Smoldering Glyphkeeper': icon('813d5b1f1a270418b33a4bec53f99d46.png'),
  'Distorted Glyphkeeper': icon('6359ff3e2b3ecb19a9601788d257ee16.png'),
  'Stagnant Glyphkeeper': icon('569daa973ca4813a81028a093886c5f3.png'),
  'Umbral Sharpening': icon('40ae09d9653262025926ae16eea020c0.png'),
  'Blight Ranger': icon('209d99f147c6d1a88812cebc4c0f2f92.jpg'),
  'Precision Equity': icon('09c1f017f974b0a8bee28bb519993957.png'),
  'Impact Casing': icon('8eff94634227ae7261579b31c4ad6024.png'),
  'Spike Grenades': icon('05302d5b12e5f68541622766f18d3797.png'),
  'Gutshot Straight': icon('5c4c785bde7b9808d48ded283256750e.png'),
  Headseeker: icon('bdca577f8850f3c6168e9bc055019934.png'),
  'Under-Over': icon('22587c092ade23b9ea1a48ba871e8788.png'),
  'Disruption Break': icon('45b57ce27fa0213218c7cb8f2253c517.png'),
  'Unstoppable Force': icon('651350c3d18f7686aa911745424adce0.png'),
  'Adaptive Munitions': icon('3b952f8ba0c9afce1a0cc081d23ece03.png'),
  'Explosive Head': icon('bffc545ee9b93f41e2729309cf3a736b.png'),
  'Armor-Piercing Rounds': icon('b311ef00478243e21e2a5eec3a59f9d8.png'),
  'Support Frame': icon('922b3354dd900848ecf72bcf9e1ae022.png'),
  Bipod: icon('19c5d3e535cb27fbd4f037b024c165d7.png'),
  "Riven's Curse": icon('f315bf201b832c06032392ba742a0f54.png'),
  'Transcendent Blessing': icon('eff007421cd02e0e16f8ae2301c68234.png'),
  'Herd Thinner': icon('5d75f56663272f06c5226dbbd0686166.png'),
  'Relay Defender': icon('c27f42abdc71e0e449394f3a779fa4b6.png'),
  'Focused Light': icon('c4443cf64e409f4f9e0b832e13ad91bf.png'),
  'Cabal Extinguisher': icon('5c84b6c3d249558b745dccd7a232986d.png'),
  'Superstructure Defender': icon('0e14b140cf413d89d69f7727d18cb997.png'),
  'Nightmare Breaker': icon('67e39ea13d8acac26e8c4cd95517e4be.png'),
  'Activity Surge': icon('226a64add0dbb3919e3f34ae778fd9b8.png'),
  'Full Throttle': icon('93a8add87da076a1f7094441cea8e29f.png'),
  Heavyweight: icon('8af9cf3b89da5ac9c96b5e4cf76398d2.png'),
  'Shot Caller': icon('69779bd788bb82b992304b709fb53968.png'),
  'Air Superiority': icon('8c7f8e906fb9504bb514ef6b25a89b3b.png'),
  Slayer: icon('27513c7d134af90f4aba0f0060ee288b.png'),
  'Carousel of Pain': icon('7eb282682cc9c9c2d7a592b5797e73ae.png'),
  'Focused Fire': icon('8e5652d69b0681f829d2cc603e64697e.png'),
  'Weapons of Light': icon('c409b366e739ac9cc3d062974b8cb9a1.png'),
  'Banner Shield': icon('49bacd85b65f57f2e0a04ae83a895a7d.png'),
  'Weapons Stat': icon('bc69675acdae9e6b9a68a02fb4d62e07.png'),
  Kinetic: icon('DestinyDamageTypeDefinition_3385a924fd3ccb92c343ade19f19a370.png'),
  'Shielded Foes': icon('7b4f308471f112ce53952df4185cc2e0.png'),
  'Will of Light (Kinetic)': icon('0d5c02d776fdc58cf1ae359b8457b9d2.png'),
  'Stable Resonance': icon('f49ca4f83e2c2f9bc8b8fb331ccf58d7.png'),
  'High Noon': icon('14b1ff03aa7eab854f220fdd32adf0ec.png'),
  'Down the Line': icon('f0a2eb584d440e878d7fe9e9c7884e3b.png'),
  'Field Expertise': icon('5311ea5b6731e151e9778deac078710c.png'),
  'Primary Honing': icon('c3cc01210cee6c18152563202b5ac57d.png'),
  'Augmented Armaments': icon('c69c2f408beb711a0529712a53abe120.png'),
  Wrecker: icon('bd2c44c6cb6a7f2a168a90be278aa8c4.png'),
  'Blade Focus': icon('a19540f5e54c76044c91fbac06f697ed.png'),
};

const pic = (name) => PIC[name];

/** Targets, in display order. Boss is the hero by default. */
export const TARGETS = [
  {
    id: 'boss',
    name: 'Bosses',
    short: 'Boss',
    note: 'Top of the food chain: raid, dungeon, strike and story bosses. Counted as Tier 6 for trigger effects, and the only target where Weapons Stat points above 100 count.',
  },
  {
    id: 'minor',
    name: 'Minors',
    short: 'Minor',
    note: 'Rank-and-file combatants, the Minors family of Tiers 1-4: trash adds such as Thrall, Dreg, Goblin and Legionary.',
  },
  {
    id: 'major',
    name: 'Majors',
    short: 'Major',
    note: 'Elite combatants: rank-and-file combatants with a title such as Resilient or Honored. They usually count one tier higher for trigger effects.',
  },
  {
    id: 'champion',
    name: 'Champions / Minibosses',
    short: 'Champ',
    note: 'Minibosses ("Sector Chiefs") plus Barrier, Overload and Unstoppable Champions. Treated as Tier 5 for trigger effects, and most minibosses also carry an elemental shield.',
  },
  {
    id: 'shield',
    name: 'Combatant Shields',
    short: 'Shield',
    note: 'Elemental and Champion shields: matching-element damage is 200% higher than Kinetic, any other element 100% higher. Precision damage is blocked and shields recharge after 5 seconds without hits (5.5 if broken).',
  },
  {
    id: 'construct',
    name: 'Constructs & Vehicles',
    short: 'Construct',
    note: 'Mechanical combatants: Vehicles (Tanks, Brigs, Pikes), Automatons (Shriekers, Cyclopes), Turrets, Sentries, Emplacements such as barricades and Wells, and Stasis Crystals. Häkke Breach Armaments scales with the selected construct type.',
  },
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
  set: '#DD7E6B',
  activity: '#6FAE6F',
  shield: '#8FB8E8',
  construct: '#C98A5A',
};

export const CLASSES = [
  { id: 'hunter', name: 'Hunter', icon: icon('05e32a388d9a65a0ef59b2193eee2db4.png') },
  { id: 'titan', name: 'Titan', icon: icon('46a19ddd00d0f6ca822230943103b54a.png') },
  { id: 'warlock', name: 'Warlock', icon: icon('e4006d9a8fe167bd7e83193d7601c89a.png') },
];

/* The seven categories of Court's Stacking Damage Buffs Guide, in guide order. */
export const CATEGORIES = [
  { id: 'debuffs', name: 'Global Debuffs', glyph: 'debuff', color: C.debuff, blurb: 'Debuffs we inflict on a target. The strongest applies' },
  { id: 'empowering', name: 'Empowering Buffs', glyph: 'empowering', color: C.empowering, blurb: 'Buffs applied to a Guardian. The strongest applies' },
  { id: 'surges', name: 'Weapon Surges', glyph: 'surge', color: C.surge, blurb: 'Armor Surge system. The highest same-element surge applies' },
  { id: 'amplification', name: 'Amplification Modifiers', glyph: 'artifact', color: C.amp, blurb: 'Applied to a weapon or ability. Stacks with everything' },
  { id: 'intrinsics', name: 'Exotics Intrinsics', glyph: 'exotic', color: C.exotic, blurb: 'Exotic weapon and armor damage intrinsics' },
  { id: 'perks', name: 'Weapon Perks', glyph: 'weapon', color: C.perk, blurb: 'Weapon perks and origin traits. Stacks with everything' },
  { id: 'activity', name: 'World & Activity', glyph: 'activity', color: C.activity, blurb: 'World sandbox, activity modifiers and boons' },
];

export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((category) => [category.id, category]));

/* Helpers */

const tidy = (n) => (Math.abs(n) < 1e-12 ? 0 : n);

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
const NO_BOSS = ['minor', 'major', 'champion', 'shield', 'construct'];
const BOSSISH = ['champion', 'boss', 'shield', 'construct'];
const CONSTRUCTS_ONLY = ['construct'];
const SHIELDS_ONLY = ['shield'];

const constructId = (state) => CONSTRUCTS[Number(state.__construct) || 0]?.id ?? 'vehicle';
const shieldType = (state) => SHIELD_TYPES[Number(state.__shield) || 0] ?? SHIELD_TYPES[0];

/** Radiant: 20%, or 30% against Champions. Every Radiant source grants it; the Radiant card applies the bonus. */
export const radiantBonusFor = (target) => (target === 'champion' ? 0.30 : 0.20);

const radiantBonus = (_state, _count, target) => radiantBonusFor(target);

/**
 * Primary Honing adds a slice of Primary ammo damage per Weapons Stat point:
 * 0.03% per point up to 100, then the compendium's 120 / 140 / 160 / 180 / 200
 * steps (4.75 / 6.6 / 8.35 / 10.2 / 12%).
 */
const PRIMARY_HONING = [[0, 0], [100, 0.03], [120, 0.0475], [140, 0.066], [160, 0.0835], [180, 0.102], [200, 0.12]];

const primaryHoning = (stat) => {
  const value = Math.max(0, Math.min(200, stat));
  for (let i = 1; i < PRIMARY_HONING.length; i += 1) {
    const [at, bonus] = PRIMARY_HONING[i];
    if (value <= at) return lerp(PRIMARY_HONING[i - 1][1], bonus, value, PRIMARY_HONING[i - 1][0], at);
  }
  return PRIMARY_HONING[PRIMARY_HONING.length - 1][1];
};

/* Sources */

export const SOURCES = [

  /* Global Debuffs */
  {
    id: 'weaken',
    code: 'wk',
    cat: 'debuffs',
    sub: "Effects",
    name: 'Weaken',
    note: '15% / 30% / 35% · strongest applies',
    info: 'A Weakened target takes 15%, 30% or 35% more damage from all sources.',
    detail: 'Select a tier or let an active source grant it. Most Void sources grant 15%. Tractor Cannon, Felwinter\'s Helm, Fafnir and Moebius Tether grant 30%, and Deadfall Tether grants 35%. Expanding Abyss raises the Weaken value for Void damage. Only the strongest Global Debuff applies.',
    icon: pic('Weaken'),
    color: C.debuff,
    kind: 'stacks',
    stacks: { options: [15, 30, 35], labels: ['15%', '30%', '35%'], initial: 15, label: 'weaken' },
    group: 'global',
    bonus: (state) => expandedWeaken(state) / 100,
  },
  {
    id: 'child-of-the-old-gods',
    code: 'cog',
    cat: 'debuffs',
    sub: "Abilities",
    name: 'Child of the Old Gods',
    note: 'Void Warlock Aspect',
    info: 'Void Soul tether drain applies a 15% Weaken, refreshed while draining for up to 9.25 seconds.',
    detail: 'This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Child of the Old Gods'),
    color: C.debuff,
    kind: 'toggle',
    classes: ['warlock'],
    weakenGrant: 15,
  },
  {
    id: 'deadfall-tether',
    code: 'dt',
    cat: 'debuffs',
    sub: "Abilities",
    name: 'Deadfall Tether',
    note: 'Void Hunter Super',
    info: 'Deadfall anchors apply a 35% Weaken on connect.',
    detail: 'Overrides all other Weaken sources and cannot be extended by them. Moebius Tether is the 30% version.',
    icon: pic('Deadfall Tether'),
    color: C.debuff,
    kind: 'toggle',
    classes: ['hunter'],
    weakenGrant: 35,
  },
  {
    id: 'echo-of-undermining',
    code: 'eou',
    cat: 'debuffs',
    sub: "Abilities",
    name: 'Echo of Undermining',
    note: 'Void Fragment',
    info: 'Void Grenade damage applies a 15% Weaken for 6 seconds. Lingering grenades keep refreshing it.',
    detail: 'This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Echo of Undermining'),
    color: C.debuff,
    kind: 'toggle',
    weakenGrant: 15,
  },
  {
    id: 'facet-of-dominance',
    code: 'fod',
    cat: 'debuffs',
    sub: "Abilities",
    name: 'Facet of Dominance',
    note: 'Prismatic Fragment',
    info: 'Void Grenade damage applies a 15% Weaken for 6 seconds. Lingering grenades keep refreshing it.',
    detail: 'Also makes Freezing Singularity\'s Void damage apply Weaken. This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Facet of Dominance'),
    color: C.debuff,
    kind: 'toggle',
    weakenGrant: 15,
  },
  {
    id: 'moebius-tether',
    code: 'moe',
    cat: 'debuffs',
    sub: "Abilities",
    name: 'Moebius Tether',
    note: 'Void Hunter Super',
    info: 'Moebius Quiver anchors apply a 30% Weaken on connect.',
    detail: 'Overrides other Weakens and cannot be extended by them. Deadfall Tether is the stronger 35% version.',
    icon: pic('Moebius Tether'),
    color: C.debuff,
    kind: 'toggle',
    classes: ['hunter'],
    weakenGrant: 30,
  },
  {
    id: 'nova-warp',
    code: 'nwp',
    cat: 'debuffs',
    sub: "Abilities",
    name: 'Nova Warp',
    note: 'Void Warlock Super',
    info: 'Dark Blink releases seekers that apply a 15% Weaken for 6 seconds.',
    detail: 'This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Nova Warp'),
    color: C.debuff,
    kind: 'toggle',
    classes: ['warlock'],
    weakenGrant: 15,
  },
  {
    id: 'on-the-prowl',
    code: 'otp',
    cat: 'debuffs',
    sub: "Abilities",
    name: 'On the Prowl',
    note: 'Void Hunter Aspect',
    info: 'Killing a priority target makes it burst into a Weakening smoke cloud: 15% Weaken for 6 seconds.',
    detail: 'Allies passing through the cloud become invisible. This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('On the Prowl'),
    color: C.debuff,
    kind: 'toggle',
    classes: ['hunter'],
    weakenGrant: 15,
  },
  {
    id: 'snare-bomb',
    code: 'snb',
    cat: 'debuffs',
    sub: "Abilities",
    name: 'Snare Bomb',
    note: 'Void Hunter Melee',
    info: 'Smoke Bomb damage applies a 15% Weaken for 8 seconds.',
    detail: 'This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Snare Bomb'),
    color: C.debuff,
    kind: 'toggle',
    classes: ['hunter'],
    weakenGrant: 15,
  },
  {
    id: 'spectral-blades',
    code: 'spb',
    cat: 'debuffs',
    sub: "Abilities",
    name: 'Spectral Blades',
    note: 'Void Hunter Super · heavy attack',
    info: 'Heavy Attack hits apply a 15% Weaken for 6 seconds.',
    detail: 'This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Spectral Blades'),
    color: C.debuff,
    kind: 'toggle',
    classes: ['hunter'],
    weakenGrant: 15,
  },
  {
    id: 'stylish-executioner',
    code: 'swe',
    cat: 'debuffs',
    sub: "Abilities",
    name: 'Stylish Executioner',
    note: 'Void Hunter Aspect',
    info: 'A melee from Stylish Executioner invisibility applies a 15% Weaken for 5 seconds.',
    detail: 'This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Stylish Executioner'),
    color: C.debuff,
    kind: 'toggle',
    classes: ['hunter'],
    weakenGrant: 15,
  },
  {
    id: 'trappers-ambush',
    code: 'tra',
    cat: 'debuffs',
    sub: "Abilities",
    name: "Trapper's Ambush",
    note: 'Void Hunter Aspect',
    info: 'With Vanishing Step equipped, Quickfall smoke cloud damage applies a 15% Weaken for 10 seconds.',
    detail: 'This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic("Trapper's Ambush"),
    color: C.debuff,
    kind: 'toggle',
    classes: ['hunter'],
    weakenGrant: 15,
  },
  {
    id: 'twilight-arsenal',
    code: 'twa',
    cat: 'debuffs',
    sub: "Abilities",
    name: 'Twilight Arsenal',
    note: 'Void Titan Super',
    info: 'Axe Super hits apply a 15% Weaken for 6 seconds.',
    detail: 'Further axe hits refresh the Weaken. This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Twilight Arsenal'),
    color: C.debuff,
    kind: 'toggle',
    classes: ['titan'],
    weakenGrant: 15,
  },
  {
    id: 'ward-of-dawn',
    code: 'wod',
    cat: 'debuffs',
    sub: "Abilities",
    name: 'Ward of Dawn',
    note: 'Void Titan Super · Weakening pulse',
    info: 'The Ward pulses 15% Weaken on cast and to combatants inside the bubble, for 6 seconds.',
    detail: 'This is the Ward construct, separate from the Weapons of Light buff. This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Ward of Dawn'),
    color: C.debuff,
    kind: 'toggle',
    classes: ['titan'],
    weakenGrant: 15,
  },
  {
    id: 'chromatic-fire',
    code: 'chf',
    cat: 'debuffs',
    sub: "Exotic Armor",
    name: 'Chromatic Fire',
    note: 'Precision kill · Void subclass',
    info: 'Precision kills create a Void explosion that applies a 15% Weaken for 6 seconds.',
    detail: 'Requires a Void subclass. This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Chromatic Fire'),
    color: C.exotic,
    kind: 'toggle',
    classes: ['warlock'],
    weakenGrant: 15,
  },
  {
    id: 'contraverse-hold',
    code: 'cvh',
    cat: 'debuffs',
    sub: "Exotic Armor",
    name: 'Contraverse Hold',
    note: 'Charged grenade',
    info: 'A charged Void grenade applies a 15% Weaken for 6 seconds.',
    detail: 'This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Contraverse Hold'),
    color: C.exotic,
    kind: 'toggle',
    classes: ['warlock'],
    weakenGrant: 15,
  },
  {
    id: 'felwinters-helm',
    code: 'fh',
    cat: 'debuffs',
    sub: "Exotic Armor",
    name: "Felwinter's Helm",
    note: 'Kill burst',
    info: 'Powered melee and finisher kills create a burst that applies 30% Weaken. Powered melee hits apply a 15% Weaken instead.',
    detail: 'This source grants the 30% kill burst, and the generic Weaken card can model the 15% hit. Only the strongest Global Debuff applies.',
    icon: pic("Felwinter's Helm"),
    color: C.exotic,
    kind: 'toggle',
    classes: ['warlock'],
    weakenGrant: 30,
  },
  {
    id: 'gwisin-vest',
    code: 'gwv',
    cat: 'debuffs',
    sub: "Exotic Armor",
    name: 'Gwisin Vest',
    note: 'Leaving invisibility',
    info: 'Exiting invisibility near a combatant creates a Weakening smoke cloud that applies 15% Weaken for 10 seconds.',
    detail: 'This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Gwisin Vest'),
    color: C.exotic,
    kind: 'toggle',
    classes: ['hunter'],
    weakenGrant: 15,
  },
  {
    id: 'khepris-sting',
    code: 'kst',
    cat: 'debuffs',
    sub: "Exotic Armor",
    name: "Khepri's Sting",
    note: 'Killing a Weakened target',
    info: 'Killing a Weakened combatant creates a Weakening smoke cloud at its position: 15% Weaken for 15 seconds.',
    detail: 'This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic("Khepri's Sting"),
    color: C.exotic,
    kind: 'toggle',
    classes: ['hunter'],
    weakenGrant: 15,
  },
  {
    id: 'second-chance',
    code: 'sch',
    cat: 'debuffs',
    sub: "Exotic Armor",
    name: 'Second Chance',
    note: 'Shield Throw hit',
    info: 'Shield Throw hits apply a 15% Weaken for 10 seconds.',
    detail: 'This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Second Chance'),
    color: C.exotic,
    kind: 'toggle',
    classes: ['titan'],
    weakenGrant: 15,
  },
  {
    id: 'buried-bloodline',
    code: 'bbl',
    cat: 'debuffs',
    sub: "Exotic Weapons",
    name: 'Buried Bloodline',
    note: 'Void Sidearm · Devour shots',
    info: 'While Devour is active, shots apply a 15% Weaken for 5 seconds.',
    detail: 'Requires the Buried Bloodline catalyst. This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Buried Bloodline'),
    color: C.exotic,
    kind: 'toggle',
    weakenGrant: 15,
  },
  {
    id: 'collective-obligation',
    code: 'cob',
    cat: 'debuffs',
    sub: "Exotic Weapons",
    name: 'Collective Obligation',
    note: 'Void Pulse Rifle · siphoned Weaken',
    info: 'While a Weaken has been siphoned, alt-fire applies a 15% Weaken for 10 seconds.',
    detail: 'Siphoning a stronger Weaken converts it into the standard 15% Weaken. This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Collective Obligation'),
    color: C.exotic,
    kind: 'toggle',
    weakenGrant: 15,
  },
  {
    id: 'deterministic-chaos',
    code: 'dch',
    cat: 'debuffs',
    sub: "Exotic Weapons",
    name: 'Deterministic Chaos',
    note: 'Void Machine Gun · every 4th shot',
    info: 'Every 4th Heavy Metal shot applies a 15% Weaken for 6 seconds.',
    detail: 'This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Deterministic Chaos'),
    color: C.exotic,
    kind: 'toggle',
    weakenGrant: 15,
  },
  {
    id: 'divinity',
    code: 'div',
    cat: 'debuffs',
    sub: "Exotic Weapons",
    name: 'Divinity',
    note: 'Vex Cage · not Weaken',
    info: 'Targets inside the Vex Cage take 15% more damage from all sources. Divinity\'s own damage gets 30%. This is a Vex Cage debuff, not a Weaken.',
    detail: 'Unaffected by Expanding Abyss and cannot be extended by Weaken sources. Overrides Particle Reconstruction. Shares the Global Debuff slot, so only the strongest applies.',
    icon: pic('Divinity'),
    color: C.exotic,
    kind: 'toggle',
    group: 'global',
    mode: { key: 'cage', options: ['all', 'divinity'], labels: ['All sources (15%)', 'Divinity itself (30%)'], initial: 0 },
    bonus: (state) => (modeIs(state, 'divinity', 1) ? 0.30 : 0.15),
  },
  {
    id: 'fafnir',
    code: 'faf',
    cat: 'debuffs',
    sub: "Exotic Weapons",
    name: 'Fafnir',
    note: 'Linear Fusion',
    info: 'While Quantum Nova is active, hits apply a 30% Weaken for 5 seconds.',
    detail: 'Quantum Nova consumes reserve ammo, and its duration scales with the ammo consumed. This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Fafnir'),
    color: C.exotic,
    kind: 'toggle',
    weakenGrant: 30,
  },
  {
    id: 'heartshadow',
    code: 'hsd',
    cat: 'debuffs',
    sub: "Exotic Weapons",
    name: 'Heartshadow',
    note: 'Void Sword · heavy attack',
    info: 'A Heavy Attack applies a 15% Weaken for 6 seconds.',
    detail: 'This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Heartshadow'),
    color: C.exotic,
    kind: 'toggle',
    weakenGrant: 15,
  },
  {
    id: 'praxic-blade',
    code: 'prb',
    cat: 'debuffs',
    sub: "Exotic Weapons",
    name: 'Praxic Blade',
    note: 'Void Sword · with a Void Super',
    info: 'With a Void Super equipped, melee, reflected and ranged hits apply a 15% Weaken for 6 seconds.',
    detail: 'This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Praxic Blade'),
    color: C.exotic,
    kind: 'toggle',
    weakenGrant: 15,
  },
  {
    id: 'slayers-fang-weaken',
    code: 'sfw',
    cat: 'debuffs',
    sub: "Exotic Weapons",
    name: "Slayer's Fang (Weaken)",
    note: 'Void Shotgun · Nightsworn Sight',
    info: 'While Nightsworn Sight is active, submunitions apply a 15% Weaken for 6 seconds.',
    detail: 'Separate from the 10% Fallen/Scorn intrinsic, which sits in Amplification Modifiers. This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic("Slayer's Fang"),
    color: C.exotic,
    kind: 'toggle',
    weakenGrant: 15,
  },
  {
    id: 'tessellation',
    code: 'tes',
    cat: 'debuffs',
    sub: "Exotic Weapons",
    name: 'Tessellation',
    note: 'Void Fusion Rifle · charged shot',
    info: 'Consuming a Void Grenade makes the charged shot apply a 15% Weaken for 6 seconds.',
    detail: 'Requires the Tessellation catalyst. Other elements produce a different elemental effect instead. This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Tessellation'),
    color: C.exotic,
    kind: 'toggle',
    weakenGrant: 15,
  },
  {
    id: 'third-iteration',
    code: 'ti',
    cat: 'debuffs',
    sub: "Exotic Weapons",
    name: 'Third Iteration',
    note: 'Void Scout Rifle · catalyst',
    info: 'Amalgamation Round precision kills spread a 15% Weaken for 6 seconds.',
    detail: 'Requires the Third Iteration catalyst. This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Third Iteration'),
    color: C.exotic,
    kind: 'toggle',
    weakenGrant: 15,
  },
  {
    id: 'tractor-cannon',
    code: 'tc',
    cat: 'debuffs',
    sub: "Exotic Weapons",
    name: 'Tractor Cannon',
    note: 'Heavy Shotgun',
    info: 'Damage hits apply a 30% Weaken for 10 seconds and Suppress the target.',
    detail: 'This source grants Weaken. The Weaken card applies the damage increase. Its duration can be refreshed by itself or extended by any Weaken effect.',
    icon: pic('Tractor Cannon'),
    color: C.exotic,
    kind: 'toggle',
    weakenGrant: 30,
  },
  {
    id: 'turncoat',
    code: 'tct',
    cat: 'debuffs',
    sub: "Exotic Weapons",
    name: 'Turncoat',
    note: 'Void Hand Cannon · Unleashed Power',
    info: 'While Unleashed Power is active, hits apply a 15% Weaken for 6 seconds.',
    detail: 'This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Turncoat'),
    color: C.exotic,
    kind: 'toggle',
    weakenGrant: 15,
  },
  {
    id: 'demoralize',
    code: 'dem',
    cat: 'debuffs',
    sub: "Weapon Perks",
    name: 'Demoralize',
    note: 'Void weapon perk',
    info: 'Precision kills create a Void burst that applies 15% Weaken to combatants within 7 metres for 6 seconds.',
    detail: 'This source grants Weaken. The Weaken card applies the damage increase. Only the strongest Global Debuff applies.',
    icon: pic('Demoralize'),
    color: C.perk,
    kind: 'toggle',
    weakenGrant: 15,
  },
  {
    id: 'withering-gaze',
    code: 'wg',
    cat: 'debuffs',
    sub: "Weapon Perks",
    name: 'Withering Gaze',
    note: 'Void weapon perk',
    info: 'Aiming down sights for 1.5 seconds (1.4 seconds enhanced) without firing loads a shot that applies 15% Weaken for 6 seconds.',
    detail: 'This source grants Weaken. The Weaken card applies the damage increase. Only the strongest Global Debuff applies.',
    icon: pic('Withering Gaze'),
    color: C.perk,
    kind: 'toggle',
    weakenGrant: 15,
  },
  {
    id: 'debilitating-wave',
    code: 'dbw',
    cat: 'debuffs',
    sub: "Artifact Perks",
    name: 'Debilitating Wave',
    note: 'Artifact · Void Super finish',
    info: 'Finishing a combatant with a Void Super equipped sends out a 15 metre wave that applies 15% Weaken for 6 seconds.',
    detail: 'Also triggers when crushing a Lightbearer Hive Ghost. This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Debilitating Wave'),
    color: C.amp,
    kind: 'toggle',
    weakenGrant: 15,
  },
  {
    id: 'maligned-harvest',
    code: 'mlh',
    cat: 'debuffs',
    sub: "Artifact Perks",
    name: 'Maligned Harvest',
    note: 'Artifact · Volatility',
    info: 'Rapidly applying Volatile makes your next Void damage instance release a Weakening burst: 15% for 6 seconds.',
    detail: 'Artifact perk (Tablet of Ruin). This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Maligned Harvest'),
    color: C.amp,
    kind: 'toggle',
    weakenGrant: 15,
  },
  {
    id: 'particle-reconstruction',
    code: 'pr',
    cat: 'debuffs',
    sub: "Artifact Perks",
    name: 'Particle Reconstruction',
    note: 'Fusion/LFR stacking debuff',
    info: 'Fusion and Linear Fusion damage applies a stacking debuff: 5% / 10.25% / 15.8% / 21.6% / 27.6% at x1–x5.',
    detail: 'Overridden by any 30% or 35% Weaken and by Divinity. Only the strongest Global Debuff counts.',
    icon: pic('Particle Reconstruction'),
    color: C.amp,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4, 5], labels: ['x1', 'x2', 'x3', 'x4', 'x5'], initial: 5, label: 'stacks' },
    group: 'global',
    bonus: stackPick([0.05, 0.1025, 0.158, 0.216, 0.276]),
  },
  {
    id: 'singularity-blade',
    code: 'sgb',
    cat: 'debuffs',
    sub: "Artifact Perks",
    name: 'Singularity Blade',
    note: 'Artifact · Void buff active',
    info: 'While a Void buff is active, melee and Sword hits apply a 15% Weaken for 6 seconds, and kills spread it in a 4 metre burst.',
    detail: 'Void buffs are Devour, Invisibility and Void Overshield. This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Singularity Blade'),
    color: C.amp,
    kind: 'toggle',
    weakenGrant: 15,
  },
  {
    id: 'supernova',
    code: 'spn',
    cat: 'debuffs',
    sub: "Artifact Perks",
    name: 'Supernova',
    note: 'Artifact · Void Breach',
    info: 'Picking up a Void Breach makes the next Void damage instance within 10 seconds release a Weakening burst: 15% for 8 seconds.',
    detail: 'Needs NPA Repulsion Regulator or the Slayer Baron Apothecary Satchel. This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Supernova'),
    color: C.amp,
    kind: 'toggle',
    weakenGrant: 15,
  },
  {
    id: 'void-infestation',
    code: 'vin',
    cat: 'debuffs',
    sub: "Artifact Perks",
    name: 'Void Infestation',
    note: 'Artifact · killing a Weakened target',
    info: 'Killing a Weakened combatant spawns Weakening projectiles that track for 15 metres and apply 15% Weaken for 6 seconds.',
    detail: 'Artifact perk (Encrypted Data Disk). This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Void Infestation'),
    color: C.amp,
    kind: 'toggle',
    weakenGrant: 15,
  },
  {
    id: 'weakened-clear',
    code: 'wcl',
    cat: 'debuffs',
    sub: "Artifact Perks",
    name: 'Weakened Clear',
    note: 'Artifact · Grenade Launcher',
    info: 'Damaging a Champion or Boss, or breaking a shield, with a Grenade Launcher applies a 15% Weaken for 20 seconds.',
    detail: 'Has a 10 second cooldown between inflictions. This source grants Weaken. The Weaken card applies the damage increase.',
    icon: pic('Weakened Clear'),
    color: C.amp,
    kind: 'toggle',
    weakenGrant: 15,
  },
  {
    id: 'scanner-augment',
    code: 'scn',
    cat: 'debuffs',
    sub: "Raid & Location Mods",
    name: 'Scanner Augment',
    note: 'Deep Stone Crypt · stacking debuff',
    info: 'While carrying the Scanner Augment, precision hits on a Miniboss or Boss apply a debuff: 8% / 13.7% / 17.3% / 19.3% / 20% with 1–5 mods equipped.',
    detail: 'Only active in the Deep Stone Crypt raid. This is its own debuff rather than a Weaken, but it shares the Global Debuff slot.',
    icon: pic('Enhanced Scanner Augment'),
    color: C.amp,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4, 5], labels: ['1 mod', '2 mods', '3 mods', '4 mods', '5 mods'], initial: 5, label: 'mods' },
    group: 'global',
    bonus: stackPick([0.08, 0.137, 0.173, 0.193, 0.20]),
  },

  /* Empowering Buffs */
  {
    id: 'blessing-of-the-sky',
    code: 'bsk',
    cat: 'empowering',
    sub: "Effects",
    name: 'Blessing of the Sky',
    note: '35% · Empowering buff',
    info: 'Blessing of the Sky grants 35% increased weapon damage and 100 Class Stat for 5 to 11 seconds.',
    detail: 'Lumina\'s Noble Rounds and Boots of the Assembler\'s Empowering Rift seekers both grant it. Empowering buffs share one slot, so only the strongest applies: at 35% it overrides Radiant (20%, or 30% against Champions).',
    icon: pic('Blessing of the Sky'),
    color: C.empowering,
    kind: 'toggle',
    group: 'empowering',
    blessing: true,
    bonus: pick(0.35),
  },
  {
    id: 'radiant',
    code: 'rad',
    cat: 'empowering',
    sub: "Effects",
    name: 'Radiant',
    note: '20%, or 30% vs Champions',
    info: 'Radiant grants 20% increased weapon damage, increased to 30% against Champions.',
    detail: 'Any source that grants Radiant keeps this card active. Empowering buffs share one slot: only the strongest applies, and Well of Radiance\'s 25% overrides the 30% Radiant bonus against Champions.',
    icon: pic('Radiant'),
    color: C.empowering,
    kind: 'toggle',
    group: 'empowering',
    radiant: true,
    bonus: radiantBonus,
  },
  {
    id: 'acrobats-dodge',
    code: 'adg',
    cat: 'empowering',
    sub: "Abilities",
    name: 'Acrobat\'s Dodge',
    note: 'Dodge grants Radiant to allies',
    info: "Acrobat's Dodge grants Radiant for 10 seconds to you and allies within 8 metres on landing.",
    detail: 'Solar or Prismatic Hunter class ability. Empowering buffs do not stack.',
    icon: pic("Acrobat's Dodge"),
    color: C.empowering,
    kind: 'toggle',
    classes: ['hunter'],
    radiant: true,
  },
  {
    id: 'banner-shield',
    code: 'bsh',
    cat: 'empowering',
    sub: "Abilities",
    name: 'Banner Shield',
    note: '25% behind the shield',
    info: 'Standing behind a Banner Shield grants 25% increased weapon damage.',
    detail: 'Empowering buffs do not stack.',
    icon: pic('Banner Shield'),
    mono: true,
    color: C.empowering,
    kind: 'toggle',
    classes: ['titan'],
    group: 'empowering',
    bonus: pick(0.25),
  },
  {
    id: 'ember-of-torches',
    code: 'eot',
    cat: 'empowering',
    sub: "Abilities",
    name: 'Ember of Torches',
    note: 'Solar · powered melee grants Radiant',
    info: 'Powered melee hits grant Radiant for 8 seconds to you and allies within 8 metres.',
    detail: 'Solar Fragment. Empowering buffs do not stack.',
    icon: pic("Ember of Torches"),
    color: C.empowering,
    kind: 'toggle',
    radiant: true,
  },
  {
    id: 'empowering-rift',
    code: 'er',
    cat: 'empowering',
    sub: "Abilities",
    name: 'Empowering Rift',
    note: '20% inside the rift',
    info: 'Standing inside an Empowering Rift grants 20% increased damage.',
    detail: 'Empowering buffs do not stack.',
    icon: pic('Empowering Rift'),
    color: C.empowering,
    kind: 'toggle',
    classes: ['warlock'],
    group: 'empowering',
    bonus: pick(0.20),
  },
  {
    id: 'facet-of-dawn',
    code: 'fdw',
    cat: 'empowering',
    sub: "Abilities",
    name: 'Facet of Dawn',
    note: 'Prismatic · powered melee grants Radiant',
    info: 'Powered melee hits grant Radiant for 5 seconds. Powered melee kills also grant it to allies within 8 metres.',
    detail: 'Prismatic Fragment. Empowering buffs do not stack.',
    icon: pic("Facet of Dawn"),
    color: C.empowering,
    kind: 'toggle',
    radiant: true,
  },
  {
    id: 'lightweight-knife',
    code: 'lwk',
    cat: 'empowering',
    sub: "Abilities",
    name: 'Lightweight Knife',
    note: 'Precision hit grants Radiant',
    info: 'A Lightweight Knife precision hit grants Radiant for 10 seconds.',
    detail: 'Grants Radiant, so the Radiant card applies the 20% (30% against Champions). Empowering buffs do not stack.',
    icon: pic("Lightweight Knife"),
    color: C.empowering,
    kind: 'toggle',
    classes: ['hunter'],
    radiant: true,
  },
  {
    id: 'song-of-flame',
    code: 'sof',
    cat: 'empowering',
    sub: "Abilities",
    name: 'Song of Flame',
    note: '20% Radiant during the Super',
    info: 'Song of Flame grants the user 20% increased weapon damage during the Super.',
    detail: 'Grants Radiant to the caster only, so it is 30% against Champions. Empowering buffs do not stack.',
    icon: pic('Song of Flame'),
    color: C.empowering,
    kind: 'toggle',
    classes: ['warlock'],
    radiant: true,
  },
  {
    id: 'weapons-of-light',
    code: 'wol',
    cat: 'empowering',
    sub: "Abilities",
    name: 'Weapons of Light',
    note: '25% inside Ward of Dawn',
    info: 'Standing inside a Ward of Dawn grants 25% increased weapon damage.',
    detail: 'Helm of Saint-14 extends it outside the bubble. Empowering buffs do not stack.',
    icon: pic('Weapons of Light'),
    mono: true,
    color: C.empowering,
    kind: 'toggle',
    classes: ['titan'],
    group: 'empowering',
    bonus: pick(0.25),
  },
  {
    id: 'well-of-radiance',
    code: 'wor',
    cat: 'empowering',
    sub: "Abilities",
    name: 'Well of Radiance',
    note: '25% while inside',
    info: 'Standing inside a Well of Radiance grants 25% increased damage.',
    detail: 'Leaving the Well grants Radiant (20%) for 8 seconds. Empowering buffs do not stack. Well of Radiance overrides Radiant\'s 30% bonus against Champions.',
    icon: pic('Well of Radiance'),
    color: C.empowering,
    kind: 'toggle',
    classes: ['warlock'],
    group: 'empowering',
    bonus: pick(0.25),
  },
  {
    id: 'boots-of-the-assembler',
    code: 'bota',
    cat: 'empowering',
    sub: "Exotic Armor",
    name: 'Boots of the Assembler',
    note: 'Noble Seekers grant Blessing of the Sky',
    info: 'Empowering Rift Noble Seekers grant Blessing of the Sky: 35% increased damage for 5 seconds.',
    detail: 'This source grants Blessing of the Sky, and that card applies the damage increase. Empowering buffs do not stack.',
    icon: pic('Boots of the Assembler'),
    color: C.exotic,
    kind: 'toggle',
    classes: ['warlock'],
    blessing: true,
  },
  {
    id: 'gyrfalcons-hauberk',
    code: 'gyr',
    cat: 'empowering',
    sub: "Exotic Armor",
    name: "Gyrfalcon's Hauberk",
    note: '35% after a finisher',
    info: 'Finishing while invisible grants 35% increased damage for 6 seconds.',
    detail: 'PvE only. Empowering buffs do not stack.',
    icon: pic("Gyrfalcon's Hauberk"),
    color: C.exotic,
    kind: 'toggle',
    classes: ['hunter'],
    group: 'empowering',
    bonus: pick(0.35),
  },
  {
    id: 'hazardous-propulsion',
    code: 'hp',
    cat: 'empowering',
    sub: "Exotic Armor",
    name: 'Hazardous Propulsion',
    note: '35%, rockets and GLs',
    info: 'At 6 Exodus Rocket stacks, Micro-Missiles, Rocket Launchers and Grenade Launchers deal 35% increased damage.',
    detail: 'Applies to those weapons only. Empowering buffs do not stack.',
    icon: pic('Hazardous Propulsion'),
    color: C.exotic,
    kind: 'toggle',
    classes: ['titan'],
    group: 'empowering',
    bonus: pick(0.35),
  },
  {
    id: 'no-backup-plans',
    code: 'nbp',
    cat: 'empowering',
    sub: "Exotic Armor",
    name: 'No Backup Plans',
    note: '35%, Shotguns only',
    info: 'While an elemental buff is active, Shotguns deal 35% increased damage.',
    detail: 'Applies to Shotguns only. Empowering buffs do not stack.',
    icon: pic('No Backup Plans'),
    color: C.exotic,
    kind: 'toggle',
    classes: ['titan'],
    group: 'empowering',
    bonus: pick(0.35),
  },
  {
    id: 'promethium-spur',
    code: 'pms',
    cat: 'empowering',
    sub: "Exotic Armor",
    name: 'Promethium Spur',
    note: 'Healing Rift kills grant Radiant',
    info: 'Weapon kills while standing in a Healing Rift create a pulse that grants Radiant for 7 seconds to allies within 10 metres.',
    detail: 'Requires a Solar Super. Empowering buffs do not stack.',
    icon: pic("Promethium Spur"),
    color: C.exotic,
    kind: 'toggle',
    classes: ['warlock'],
    radiant: true,
  },
  {
    id: 'rain-of-fire',
    code: 'rof',
    cat: 'empowering',
    sub: "Exotic Armor",
    name: 'Rain of Fire',
    note: 'Fusion/LFR kill grants Radiant',
    info: 'Fusion Rifle and Linear Fusion Rifle kills grant Radiant for 7.5 seconds.',
    detail: 'Radiant affects all weapons, not just Fusions and Linear Fusions. Empowering buffs do not stack.',
    icon: pic("Rain of Fire"),
    color: C.exotic,
    kind: 'toggle',
    classes: ['warlock'],
    radiant: true,
  },
  {
    id: 'sealed-ahamkara',
    code: 'sag',
    cat: 'empowering',
    sub: "Exotic Armor",
    name: 'Sealed Ahamkara Grasps',
    note: '35% Nightmare Fuel',
    info: 'Powered melee and finisher kills grant Nightmare Fuel, a 35% weapon damage buff.',
    detail: 'Empowering buffs do not stack.',
    icon: pic('Sealed Ahamkara Grasps'),
    color: C.exotic,
    kind: 'toggle',
    classes: ['hunter'],
    group: 'empowering',
    bonus: pick(0.35),
  },
  {
    id: 'wormgod-caress',
    code: 'wc',
    cat: 'empowering',
    sub: "Exotic Armor",
    name: 'Wormgod Caress',
    note: 'Weapon damage stacks',
    info: 'Burning Fists grants weapon damage: 20% / 25% / 30% / 35% at x2–x5. x1 grants no bonus.',
    detail: 'Stacks decay over time. Empowering buffs do not stack.',
    icon: pic('Wormgod Caress'),
    color: C.exotic,
    kind: 'stacks',
    classes: ['titan'],
    stacks: { input: { min: 2, max: 5, step: 1, label: 'stacks', prefix: 'x' }, initial: 5 },
    group: 'empowering',
    bonus: (_state, count) => 0.10 + 0.05 * Math.max(2, Math.min(5, Math.round(count))),
  },
  {
    id: 'lumina',
    code: 'lum',
    cat: 'empowering',
    sub: "Exotic Weapons",
    name: 'Lumina',
    note: 'Noble Rounds grant Blessing of the Sky',
    info: 'Noble Rounds fired at allies grant them, and you, Blessing of the Sky: 35% increased damage for 11 seconds.',
    detail: 'Synergises with Boots of the Assembler. This source grants Blessing of the Sky, and that card applies the damage increase.',
    icon: pic('Lumina'),
    color: C.exotic,
    kind: 'toggle',
    blessing: true,
  },
  {
    id: 'fever-and-chill',
    code: 'fac',
    cat: 'empowering',
    sub: "Artifact Perks",
    name: 'Fever and Chill',
    note: 'Solar precision hits grant Radiant',
    info: 'Rapid Solar weapon precision hits grant Radiant for 10 seconds.',
    detail: 'Needs (25% of the magazine + 1) precision hits within 3 seconds. Stasis weapons grant Frost Armor instead. Artifact perk (Implement of Curiosity).',
    icon: pic("Fever and Chill"),
    color: C.amp,
    kind: 'toggle',
    radiant: true,
  },
  {
    id: 'heart-of-the-flame',
    code: 'htf',
    cat: 'empowering',
    sub: "Artifact Perks",
    name: 'Heart of the Flame',
    note: 'Solar Super cast grants allies Radiant',
    info: 'Casting a Solar Super grants Radiant for 10 seconds to allies within 15 metres.',
    detail: 'Artifact perk (Queensfoil Censer). The Super damage bonus is not modelled. Empowering buffs do not stack.',
    icon: pic("Heart of the Flame"),
    color: C.amp,
    kind: 'toggle',
    radiant: true,
  },
  {
    id: 'prismatic-transfer',
    code: 'ptf',
    cat: 'empowering',
    sub: "Artifact Perks",
    name: 'Prismatic Transfer',
    note: 'Super cast buffs a different-element ally',
    info: 'Casting a Super grants allies within 30 metres whose Super element differs 20% increased damage for 10 seconds.',
    detail: "Artifact perk (Hunter's Journal). Cannot be refreshed and does not stack with Radiant or other Empowering buffs.",
    icon: pic('Prismatic Transfer'),
    color: C.amp,
    kind: 'toggle',
    group: 'empowering',
    bonus: pick(0.20),
  },
  {
    id: 'radiant-orbs',
    code: 'ror',
    cat: 'empowering',
    sub: "Artifact Perks",
    name: 'Radiant Orbs',
    note: 'Orb pickup grants Radiant',
    info: 'Picking up an Orb of Power grants Radiant for 10 seconds while a Solar or Prismatic subclass is equipped.',
    detail: 'Artifact perk (Hunter\'s Journal). Empowering buffs do not stack.',
    icon: pic("Radiant Orbs"),
    color: C.amp,
    kind: 'toggle',
    radiant: true,
  },
  {
    id: 'distorted-glyphkeeper',
    code: 'dgk',
    cat: 'empowering',
    sub: "Raid & Location Mods",
    name: 'Distorted Glyphkeeper',
    note: 'Vow raid mod · ARs, LFRs, scouts, snipers',
    info: 'Damaging a Glyphkeeper with a grenade grants 20% / 25% / 35% / 40% / 40% increased weapon damage for 15 seconds with 1–5 mods equipped.',
    detail: 'Affects Auto Rifles, Linear Fusion Rifles, Scout Rifles and Sniper Rifles only. Only active in the Vow of the Disciple raid. Counts as an Empowering buff.',
    icon: pic('Distorted Glyphkeeper'),
    color: C.amp,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4, 5], labels: ['1 mod', '2 mods', '3 mods', '4 mods', '5 mods'], initial: 5, label: 'mods' },
    group: 'empowering',
    bonus: stackPick([0.20, 0.25, 0.35, 0.40, 0.40]),
  },
  {
    id: 'shocked-glyphkeeper',
    code: 'sgk',
    cat: 'empowering',
    sub: "Raid & Location Mods",
    name: 'Shocked Glyphkeeper',
    note: 'Vow raid mod · pulses, sidearms, MGs, SMGs',
    info: 'Damaging a Glyphkeeper with a grenade grants 20% / 25% / 35% / 40% / 40% increased weapon damage for 15 seconds with 1–5 mods equipped.',
    detail: 'Affects Pulse Rifles, Sidearms, Machine Guns and SMGs only. Only active in the Vow of the Disciple raid. Counts as an Empowering buff.',
    icon: pic('Shocked Glyphkeeper'),
    color: C.amp,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4, 5], labels: ['1 mod', '2 mods', '3 mods', '4 mods', '5 mods'], initial: 5, label: 'mods' },
    group: 'empowering',
    bonus: stackPick([0.20, 0.25, 0.35, 0.40, 0.40]),
  },
  {
    id: 'smoldering-glyphkeeper',
    code: 'mgk',
    cat: 'empowering',
    sub: "Raid & Location Mods",
    name: 'Smoldering Glyphkeeper',
    note: 'Vow raid mod · hand cannons, shotguns, GLs, RLs',
    info: 'Damaging a Glyphkeeper with a grenade grants 20% / 25% / 35% / 40% / 40% increased weapon damage for 15 seconds with 1–5 mods equipped.',
    detail: 'Affects Hand Cannons, Shotguns, Grenade Launchers and Rocket Launchers only. Only active in the Vow of the Disciple raid. Counts as an Empowering buff.',
    icon: pic('Smoldering Glyphkeeper'),
    color: C.amp,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4, 5], labels: ['1 mod', '2 mods', '3 mods', '4 mods', '5 mods'], initial: 5, label: 'mods' },
    group: 'empowering',
    bonus: stackPick([0.20, 0.25, 0.35, 0.40, 0.40]),
  },
  {
    id: 'stagnant-glyphkeeper',
    code: 'tgk',
    cat: 'empowering',
    sub: "Raid & Location Mods",
    name: 'Stagnant Glyphkeeper',
    note: 'Vow raid mod · bows, fusions, swords, traces',
    info: 'Damaging a Glyphkeeper with a grenade grants 20% / 25% / 35% / 40% / 40% increased weapon damage for 15 seconds with 1–5 mods equipped.',
    detail: 'Affects Bows, Fusion Rifles, Swords and Trace Rifles only. Only active in the Vow of the Disciple raid. Counts as an Empowering buff.',
    icon: pic('Stagnant Glyphkeeper'),
    color: C.amp,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4, 5], labels: ['1 mod', '2 mods', '3 mods', '4 mods', '5 mods'], initial: 5, label: 'mods' },
    group: 'empowering',
    bonus: stackPick([0.20, 0.25, 0.35, 0.40, 0.40]),
  },
  {
    id: 'umbral-sharpening',
    code: 'ush',
    cat: 'empowering',
    sub: "Raid & Location Mods",
    name: 'Umbral Sharpening',
    note: 'Vow raid mod · Pervading Darkness',
    info: 'While at 4 or more stacks of Pervading Darkness, grants 20% / 25% / 35% / 40% / 40% increased weapon damage with 1–5 mods equipped.',
    detail: 'Applies to all weapons. Only active in the Vow of the Disciple raid. Counts as an Empowering buff.',
    icon: pic('Umbral Sharpening'),
    color: C.amp,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4, 5], labels: ['1 mod', '2 mods', '3 mods', '4 mods', '5 mods'], initial: 5, label: 'mods' },
    group: 'empowering',
    bonus: stackPick([0.20, 0.25, 0.35, 0.40, 0.40]),
  },

  /* Weapon Surges */
  {
    id: 'weapon-surge',
    code: 'wsg',
    cat: 'surges',
    sub: "Effects",
    name: 'Weapon Surge',
    note: '1–3 armor mods · exotics grant x4',
    info: 'Matching-element weapons gain 10% / 17% / 22% increased damage with 1 / 2 / 3 Armor Surge mods. Exotic and artifact sources can grant the x4 25% tier.',
    detail: 'Armor mods, exotic surges and artifact surges share one slot: only the highest same-element surge applies. Activity Surge is separate and stacks. Exotic and artifact providers are listed in their own categories. Select an armor-mod tier or let an active source grant the surge.',
    icon: pic('Weapon Surge'),
    color: C.surge,
    kind: 'stacks',
    stacks: { options: [1, 2, 3], labels: ['1 mod', '2 mods', '3 mods'], initial: 3, label: 'mods' },
    group: 'surge',
    bonus: (state) => surgeBonusFor(surgeTier(state)),
  },
  {
    id: 'ballidorse-wrathweavers',
    code: 'bw',
    cat: 'surges',
    sub: "Exotic Armor",
    classes: ['warlock'],
    name: 'Ballidorse Wrathweavers',
    note: 'Stasis · grants x2 or x4 surge',
    info: 'Frostpulse grants x2 Stasis Weapon Surge. The Winter\'s Wrath heavy attack grants allies x4 for 15 seconds, and the Super ending grants you x4 for 11 seconds.',
    detail: 'Select the trigger you want to model.',
    icon: pic('Ballidorse Wrathweavers'),
    color: C.exotic,
    kind: 'toggle',
    mode: { key: 'trigger', options: ['pulse', 'super'], labels: ['Frostpulse (x2)', "Winter's Wrath (x4)"], initial: 1 },
    surgeGrant: (state) => (modeIs(state, 'ballidorse-wrathweavers', 0) ? 2 : 4),
  },
  {
    id: 'blight-ranger',
    code: 'blr',
    cat: 'surges',
    sub: "Exotic Armor",
    name: 'Blight Ranger',
    classes: ['hunter'],
    note: 'Arc Staff end · grants x4 Arc surge',
    info: 'Ending Arc Staff early grants x4 Arc Weapon Surge for 21 seconds.',
    detail: 'Requires an Arc Staff Super. Only the highest same-element surge applies.',
    icon: pic('Blight Ranger'),
    color: C.exotic,
    kind: 'toggle',
    surgeGrant: 4,
  },
  {
    id: 'doom-fang-pauldron',
    code: 'dfp',
    cat: 'surges',
    sub: "Exotic Armor",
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
    cat: 'surges',
    sub: "Exotic Armor",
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
    id: 'foetracer',
    code: 'foe',
    cat: 'surges',
    sub: "Exotic Armor",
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
    id: 'frost-ee5',
    code: 'fee',
    cat: 'surges',
    sub: "Exotic Armor",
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
    id: 'mantle-of-battle-harmony',
    code: 'mbh',
    cat: 'surges',
    sub: "Exotic Armor",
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
    cat: 'surges',
    sub: "Exotic Armor",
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
    id: 'spirit-of-the-eternal-warrior',
    code: 'sew',
    cat: 'surges',
    sub: "Exotic Armor",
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
    id: 'spirit-of-the-foetracer',
    code: 'sfo',
    cat: 'surges',
    sub: "Exotic Armor",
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
    id: 'precision-equity',
    code: 'peq',
    cat: 'surges',
    sub: "Artifact Perks",
    name: 'Precision Equity',
    note: 'Orb pickup · grants x2 surge, any element',
    info: 'After 10 precision kills a Giga Orb of Power spawns. Picking it up grants x2 Weapon Surge for 11 seconds for any element.',
    detail: 'Artifact perk (Encrypted Data Disk). Does not overwrite a stronger Weapon Surge.',
    icon: pic('Precision Equity'),
    color: C.amp,
    kind: 'toggle',
    surgeGrant: 2,
  },
  {
    id: 'that-fresh-bullets-smell',
    code: 'tfb',
    cat: 'surges',
    sub: "Artifact Perks",
    name: 'That Fresh Bullets Smell',
    note: 'Ammo pickup · grants Kinetic surge',
    info: 'Picking up an ammo brick grants Kinetic Weapon Surge for 10 seconds: x2 from a Special brick, x3 from a Heavy brick.',
    detail: 'Does not overwrite a stronger Weapon Surge.',
    icon: pic('That Fresh Bullets Smell'),
    color: C.amp,
    kind: 'toggle',
    mode: { key: 'ammo', options: ['special', 'heavy'], labels: ['Special brick (x2)', 'Heavy brick (x3)'], initial: 0 },
    surgeGrant: (state) => (modeIs(state, 'that-fresh-bullets-smell', 1) ? 3 : 2),
  },
  {
    id: 'void-weapon-channeling',
    code: 'vwc',
    cat: 'surges',
    sub: "Artifact Perks",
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

  /* Amplification Modifiers */
  {
    id: 'kinetic-intrinsic',
    code: 'kin',
    cat: 'amplification',
    sub: "Effects",
    name: 'Kinetic Intrinsic',
    note: 'Extra base damage on kinetic ammo',
    info: 'Kinetic Primary weapons deal 10% more damage and Kinetic Special weapons 15% more against non-boss combatants. Bosses do not take the bonus.',
    detail: 'Applies to Minors, Majors, Champions/Minibosses, shields and most vehicles. There are no Kinetic Heavy weapons.',
    icon: pic('Kinetic'),
    mono: true,
    color: C.kinetic,
    kind: 'toggle',
    mode: { key: 'ammo', options: ['primary', 'special'], labels: ['Primary (+10%)', 'Special (+15%)'], initial: 0 },
    targets: NO_BOSS,
    bonus: (state, _count, target) => {
      if (target === 'construct' && constructId(state) !== 'vehicle') return 0;
      return modeIs(state, 'kinetic-intrinsic', 1) ? 0.15 : 0.10;
    },
  },
  {
    id: 'shield-damage-type',
    code: 'sdt',
    cat: 'amplification',
    sub: "Effects",
    name: 'Shield damage type',
    note: 'Elemental damage vs combatant shields',
    info: 'Against combatant shields, elemental damage deals 100% more than Kinetic, and matching-element damage deals 200% more than Kinetic (50% more than a non-matching element).',
    detail: 'This is separate from weapon damage buffs. Use it to compare shield damage. It never applies to health or constructs.',
    icon: pic('Shielded Foes'),
    mono: true,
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
  {
    id: 'weapons-stat',
    code: 'ws',
    cat: 'amplification',
    sub: "Effects",
    name: 'Weapons Stat',
    note: 'Character stat weapon damage bonus',
    info: 'Weapons Stat adds weapon damage against combatants. Primary/Special weapons gain +0.15% per point, Heavy weapons +0.10% per point. Points 0–100 apply to Minors and Majors, and points 101–200 apply to Bosses only.',
    detail: 'At 200 stat a Primary/Special weapon has +15% against Bosses. The first 100 points give +15% against Minors/Majors and the second 100 add nothing there. Champions/Minibosses, shields and constructs receive no Weapons Stat bonus.',
    icon: pic('Weapons Stat'),
    mono: true,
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
      const rate = modeIs(state, 'weapons-stat', 1) ? 0.001 : 0.0015;
      if (target === 'minor' || target === 'major') return rate * Math.min(stat, 100);
      if (target === 'boss') return rate * Math.max(0, stat - 100);
      return 0;
    },
  },
  {
    id: 'actium-war-rig',
    code: 'awr',
    cat: 'amplification',
    sub: "Exotic Armor",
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
    id: 'knucklehead-radar',
    code: 'khr',
    cat: 'amplification',
    sub: "Exotic Armor",
    classes: ['hunter'],
    name: 'Knucklehead Radar',
    note: 'Marked low-health targets',
    info: 'Damaging a combatant marks it for 3 seconds. While a marked target is below 30% health, you deal 1% more damage for each point of health below 30%, up to 30%.',
    detail: "Select the target's remaining health: at 10% health the bonus is +20%. Shields do not count as health, so the bonus never applies to Combatant Shields.",
    icon: pic('Knucklehead Radar'),
    color: C.exotic,
    kind: 'stacks',
    stacks: { options: [20, 10, 5, 1], labels: ['20%', '10%', '5%', '1%'], initial: 10, label: 'target HP' },
    targets: ['boss', 'minor', 'major', 'champion', 'construct'],
    bonus: (_state, count) => 0.01 * Math.max(0, 30 - Math.min(30, Number(count) || 0)),
  },
  {
    id: 'mask-of-bakris',
    code: 'mob',
    cat: 'amplification',
    sub: "Exotic Armor",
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
    id: 'mask-of-bakris-stasis',
    code: 'mbs',
    cat: 'amplification',
    sub: "Exotic Armor",
    classes: ['hunter'],
    name: 'Mask of Bakris (Stasis Debuff)',
    note: 'Slowed or frozen targets',
    info: 'Light Shift also grants 10% increased weapon damage against Stasis-debuffed combatants, including slowed and frozen targets.',
    detail: 'Any Stasis slow, freeze or other Stasis debuff counts. Stacks with all other buff sources, including the Light Shift stacks themselves.',
    icon: pic('Mask of Bakris'),
    color: C.exotic,
    kind: 'toggle',
    bonus: pick(0.10),
  },
  {
    id: 'path-of-burning-steps',
    code: 'pbs',
    cat: 'amplification',
    sub: "Exotic Armor",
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
    id: 'sanguine-alchemy-mark',
    code: 'sam',
    cat: 'amplification',
    sub: "Exotic Armor",
    classes: ['warlock'],
    name: 'Sanguine Alchemy (Mark)',
    note: 'Rift mark · personal damage',
    info: 'While in a Rift or Well of Radiance, damaging a combatant marks it for 5 seconds; you deal 10% more damage to marked targets.',
    detail: 'The mark is personal and stacks with everything, but it does not help teammates. It is separate from the x4 Super-matching Weapon Surge that Sanguine Alchemy also grants.',
    icon: pic('Sanguine Alchemy'),
    color: C.exotic,
    kind: 'toggle',
    bonus: pick(0.10),
  },
  {
    id: 'sect-of-force',
    code: 'sof2',
    cat: 'amplification',
    sub: "Exotic Armor",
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

  /* Armor sets */
  {
    id: 'primary-honing',
    code: 'ph',
    cat: 'amplification',
    sub: "Armor Sets",
    armorSet: 'iron-battalion',
    setPieces: 2,
    name: 'Iron Battalion 2 pcs',
    note: 'Primary ammo vs non-boss · Weapons Stat',
    info: 'Primary ammo weapons deal increased damage to non-boss combatants based on your Weapons Stat: 0.6% at 20, 3% at 100, 4.75% at 120, 6.6% at 140, 8.35% at 160, 10.2% at 180 and 12% at 200.',
    detail: 'Reads the Weapons Stat card. Primary ammo weapons only, and only against non-boss combatants. The same bonus also grants 0.9× handling and reload durations for Primary weapons. Iron Banner set.',
    icon: pic('Primary Honing'),
    color: C.set,
    kind: 'toggle',
    targets: NO_BOSS,
    bonus: (state) => primaryHoning(Number(state['weapons-stat']) || 0),
  },
  {
    id: 'down-the-line',
    code: 'dtl',
    cat: 'amplification',
    sub: "Armor Sets",
    armorSet: 'pantheos-resplendent',
    setPieces: 4,
    name: 'Pantheos Resplendent 4 pcs',
    note: 'Miniboss+ hits · 15% vs Minors and Majors',
    info: 'Sustained damage on Minibosses, Champions and Bosses raises your weapon damage against Rank-and-File and Elite combatants by 15%. Killing either kind consumes a stack.',
    detail: 'Gains a stack per second up to 10, but the damage bonus is the same at any stack count, so the card is a toggle. Bosses, Champions/Minibosses, shields and constructs do not take the bonus. Pantheon raid set.',
    icon: pic('Down the Line'),
    color: C.set,
    kind: 'toggle',
    targets: ['minor', 'major'],
    bonus: pick(0.15),
  },
  {
    id: 'stable-resonance',
    code: 'sr',
    cat: 'amplification',
    sub: "Armor Sets",
    armorSet: 'promised',
    setPieces: 2,
    name: 'Promised 2 pcs',
    note: 'Elite+ kill · 7% weapon damage (12.5 s)',
    info: 'Defeating a powerful combatant grants Stable Resonance: 7% increased weapon damage for 12.5 seconds.',
    detail: 'The buff also grants Resist x2 (25% damage resist), which this calculator does not model. The damage bonus applies to every target. Salvation\'s Edge raid set.',
    icon: pic('Stable Resonance'),
    color: C.set,
    kind: 'toggle',
    bonus: pick(0.07),
  },
  {
    id: 'blade-focus',
    code: 'bf',
    cat: 'amplification',
    sub: "Armor Sets",
    armorSet: 'sage-protector',
    setPieces: 4,
    name: 'Sage Protector 4 pcs',
    note: 'Sword hits after guarding · 10% Sword damage',
    info: 'Guarding with a Sword for 1.25 seconds readies Blade Focus. The next Sword hit consumes it to grant 10% increased Sword damage and 120% increased lunge distance for 7 seconds.',
    detail: 'Swords only. Removed when you guard again or stow the sword. Equilibrium dungeon set.',
    icon: pic('Blade Focus'),
    color: C.set,
    kind: 'toggle',
    bonus: pick(0.10),
  },
  {
    id: 'augmented-armaments',
    code: 'aam',
    cat: 'amplification',
    sub: "Armor Sets",
    armorSet: 'spacewalk',
    setPieces: 2,
    name: 'Spacewalk 2 pcs',
    note: 'Primary ammo vs Disoriented combatants',
    info: 'Primary ammo weapons deal 15% increased damage to Disoriented combatants.',
    detail: 'Disorient must come from another effect; Arc Blind does not count. A Disorient lasts about 2.7 seconds outside the animation. Spacewalk, the Vesper\'s Host dungeon set.',
    icon: pic('Augmented Armaments'),
    color: C.set,
    kind: 'toggle',
    bonus: pick(0.15),
  },
  {
    id: 'wrecker',
    code: 'wr',
    cat: 'amplification',
    sub: "Armor Sets",
    armorSet: 'techsec',
    setPieces: 2,
    name: 'Techsec 2 pcs',
    note: 'Kinetic vs shields and constructs',
    info: 'Kinetic damage deals 200% more to combatant shields and overshields, and 15% more to constructs.',
    detail: 'Kinetic damage only, including unpowered and Glaive melee. Health bars take no bonus. Techsec, a Lost Sectors set.',
    icon: pic('Wrecker'),
    color: C.set,
    kind: 'toggle',
    targets: ['shield', 'construct'],
    bonus: (_state, _count, target) => (target === 'shield' ? 2 : 0.15),
  },
  {
    id: 'high-noon',
    code: 'hn',
    cat: 'amplification',
    sub: "Armor Sets",
    armorSet: 'tm-custom',
    setPieces: 4,
    name: 'TM Custom 4 pcs',
    note: 'Readying a weapon · weakspot damage (4 s)',
    info: 'Readying a weapon grants 7% increased weakspot damage against combatants for 4 seconds. Tex Balanced Stock weapons and Tex Mechanica exotics receive 15% instead.',
    detail: 'Precision hits only, and it does not work on a Divinity bubble. Tex Mechanica: Dead Man\'s Tale, Huckleberry, The Last Word, Tarrabah, Chaperone and Prospector. Spire of the Watcher dungeon set.',
    icon: pic('High Noon'),
    color: C.set,
    kind: 'toggle',
    mode: { key: 'weapon', options: ['standard', 'tex'], labels: ['Standard (+7%)', 'Tex Balanced Stock (+15%)'], initial: 0 },
    bonus: (state) => (modeIs(state, 'high-noon', 1) ? 0.15 : 0.07),
  },
  {
    id: 'field-expertise',
    code: 'fe',
    cat: 'amplification',
    sub: "Armor Sets",
    armorSet: 'wildwood',
    setPieces: 4,
    name: 'Wildwood 4 pcs',
    note: 'Precision-kill stacks · non-boss damage',
    info: 'Precision final blows grant a stack of Field Expertise for 15 seconds, up to 5: 3.5% / 7% / 8% / 9% / 10% increased damage against non-boss combatants.',
    detail: 'A non-precision weapon kill removes every stack. Also grants +30 reload speed and +5 aim assist. EDZ destination set.',
    icon: pic('Field Expertise'),
    color: C.set,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4, 5], labels: ['x1', 'x2', 'x3', 'x4', 'x5'], initial: 1, label: 'stacks' },
    targets: NO_BOSS,
    bonus: stackPick([0.035, 0.07, 0.08, 0.09, 0.10]),
  },
  {
    id: 'remote-shield',
    code: 'rs',
    cat: 'amplification',
    sub: "Exotic Weapons",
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
    id: 'skyburners-oath',
    code: 'sko',
    cat: 'amplification',
    sub: "Exotic Weapons",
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
    id: 'slayers-fang',
    code: 'sf',
    cat: 'amplification',
    sub: "Exotic Weapons",
    name: "Slayer's Fang",
    note: 'Nightsworn Sight vs Fallen and Scorn',
    info: 'While Nightsworn Sight is active, deals 10% increased damage against Fallen and Scorn combatants. Nightsworn Sight also grants +15% precision damage.',
    detail: 'Nightsworn Sight lasts 7 seconds after a kill or Void Breach pickup. The 15% precision damage is not modelled separately here.',
    icon: pic("Slayer's Fang"),
    color: C.exotic,
    kind: 'toggle',
    bonus: pick(0.10),
  },
  {
    id: 'the-navigator',
    code: 'nav',
    cat: 'amplification',
    sub: "Exotic Weapons",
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
    id: 'vexcalibur',
    code: 'vex',
    cat: 'amplification',
    sub: "Exotic Weapons",
    name: 'Vexcalibur',
    note: '25% vs Vex',
    info: 'Deals 25% increased damage against Vex combatants.',
    detail: 'Exotic Glaive intrinsic. Faction-specific, applies to any rank of that faction.',
    icon: pic('Vexcalibur'),
    color: C.exotic,
    kind: 'toggle',
    classes: ['titan'],
    bonus: pick(0.25),
  },
  {
    id: 'arc-compounding',
    code: 'arc',
    cat: 'amplification',
    sub: "Artifact Perks",
    name: 'Arc Compounding',
    note: 'Vs Arc-blinded targets',
    info: 'Arc sources deal 15% increased damage to targets afflicted by Arc Blind.',
    detail: 'Only Arc Blind triggers it. Disorient does not.',
    icon: pic('Arc Compounding'),
    color: C.amp,
    kind: 'toggle',
    bonus: pick(0.15),
  },
  {
    id: 'argent-blade',
    code: 'agb',
    cat: 'amplification',
    sub: "Artifact Perks",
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
    cat: 'amplification',
    sub: "Artifact Perks",
    name: 'Argent Ordnance',
    note: 'Rocket damage with Armor Charge',
    info: 'Firing a Rocket Launcher with Armor Charge grants 15% increased damage for 4.5 seconds.',
    detail: 'Rocket Launchers only. More stacks are not consumed while active.',
    icon: pic('Argent Ordnance'),
    color: C.amp,
    kind: 'toggle',
    bonus: pick(0.15),
  },
  {
    id: 'argent-quiver',
    code: 'agq',
    cat: 'amplification',
    sub: "Artifact Perks",
    name: 'Argent Quiver',
    note: 'Bow damage with Armor Charge',
    info: 'Reloading a bow with Armor Charge grants 35% increased damage on Primaries or 25% on Heavies.',
    detail: 'Bows only.',
    icon: pic('Argent Quiver'),
    color: C.amp,
    kind: 'toggle',
    mode: { key: 'weapon', options: ['primary', 'heavy'], labels: ['Primary (+35%)', 'Heavy (+25%)'], initial: 0 },
    bonus: (state) => (modeIs(state, 'argent-quiver', 1) ? 0.25 : 0.35),
  },
  {
    id: 'combination-argent-blade',
    code: 'cab',
    cat: 'amplification',
    sub: "Artifact Perks",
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
    cat: 'amplification',
    sub: "Artifact Perks",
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
    id: 'expanding-abyss',
    code: 'ea',
    cat: 'amplification',
    sub: "Artifact Perks",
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
    id: 'harsh-refraction',
    code: 'href',
    cat: 'amplification',
    sub: "Artifact Perks",
    name: 'Harsh Refraction',
    note: 'Trace Rifle vs element debuffs',
    info: 'Trace Rifles deal 50% increased damage to combatants with a matching elemental debuff. Exotics receive 35%, and Microcosm receives 20% against any elemental debuff.',
    detail: '4-second window. Element debuffs: Blind/Jolt, Scorch, Suppress/Volatile/Weaken, Slow/Freeze, Sever/Suspend/Unravel.',
    icon: pic('Harsh Refraction'),
    color: C.amp,
    kind: 'toggle',
    mode: { key: 'weapon', options: ['legendary', 'exotic', 'microcosm'], labels: ['Legendary (+50%)', 'Exotic (+35%)', 'Microcosm (+20%)'], initial: 0 },
    bonus: (state) => {
      const mode = Math.max(0, Math.min(2, Math.round(modeAt(state, 'harsh-refraction'))));
      return [0.50, 0.35, 0.20][mode];
    },
  },
  {
    id: 'snipers-mediation',
    code: 'sm',
    cat: 'amplification',
    sub: "Artifact Perks",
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
    cat: 'amplification',
    sub: "Artifact Perks",
    name: 'Solo Operative',
    note: 'Solo precision-kill stacks',
    info: 'While solo, precision kills grant 1.2% increased damage per stack, up to 30% at 25 stacks.',
    detail: 'Stacks up to infinity in game. This card caps at the listed 25× example.',
    icon: pic('Solo Operative'),
    color: C.amp,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 25, step: 1, label: 'stacks', prefix: 'x' }, initial: 25 },
    bonus: (_state, count) => 0.012 * Math.max(0, Math.min(25, Math.round(count))),
  },
  {
    id: 'targeting-autoloader',
    code: 'tal',
    cat: 'amplification',
    sub: "Artifact Perks",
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
    cat: 'amplification',
    sub: "Artifact Perks",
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
      if (!modeIs(state, 'torch', 1)) return 0.05;
      return target === 'construct' ? 0.20 : 0;
    },
  },
  {
    id: 'cabal-extinguisher',
    code: 'cex',
    cat: 'amplification',
    sub: "Raid & Location Mods",
    name: 'Cabal Extinguisher',
    note: 'Root of Nightmares · vs Cabal',
    info: 'When an ally gains Flux of Darkness or Field of Light, grants 6% / 12% / 18% / 24% / 30% increased weapon damage against Cabal for 20 seconds with 1–5 mods.',
    detail: 'Only active in the Root of Nightmares raid.',
    icon: pic('Cabal Extinguisher'),
    color: C.amp,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4, 5], labels: ['1 mod', '2 mods', '3 mods', '4 mods', '5 mods'], initial: 5, label: 'mods' },
    bonus: stackPick([0.06, 0.12, 0.18, 0.24, 0.30]),
  },
  {
    id: 'focused-light',
    code: 'flt',
    cat: 'amplification',
    sub: "Raid & Location Mods",
    name: 'Focused Light',
    note: 'Root of Nightmares · per mod',
    info: 'On obtaining Field of Light, grants 4% / 8% / 12% / 16% / 20% increased weapon damage for 20 seconds with 1–5 mods.',
    detail: 'Only active in the Root of Nightmares raid. Also grants Resilience.',
    icon: pic('Focused Light'),
    color: C.amp,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4, 5], labels: ['1 mod', '2 mods', '3 mods', '4 mods', '5 mods'], initial: 5, label: 'mods' },
    bonus: stackPick([0.04, 0.08, 0.12, 0.16, 0.20]),
  },
  {
    id: 'herd-thinner',
    code: 'hdt',
    cat: 'amplification',
    sub: "Raid & Location Mods",
    name: 'Herd Thinner',
    note: 'Deep Stone Crypt · per mod',
    info: 'Grants 5% / 10% / 15% / 20% / 25% increased weapon damage to Rank-and-File and Elite combatants with 1–5 mods.',
    detail: 'Only active in the Deep Stone Crypt raid, and only against non-powerful combatants.',
    icon: pic('Herd Thinner'),
    color: C.amp,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4, 5], labels: ['1 mod', '2 mods', '3 mods', '4 mods', '5 mods'], initial: 5, label: 'mods' },
    targets: ['minor', 'major'],
    bonus: stackPick([0.05, 0.10, 0.15, 0.20, 0.25]),
  },
  {
    id: 'nightmare-breaker',
    code: 'nmb',
    cat: 'amplification',
    sub: "Raid & Location Mods",
    name: 'Nightmare Breaker',
    note: 'Nightmare Hunts · boss shields',
    info: 'Grants 66% increased weapon damage against Solar shields created by Nightmare Hunt bosses.',
    detail: 'Only affects the shields those bosses create. Does not stack with other mods granting the same benefit.',
    icon: pic('Nightmare Breaker'),
    color: C.amp,
    kind: 'toggle',
    targets: SHIELDS_ONLY,
    bonus: pick(0.66),
  },
  {
    id: 'relay-defender',
    code: 'rld',
    cat: 'amplification',
    sub: "Raid & Location Mods",
    name: 'Relay Defender',
    note: 'Garden of Salvation · per mod',
    info: 'Within 5 metres of an active Vex Relay, each mod grants 5% increased weapon damage, up to 25% with 5 mods.',
    detail: 'Only active in the Garden of Salvation raid. Stacks additively with itself.',
    icon: pic('Relay Defender'),
    color: C.amp,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4, 5], labels: ['1 mod', '2 mods', '3 mods', '4 mods', '5 mods'], initial: 5, label: 'mods' },
    bonus: stackPick([0.05, 0.10, 0.15, 0.20, 0.25]),
  },
  {
    id: 'riven-curse',
    code: 'rvn',
    cat: 'amplification',
    sub: "Raid & Location Mods",
    name: "Riven's Curse",
    note: 'Dreaming City · per mod, additive',
    info: 'Each mod grants 5% increased damage in the Dreaming City, stacking additively to 25% with 5 mods.',
    detail: 'Innate to Dreaming City armour. Also increases the damage you take. Stacks additively with itself.',
    icon: pic("Riven's Curse"),
    color: C.amp,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4, 5], labels: ['1 mod', '2 mods', '3 mods', '4 mods', '5 mods'], initial: 5, label: 'mods' },
    bonus: stackPick([0.05, 0.10, 0.15, 0.20, 0.25]),
  },
  {
    id: 'superstructure-defender',
    code: 'sud',
    cat: 'amplification',
    sub: "Raid & Location Mods",
    name: 'Superstructure Defender',
    note: 'Vault of Glass · 30% mark',
    info: 'Standing on a sync plate or near a conflux, weapon hits have a high chance to mark powerful Vex so they take 30% more damage.',
    detail: 'Only active in the Vault of Glass raid. The mark is its own debuff and stacks with Global Debuffs.',
    icon: pic('Superstructure Defender'),
    color: C.amp,
    kind: 'toggle',
    bonus: pick(0.30),
  },
  {
    id: 'transcendent-blessing',
    code: 'trb',
    cat: 'amplification',
    sub: "Raid & Location Mods",
    name: 'Transcendent Blessing',
    note: 'Dreaming City · per mod',
    info: 'Each mod grants 5% increased damage to all targets in the Dreaming City, up to 25% with 5 mods.',
    detail: 'Consumable Dreaming City mod. Replacing it removes the bonus. Stacks additively with itself.',
    icon: pic('Transcendent Blessing'),
    color: C.amp,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4, 5], labels: ['1 mod', '2 mods', '3 mods', '4 mods', '5 mods'], initial: 5, label: 'mods' },
    bonus: stackPick([0.05, 0.10, 0.15, 0.20, 0.25]),
  },
  {
    id: 'will-of-light',
    code: 'wol2',
    cat: 'amplification',
    sub: "Raid & Location Mods",
    name: 'Will of Light',
    note: "King's Fall · matching element",
    info: 'Weapons matching the mod element deal 10% / 20% / 30% / 40% / 50% increased damage to non-boss Taken with 1–5 mods.',
    detail: "Only active in the King's Fall raid, and only against non-boss Taken.",
    icon: pic('Will of Light (Kinetic)'),
    color: C.amp,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4, 5], labels: ['1 mod', '2 mods', '3 mods', '4 mods', '5 mods'], initial: 5, label: 'mods' },
    targets: ['minor', 'major', 'champion'],
    bonus: stackPick([0.10, 0.20, 0.30, 0.40, 0.50]),
  },

  /* Exotics Intrinsics */
  {
    id: 'fortunes-favor',
    code: 'fav',
    cat: 'intrinsics',
    sub: "Exotic Armor",
    classes: ['hunter'],
    name: "Fortune's Favor",
    note: 'Overshield weapon damage',
    info: 'While any Overshield is active, weapons deal 15% increased damage to combatants, or 20% with Heat-based weapons.',
    detail: 'Kismet fills a Void Overshield while at full health or after 4.5 seconds without taking damage. The bonus stacks with Empowering buffs.',
    icon: pic("Fortune's Favor"),
    color: C.exotic,
    kind: 'toggle',
    mode: { key: 'weapon', options: ['standard', 'heat'], labels: ['Other weapons (15%)', 'Heat-based weapons (20%)'], initial: 0 },
    bonus: (state) => (modeIs(state, 'fortunes-favor', 1) ? 0.20 : 0.15),
  },
  {
    id: 'lucky-pants',
    code: 'lp',
    cat: 'intrinsics',
    sub: "Exotic Armor",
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
    id: 'mechaneers-tricksleeves',
    code: 'mt',
    cat: 'intrinsics',
    sub: "Exotic Armor",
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
    id: 'oathkeeper',
    code: 'ok',
    cat: 'intrinsics',
    sub: "Exotic Armor",
    classes: ['hunter'],
    name: 'Oathkeeper',
    note: 'Bows only · damage ramp',
    info: 'While a fully drawn Bow shot is held, its damage increases by 37.5% every 0.5 seconds, up to 200%. Applies to Bows only.',
    detail: "Only the initial impact damage rises: Broadhead, poison, Stasis Crystals and Dragonfly or Explosive Head are unaffected. Leviathan's Breath gains nothing, and holding past 4 seconds drops the bonus.",
    icon: pic('Oathkeeper'),
    color: C.exotic,
    kind: 'stacks',
    stacks: { options: [0.5, 1, 1.5, 2, 2.5, 3], labels: ['0.5s', '1s', '1.5s', '2s', '2.5s', '3s'], initial: 3, label: 'hold' },
    bonus: (_state, count) => Math.min(2, 0.75 * Math.max(0, Number(count) || 0)),
  },
  {
    id: 'peacekeepers',
    code: 'pk',
    cat: 'intrinsics',
    sub: "Exotic Armor",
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

  /* Weapon Perks */
  {
    id: 'adagio',
    code: 'ada',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Adagio',
    note: 'Slower, harder-hitting shots',
    info: 'A weapon kill grants 30% increased damage (27% on Hand Cannons) for 7 seconds.',
    detail: 'Also slows the refire/charge/draw rate. Removed on stow.',
    icon: pic('Adagio'),
    color: C.perk,
    kind: 'toggle',
    mode: { key: 'weapon', options: ['other', 'hc'], labels: ['Other weapons (+30%)', 'Hand Cannon (+27%)'], initial: 0 },
    bonus: (state) => (modeIs(state, 'adagio', 1) ? 0.27 : 0.30),
  },
  {
    id: 'adaptive-munitions',
    code: 'adm',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Adaptive Munitions',
    note: 'Shield damage ramp',
    info: 'Hits on Barrier or non-matching elemental shields ramp damage: 14% per hit up to 70% for Auto/Machine Gun/Pulse/Trace, 30.8% per hit up to 61.6% for Linear Fusions, 35% per hit up to 70% for Bows/Glaives/Hand Cannons/Scouts.',
    detail: 'The buff resets on a matching shield or unshielded hit. Select the number of shield hits.',
    icon: pic('Adaptive Munitions'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 5, step: 1, label: 'hits' }, initial: 5 },
    mode: { key: 'frame', options: ['rapid', 'lfr', 'precise'], labels: ['Auto/MG/Pulse/Trace (+14%/hit)', 'Linear Fusion (+30.8%/hit)', 'Bow/HC/Scout/Glaive (+35%/hit)'], initial: 0 },
    targets: SHIELDS_ONLY,
    bonus: (state, count) => {
      const hits = Math.max(1, Math.min(5, Math.round(count)));
      const mode = Math.max(0, Math.min(2, Math.round(modeAt(state, 'adaptive-munitions'))));
      if (mode === 1) return Math.min(0.616, 0.308 * hits);
      if (mode === 2) return Math.min(0.70, 0.35 * hits);
      return Math.min(0.70, 0.14 * hits);
    },
  },
  {
    id: 'adrenaline-junkie',
    code: 'aj',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Adrenaline Junkie',
    note: 'Weapon and grenade kills',
    info: 'Weapon or grenade kills grant 6.7% / 13.3% / 20% / 26.6% / 33.3% increased damage at x1–x5.',
    detail: 'Grenade kills grant 5 stacks. Persists through stow.',
    icon: pic('Adrenaline Junkie'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 5, step: 1, label: 'stacks', prefix: 'x' }, initial: 5 },
    bonus: stackPick([0.067, 0.133, 0.20, 0.266, 0.333]),
  },
  {
    id: 'aggregate-charge',
    code: 'ac',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Aggregate Charge',
    note: 'Vs elementally debuffed combatants',
    info: 'Deals 10% / 20% / 30% increased damage against combatants carrying 1 / 2 / 3 unique elemental debuffs.',
    detail: 'Unique debuffs: Blind/Jolt, Scorch/Ignition, Suppression/Volatile/Weaken, Slow/Freeze/Shatter, Sever/Suspend/Unravel.',
    icon: pic('Aggregate Charge'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 3, step: 1, label: 'debuffs', prefix: 'x' }, initial: 1 },
    bonus: (_state, count, _target, enhanced) => (enhanced ? 0.11 : 0.10) * Math.max(0, Math.min(3, Math.round(count))),
  },
  {
    id: 'all-star',
    code: 'as',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'All-Star',
    note: 'Ammo brick damage window',
    info: 'Picking up an ammo brick grants 35% increased damage, +100 reload and faster reload for 6 seconds.',
    detail: 'Kinetic synthesis or special bricks extend it. Heavy bricks grant 8 seconds.',
    icon: pic('All-Star'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.35),
  },
  {
    id: 'armor-piercing-rounds',
    code: 'apr',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Armor-Piercing Rounds',
    note: 'Shield damage',
    info: 'Deals 5% increased damage against combatant elemental shields and Barrier Champion shields.',
    detail: 'Bullets also overpenetrate one combatant. Also grants range.',
    icon: pic('Armor-Piercing Rounds'),
    color: C.perk,
    kind: 'toggle',
    targets: SHIELDS_ONLY,
    bonus: pick(0.05),
  },
  {
    id: 'assassins-blade',
    code: 'ab',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'bait-and-switch',
    code: 'bs',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Bait and Switch',
    note: 'Hit with all three weapons',
    info: 'Dealing damage with each equipped weapon within 7 seconds grants 30% increased damage for 11 seconds.',
    detail: 'Cannot be refreshed until it expires. Persists through stow.',
    icon: pic('Bait and Switch'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.30),
  },
  {
    id: 'binary-orbit',
    code: 'bo',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'bipod',
    code: 'bpd',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Bipod',
    note: 'Bigger magazine, less damage',
    info: 'Increases magazine capacity by 1 and reserves by 5, but deals 25% less damage. The penalty also applies to Wolfpack Rounds and Cluster Bombs.',
    detail: 'The only damage penalty here: it multiplies the total by 0.75. Also reduces blast radius and reload speed.',
    icon: pic('Bipod'),
    color: C.perk,
    kind: 'toggle',
    penalty: true,
    bonus: pick(-0.25),
  },
  {
    id: 'blunt-execution-rounds',
    code: 'ber',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'box-breathing',
    code: 'bb',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Box Breathing',
    note: 'ADS precision window',
    info: 'After 1.5 seconds of ADS without firing, the next shot deals 40% increased weakspot damage. Heavy Sniper Rifles and Glaives receive 30%.',
    detail: 'Precision hits only. Does not work on a Divinity bubble.',
    icon: pic('Box Breathing'),
    color: C.perk,
    kind: 'toggle',
    mode: { key: 'weapon', options: ['other', 'heavy'], labels: ['Other weapons (+40%)', 'Heavy Sniper / Glaive (+30%)'], initial: 0 },
    bonus: (state) => (modeIs(state, 'box-breathing', 1) ? 0.30 : 0.40),
  },
  {
    id: 'chaos-reshaped',
    code: 'cr',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Chaos Reshaped',
    note: 'Sustained combat damage',
    info: 'After maintaining combat for 12 seconds, chaos reshaped x1 grants 20% increased damage, and x2 grants 35% and a healing effect.',
    detail: 'Dealing or receiving damage refreshes the buff. Stacks persist through stow.',
    icon: pic('Chaos Reshaped'),
    color: C.perk,
    kind: 'stacks',
    stacks: { options: [1, 2], labels: ['x1', 'x2'], initial: 1, label: 'stacks' },
    bonus: stackPick([0.20, 0.35]),
  },
  {
    id: 'circle-of-life',
    code: 'col',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'close-to-melee',
    code: 'ctm',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'collective-action',
    code: 'ca',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Collective Action',
    note: 'Elemental pickup window',
    info: 'Picking up an elemental pickup grants 30% increased damage for a pickup-based duration.',
    detail: 'Enhanced: 33%. Firesprites and Void Breaches add 8 seconds. Other pickups add 4 seconds, up to 16 seconds.',
    icon: pic('Collective Action'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.30, 0.33),
  },
  {
    id: 'controlled-burst',
    code: 'cb',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'counterattack',
    code: 'cnt',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'deconstruct',
    code: 'dec',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'desperate-measures',
    code: 'dm',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Desperate Measures',
    note: 'Kills and ability kills',
    info: 'Weapon kills grant x1 (10%). Grenade or melee kills grant x2 (20%), and another ability kill while x2 is active grants x3 (30%).',
    detail: 'Weapon kills refresh the duration. Persists through stow.',
    icon: pic('Desperate Measures'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 3, step: 1, label: 'stacks', prefix: 'x' }, initial: 1 },
    bonus: (_state, count) => 0.10 * Math.max(0, Math.min(3, Math.round(count))),
  },
  {
    id: 'disruption-break',
    code: 'dsb',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Disruption Break',
    note: 'Kinetic vulnerability after a shield break',
    info: 'Breaking an elemental, Barrier or combatant shield makes the target take 50% more Kinetic damage for 5 seconds.',
    detail: 'Stacks with all other buffs and debuffs, and with itself. Does not affect Stasis or Strand damage.',
    icon: pic('Disruption Break'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.50),
  },
  {
    id: 'elemental-honing',
    code: 'eh',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Elemental Honing',
    note: 'Elemental vs kinetic alignment',
    info: 'Each unique element used grants a stack. Elemental weapon damage rises from 2.5% to 35%, and kinetic weapon damage rises from 10% to 40% at x1–x5.',
    detail: 'Kinetic damage does not trigger the buff. Stacks persist through stow.',
    icon: pic('Elemental Honing'),
    color: C.perk,
    kind: 'stacks',
    stacks: { options: [1, 2, 3, 4, 5], labels: ['x1', 'x2', 'x3', 'x4', 'x5'], initial: 1, label: 'elements' },
    mode: { key: 'weapon', options: ['elemental', 'kinetic'], labels: ['Elemental weapon', 'Kinetic weapon'], initial: 0 },
    bonus: (state, count) => {
      const index = Math.max(0, Math.min(4, Math.round(count) - 1));
      const kinetic = modeIs(state, 'elemental-honing', 1);
      const values = kinetic
        ? [0.10, 0.20, 0.30, 0.35, 0.40]
        : [0.025, 0.10, 0.20, 0.30, 0.35];
      return values[index] ?? 0;
    },
  },
  {
    id: 'en-garde',
    code: 'eg',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'explosive-head',
    code: 'exh',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Explosive Head',
    note: 'Bow explosive damage',
    info: 'Splits 50% of the bow\'s bodyshot damage into an explosive payload that deals 30% more, raising bodyshot damage by about 15%.',
    detail: 'The card shows the bodyshot increase. On precision hits the gain is smaller because the payload cannot crit.',
    icon: pic('Explosive Head'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.15),
  },
  {
    id: 'explosive-light',
    code: 'el',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Explosive Light',
    note: 'Orb-charged explosive damage',
    info: 'Firing consumes a stack. Grenade Launchers receive 60% increased explosive damage, and Rocket Launchers receive 25% increased impact and explosive damage.',
    detail: 'Does not increase Wolfpack Rounds. Stacks are lost on death.',
    icon: pic('Explosive Light'),
    color: C.perk,
    kind: 'toggle',
    mode: { key: 'weapon', options: ['gl', 'rl'], labels: ['Grenade Launcher (+60%)', 'Rocket Launcher (+25%)'], initial: 1 },
    bonus: (state) => (modeIs(state, 'explosive-light', 0) ? 0.60 : 0.25),
  },
  {
    id: 'explosive-payload',
    code: 'ep',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Explosive Payload',
    note: 'Bodyshot damage increase',
    info: '50% of non-precision impact damage becomes explosive. Overall bodyshot damage rises by 15% of the weapon\'s bodyshot damage. The precision increase is 15% divided by the precision multiplier.',
    detail: 'Bodyshot damage is unchanged, and precision damage stays roughly the same. The card shows the bodyshot increase.',
    icon: pic('Explosive Payload'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.15),
  },
  {
    id: 'firing-line',
    code: 'fl',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'focused-fury',
    code: 'ff',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Focused Fury',
    note: 'Precision-hit window',
    info: 'Scoring 35% of the magazine as precision hits grants 25% increased damage for 11 seconds (11.5 enhanced).',
    detail: 'Does not increase the damage of Explosive Damage perks. The precision counter resets on reload or stow.',
    icon: pic('Focused Fury'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.25),
  },
  {
    id: 'frenzy',
    code: 'frz',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Frenzy',
    note: 'Sustained combat',
    info: 'After maintaining combat for 12 seconds, grants 15% increased damage for 7 seconds.',
    detail: 'Dealing or receiving damage refreshes it. Persists through stow.',
    icon: pic('Frenzy'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.15),
  },
  {
    id: 'full-court',
    code: 'fc',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'gear-shift',
    code: 'gs',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'golden-tricorn',
    code: 'gt',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'gutshot-straight',
    code: 'gut',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Gutshot Straight',
    note: 'ADS body damage',
    info: 'While aiming down sights, body shots deal 20% increased damage with Auto Rifles, Bows, Hand Cannons, Machine Guns, Scout Rifles and Sniper Rifles, and 10% with Pulse Rifles, Sidearms, SMGs and Trace Rifles.',
    detail: 'Only affects body shots. Reduces the aim-assist cone.',
    icon: pic('Gutshot Straight'),
    color: C.perk,
    kind: 'toggle',
    mode: { key: 'weapon', options: ['heavy', 'light'], labels: ['AR/Bow/HC/MG/Scout/Sniper (+20%)', 'Pulse/Sidearm/SMG/Trace (+10%)'], initial: 0 },
    bonus: (state) => (modeIs(state, 'gutshot-straight', 1) ? 0.10 : 0.20),
  },
  {
    id: 'harmony',
    code: 'har',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'headseeker',
    code: 'hds',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Headseeker',
    note: 'Body hit boosts the next precision damage',
    info: 'A body shot increases precision damage for 0.55 seconds: 6.3%-10.3% on Pulse Rifles, 7.36%-8.46% on Sidearms and 8.66% on Scout Rifles.',
    detail: 'Pick the archetype you are using. Only precision damage is increased.',
    icon: pic('Headseeker'),
    color: C.perk,
    kind: 'toggle',
    mode: {
      key: 'frame',
      options: ['light', 'adaptive', 'aggressive', 'heavy', 'high', 'rapid', 'sideadapt', 'sideheavy', 'scout'],
      labels: [
        'Lightweight Pulse (+6.3%)',
        'Adaptive Pulse (+7.1%)',
        'Aggressive Burst Pulse (+10%)',
        'Heavy Burst Pulse (+9.5%)',
        'High-Impact Pulse (+8.74%)',
        'Rapid-Fire Pulse (+10.3%)',
        'Adaptive Burst Sidearm (+8.46%)',
        'Heavy Burst Sidearm (+7.36%)',
        'Scout Rifle (+8.66%)',
      ],
      initial: 0,
    },
    bonus: (state) => [0.063, 0.071, 0.10, 0.095, 0.0874, 0.103, 0.0846, 0.0736, 0.0866][
      Math.max(0, Math.min(8, Math.round(modeAt(state, 'headseeker'))))
    ],
  },
  {
    id: 'high-ground',
    code: 'hg',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'high-impact-reserves',
    code: 'hir',
    cat: 'perks',
    sub: "Weapon Perks",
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
      const fusion = modeIs(state, 'high-impact-reserves', 1);
      const mag = Math.max(1, Math.min(50, Number(count) || 50));
      return lerp(fusion ? 0.103 : 0.121, fusion ? 0.229 : 0.256, 50 - mag, 0, 42.5);
    },
  },
  {
    id: 'impact-casing',
    code: 'imc',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Impact Casing',
    note: 'Rocket impact damage',
    info: 'Increases Rocket Launcher impact damage by 10%, a 2.2% total damage increase. High-Impact Rocket Launchers gain 1.03%.',
    detail: 'The total depends on the rocket frame. Also grants stability.',
    icon: pic('Impact Casing'),
    color: C.perk,
    kind: 'toggle',
    mode: { key: 'weapon', options: ['standard', 'high'], labels: ['Standard (+2.2%)', 'High-Impact (+1.03%)'], initial: 0 },
    bonus: (state) => (modeIs(state, 'impact-casing', 1) ? 0.0103 : 0.022),
  },
  {
    id: 'kickstart',
    code: 'ks',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'kill-clip',
    code: 'kc',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'killing-tally',
    code: 'kt',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'lasting-impression',
    code: 'li',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'magnificent-howl',
    code: 'mh',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'master-of-arms',
    code: 'moa',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Master of Arms',
    note: 'Weapon-kill chaining',
    info: 'A weapon kill grants x1 (15%). Another kill while x1 is active grants x2 (25%).',
    detail: 'x2 drops back to x1 when it expires. Persists through stow.',
    icon: pic('Master of Arms'),
    color: C.perk,
    kind: 'stacks',
    stacks: { options: [1, 2], labels: ['x1', 'x2'], initial: 1, label: 'stacks' },
    bonus: stackPick([0.15, 0.25]),
  },
  {
    id: 'mega-kill-clip',
    code: 'mkc',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Mega Kill Clip',
    note: 'Reload after a kill',
    info: 'Finishing a reload within 10 seconds of a weapon kill grants 40% increased damage for (2 × kills) + 2 seconds.',
    detail: 'The damage is fixed at 40%. Additional kills only extend the duration.',
    icon: pic('Mega Kill Clip'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.40),
  },
  {
    id: 'multikill-clip',
    code: 'mkc2',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'one-for-all',
    code: 'ofa',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'One for All',
    note: 'Hit three combatants',
    info: 'Damaging 3 separate combatants within 3 seconds grants 35% increased damage for 11 seconds.',
    detail: 'Cannot be refreshed until it expires. Persists through stow.',
    icon: pic('One for All'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.35),
  },
  {
    id: 'paracausal-affinity',
    code: 'pa',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Paracausal Affinity',
    note: 'Alignment-matching kills',
    info: 'Killing with a source matching the weapon\'s alignment grants 20% increased damage for 7 seconds.',
    detail: 'Light = Arc/Solar/Void, and Darkness = Stasis/Strand. Persists through stow.',
    icon: pic('Paracausal Affinity'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.20),
  },
  {
    id: 'precision-instrument',
    code: 'pi',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Precision Instrument',
    note: 'Precision-hit stacks',
    info: 'Direct hits grant precision damage stacks: 4.17% / 8.33% / 12.5% / 16.67% / 20.83% / 25% at x1–x6.',
    detail: 'Enhanced: 5% per stack up to 30%. All stacks are removed on a miss.',
    icon: pic('Precision Instrument'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 6, step: 1, label: 'stacks', prefix: 'x' }, initial: 6 },
    bonus: stackPick([0.0417, 0.0834, 0.125, 0.167, 0.2083, 0.25], [0.05, 0.10, 0.15, 0.20, 0.25, 0.30]),
  },
  {
    id: 'rampage',
    code: 'ram',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Rampage',
    note: 'Kill stacks',
    info: 'Weapon kills grant 10% / 21% / 33.1% increased damage at x1 / x2 / x3 (11% / 22% / 33% enhanced).',
    detail: 'Additional kills refresh the duration. Stacks decay one at a time and persist through stow.',
    icon: pic('Rampage'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 3, step: 1, label: 'stacks', prefix: 'x' }, initial: 3 },
    bonus: stackPick([0.10, 0.21, 0.331], [0.11, 0.22, 0.33]),
  },
  {
    id: 'reapers-tithe',
    code: 'rt',
    cat: 'perks',
    sub: "Weapon Perks",
    name: "Reaper's Tithe",
    note: 'Multi-kill weapon window',
    info: 'Killing 2 / 3 / 4 combatants at once grants 20% / 30% / 40% increased weapon damage for 15 seconds.',
    detail: 'Further weapon kills extend the duration. A higher simultaneous kill count does not upgrade an existing buff.',
    icon: pic("Reaper's Tithe"),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 2, max: 4, step: 1, label: 'kills' }, initial: 2 },
    bonus: (_state, count) => 0.10 * Math.max(0, Math.min(4, Math.round(count))),
  },
  {
    id: 'recombination',
    code: 'rec',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'redirection',
    code: 'red',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Redirection',
    note: 'Consume stacks vs tougher targets',
    info: 'Hits on Rank-and-File build stacks. Hits on Majors, Champions/Minibosses, Bosses and vehicles consume up to 3 stacks for 33/66/100% increased damage (50% per stack enhanced, 100% at 2).',
    detail: 'Applies to Majors, Champions/Minibosses, Bosses and vehicles only. Minors, shields and non-vehicle constructs take no bonus. Stacks are consumed even on immune hits and persist through stow.',
    icon: pic('Redirection'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 3, step: 1, label: 'stacks', prefix: 'x' }, initial: 3 },
    targets: ['major', 'champion', 'boss', 'construct'],
    bonus: (state, count, target, enhanced) => {
      if (target === 'construct' && constructId(state) !== 'vehicle') return 0;
      return Math.min(1, (enhanced ? 0.5 : 1 / 3) * Math.max(0, Math.min(3, Math.round(count))));
    },
  },
  {
    id: 'reservoir-burst',
    code: 'rb',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'shattering-blade',
    code: 'sb',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Shattering Blade',
    note: 'Final heavy-ammo attack',
    info: 'If a Heavy Attack consumes all remaining Heavy Ammo, it grants 65% increased damage (70% for explosive/splash damage).',
    detail: 'Grounded Heavy Attack only.',
    icon: pic('Shattering Blade'),
    color: C.perk,
    kind: 'toggle',
    mode: { key: 'type', options: ['ground', 'explosive'], labels: ['Grounded heavy (+65%)', 'Explosive/splash (+70%)'], initial: 0 },
    bonus: (state) => (modeIs(state, 'shattering-blade', 1) ? 0.70 : 0.65),
  },
  {
    id: 'spike-grenades',
    code: 'spg',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Spike Grenades',
    note: 'Grenade Launcher impact damage',
    info: 'Increases Grenade Launcher impact damage by 12.12% on Special and 12.5% on Heavy grenade launchers. At 100 blast radius that adds 2.5% (Special) or 1% (Heavy) total damage.',
    detail: 'The total depends on blast radius: a lower blast radius puts more of the damage into impact, so the gain is larger. Also grants stability.',
    icon: pic('Spike Grenades'),
    color: C.perk,
    kind: 'toggle',
    mode: { key: 'ammo', options: ['special', 'power'], labels: ['Special (+2.5% total at 100 blast radius)', 'Heavy (+1% total at 100 blast radius)'], initial: 1 },
    bonus: (state) => (modeIs(state, 'spike-grenades', 1) ? 0.01 : 0.025),
  },
  {
    id: 'stopping-power',
    code: 'sp',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'support-frame',
    code: 'sup',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Support Frame',
    note: 'Healing allies while charged',
    info: 'Landing several healing shots on an ally grants Support Frame Boost: 10% increased weapon damage for 6 seconds.',
    detail: 'Support Frame Auto Rifle intrinsic. Stacks with everything.',
    icon: pic('Support Frame'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.10),
  },
  {
    id: 'surrounded',
    code: 'sur',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Surrounded',
    note: 'Within 15m of three combatants',
    info: 'While within 15 metres of 3 combatants, deals 40% increased damage. Swords and explosive GL/RL damage receive 35%, and direct GL/RL impact damage receives 40%.',
    detail: 'Enhanced: 47% (35% becomes 41.75%). The buff lingers for 1.5 seconds after the condition ends.',
    icon: pic('Surrounded'),
    color: C.perk,
    kind: 'toggle',
    mode: { key: 'weapon', options: ['explosive', 'impact'], labels: ['Sword / GL / RL explosion', 'GL / RL impact'], initial: 0 },
    bonus: (state, _count, _target, enhanced) => {
      const impact = modeIs(state, 'surrounded', 1);
      if (impact) return enhanced ? 0.47 : 0.40;
      return enhanced ? 0.4175 : 0.35;
    },
  },
  {
    id: 'swashbuckler',
    code: 'sw',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Swashbuckler',
    note: 'Weapon and melee kills',
    info: 'Weapon or melee kills grant 6.7% / 13.3% / 20% / 26.6% / 33.3% increased damage at x1–x5.',
    detail: 'Melee kills grant 5 stacks and a longer duration. Removed on stow.',
    icon: pic('Swashbuckler'),
    color: C.perk,
    kind: 'stacks',
    stacks: { input: { min: 1, max: 5, step: 1, label: 'stacks', prefix: 'x' }, initial: 5 },
    bonus: stackPick([0.067, 0.133, 0.20, 0.266, 0.333]),
  },
  {
    id: 'sword-logic',
    code: 'sl',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Sword Logic',
    note: 'Stack chosen by rank killed',
    info: 'The rank of the highest combatant killed sets the buff: Rank-and-File 15%, Elite 25%, Champion/Miniboss 35%, Boss 50%.',
    detail: 'The buff applies to all targets. The selector is the rank you killed. Persists through stow.',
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
    sub: "Weapon Perks",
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
    id: 'thermal-atomization',
    code: 'ta',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'timed-payload',
    code: 'tp',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Timed Payload',
    note: 'Bodyshot damage increase',
    info: '55% of non-precision impact damage becomes a timed payload. Overall bodyshot damage rises by 16.5% of the weapon\'s bodyshot damage. The precision increase is smaller.',
    detail: 'Bodyshot damage is unchanged, and precision damage stays roughly the same. The card shows the bodyshot increase.',
    icon: pic('Timed Payload'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.165),
  },
  {
    id: 'trench-barrel',
    code: 'tb',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'under-over',
    code: 'uno',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Under-Over',
    note: 'Shield damage',
    info: 'Deals 50% increased damage against combatant elemental shields and Barrier Champion shields (55% enhanced).',
    detail: 'Deals 140% more against combatant overshields, which this calculator does not model. Does not buff splash damage.',
    icon: pic('Under-Over'),
    color: C.perk,
    kind: 'toggle',
    targets: SHIELDS_ONLY,
    bonus: pick(0.50, 0.55),
  },
  {
    id: 'unstoppable-force',
    code: 'usf',
    cat: 'perks',
    sub: "Weapon Perks",
    name: 'Unstoppable Force',
    note: 'Glaive projectile damage while blocking',
    info: 'Blocking damage with a Glaive shield grants 20% increased projectile damage for 4.5 seconds.',
    detail: 'Removed when you stop blocking. Further blocked damage refreshes it.',
    icon: pic('Unstoppable Force'),
    color: C.perk,
    kind: 'toggle',
    bonus: pick(0.20),
  },
  {
    id: 'vorpal-weapon',
    code: 'vw',
    cat: 'perks',
    sub: "Weapon Perks",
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
      const mode = Math.max(0, Math.min(2, Math.round(modeAt(state, 'vorpal-weapon'))));
      return [0.20, 0.15, 0.10][mode];
    },
  },
  {
    id: 'whirlwind-blade',
    code: 'wb',
    cat: 'perks',
    sub: "Weapon Perks",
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
    id: 'accelerated-assault',
    code: 'aa',
    cat: 'perks',
    sub: "Origin Traits",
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
    id: 'advanced-reflexes',
    code: 'ar',
    cat: 'perks',
    sub: "Origin Traits",
    name: 'Advanced Reflexes',
    note: 'Damage-response window',
    info: 'ADS or guarding within 1.5 seconds of taking damage grants 5% increased damage for 7.5 seconds.',
    detail: 'Cannot be refreshed until it expires. Persists through stow.',
    icon: pic('Advanced Reflexes'),
    color: C.origin,
    kind: 'toggle',
    bonus: pick(0.05),
  },
  {
    id: 'ambush',
    code: 'amb',
    cat: 'perks',
    sub: "Origin Traits",
    name: 'Ambush',
    note: 'Out-of-combat opening shot',
    info: 'After 5 seconds without dealing or receiving damage, the next window grants increased damage against combatants: 10.78% for most weapon types, 8.88% for Linear Fusion Rifles.',
    detail: 'Lasts 2 seconds after dealing or receiving damage. Bows also draw faster.',
    icon: pic('Ambush'),
    color: C.origin,
    kind: 'toggle',
    mode: { key: 'weapon', options: ['other', 'lfr'], labels: ['Bow/Glaive/MG/Pulse/Trace (+10.78%)', 'Linear Fusion (+8.88%)'], initial: 0 },
    bonus: (state) => (modeIs(state, 'ambush', 1) ? 0.0888 : 0.1078),
  },
  {
    id: 'crossing-over',
    code: 'co',
    cat: 'perks',
    sub: "Origin Traits",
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
  {
    id: 'eyes-up',
    code: 'eu',
    cat: 'perks',
    sub: "Origin Traits",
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
    id: 'forges-kin',
    code: 'fk',
    cat: 'perks',
    sub: "Origin Traits",
    name: "Forge's Kin",
    note: 'Black Armory stacking trait',
    info: 'With 2 Black Armory weapons, grants 5% increased damage, and 10% with 3. A single weapon grants no damage bonus.',
    detail: 'Enhanced: 6.5% / 13%. Also grants reload and ammo generation.',
    icon: pic("Forge's Kin"),
    color: C.origin,
    kind: 'stacks',
    stacks: { input: { min: 2, max: 3, step: 1, label: 'weapons' }, initial: 3 },
    bonus: (_state, count, _target, enhanced) => { const n = Math.max(2, Math.min(3, Math.round(count))); return enhanced ? (n === 3 ? 0.13 : 0.065) : (n === 3 ? 0.10 : 0.05); },
  },
  {
    id: 'frame-of-reference',
    code: 'for',
    cat: 'perks',
    sub: "Origin Traits",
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
    id: 'hakke-breach-armaments',
    code: 'hba',
    cat: 'perks',
    sub: "Origin Traits",
    name: 'Häkke Breach Armaments',
    note: 'Construct damage',
    info: 'Deals increased damage to constructs and vehicles: 15% to vehicles and automatons, 30% to turrets/sentries/emplacements, 45% to Stasis crystals.',
    detail: 'Only affects constructs. Does not change combatant-rank damage.',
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
    id: 'harmonic-resonance',
    code: 'hr',
    cat: 'perks',
    sub: "Origin Traits",
    name: 'Harmonic Resonance',
    note: 'Dread and Lucent Hive only',
    info: 'With 2 Root of Nightmares weapons, deals 3.33% increased damage, and 10% with 3.',
    detail: 'Only applies to Dread Combatants (including Nezarec) and Lucent Hive Lightbearers. Does nothing to Guardians.',
    icon: pic('Harmonic Resonance'),
    color: C.origin,
    kind: 'stacks',
    stacks: { options: [2, 3], labels: ['2 weapons', '3 weapons'], initial: 3, label: 'weapons' },
    bonus: stackPick([0.0333, 0.10]),
  },
  {
    id: 'heretical-behavior',
    code: 'hb',
    cat: 'perks',
    sub: "Origin Traits",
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
    id: 'imperial-allegiance',
    code: 'ia',
    cat: 'perks',
    sub: "Origin Traits",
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
    id: 'nail-meet-hammer',
    code: 'nmh',
    cat: 'perks',
    sub: "Origin Traits",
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
    id: 'photoinhibition',
    code: 'pho',
    cat: 'perks',
    sub: "Origin Traits",
    name: 'Photoinhibition',
    note: 'Shield damage',
    info: 'Deals 35% increased damage against combatant elemental shields and Barrier Champion shields.',
    detail: 'Enhanced: 40%. Breaking a matching shield disorients nearby combatants.',
    icon: pic('Photoinhibition'),
    color: C.origin,
    kind: 'toggle',
    targets: SHIELDS_ONLY,
    bonus: pick(0.35, 0.40),
  },
  {
    id: 'tenacity',
    code: 'ten',
    cat: 'perks',
    sub: "Origin Traits",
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

  /* World & Activity */
  {
    id: 'activity-surge',
    code: 'asg',
    cat: 'activity',
    sub: "Activity Modifiers",
    name: 'Activity Surge',
    note: '25% elemental activity boost',
    info: 'Activity Surge or the Elemental Surge boon grants 25% increased matching-element damage.',
    detail: 'Stacks with Armor Surges. Does not stack with Overcharge. The activity group keeps the highest.',
    icon: pic('Activity Surge'),
    mono: true,
    color: C.activity,
    kind: 'toggle',
    group: 'activity',
    bonus: pick(0.25),
  },
  {
    id: 'overcharge',
    code: 'ovc',
    cat: 'activity',
    sub: "Activity Modifiers",
    name: 'Overcharge',
    note: '25% overcharged weapon boost',
    info: 'Global or specific Overcharged Weapons grant 25% increased damage.',
    detail: 'Does not stack with Activity Surge. One instance only. Stacks with Armor Surges.',
    icon: pic('Overcharge'),
    color: C.activity,
    kind: 'toggle',
    group: 'activity',
    bonus: pick(0.25),
  },
  {
    id: 'air-superiority',
    code: 'asu',
    cat: 'activity',
    sub: "Boons",
    name: 'Air Superiority',
    note: 'Boon · while airborne',
    info: 'While airborne, grants 30% increased weapon and ability damage.',
    detail: 'The negative Air Superiority modifier instead increases airborne combatant damage. This is the positive boon.',
    icon: pic('Air Superiority'),
    mono: true,
    color: C.activity,
    kind: 'toggle',
    bonus: pick(0.30),
  },
  {
    id: 'carousel-of-pain',
    code: 'cop',
    cat: 'activity',
    sub: "Boons",
    name: 'Carousel of Pain',
    note: 'Boon · rotating element',
    info: 'Grants 30% increased damage matching the currently selected element. The element rotates Arc → Solar → Void every 30 seconds.',
    detail: 'Only the rotating element receives the bonus.',
    icon: pic('Carousel of Pain'),
    mono: true,
    color: C.activity,
    kind: 'toggle',
    bonus: pick(0.30),
  },
  {
    id: 'focused-fire',
    code: 'fof',
    cat: 'activity',
    sub: "Boons",
    name: 'Focused Fire',
    note: 'Direct damage up, splash down',
    info: 'Focused Fire increases direct/impact damage by 20–40% but decreases indirect/explosive damage by 30–50%.',
    detail: 'Set the direct-damage bonus for your weapon. The splash/AoE reduction is not modelled by this weapon-damage calculator.',
    icon: pic('Focused Fire'),
    mono: true,
    color: C.activity,
    kind: 'stacks',
    stacks: { input: { min: 20, max: 40, step: 1, label: 'direct bonus' }, initial: 30 },
    bonus: (_state, count) => Math.max(20, Math.min(40, Math.round(count))) / 100,
  },
  {
    id: 'full-throttle',
    code: 'ft',
    cat: 'activity',
    sub: "Boons",
    name: 'Full Throttle',
    note: 'Boon · 1% per stack, up to 100%',
    info: 'Kills grant Full Throttle stacks. Each stack grants 1% increased damage, up to 100% at 100 stacks.',
    detail: 'On death, stacks drop to 0 / 10 / 40 at the 0–9 / 10–39 / 40–100 thresholds. The melee portion is additive with other melee damage bonuses.',
    icon: pic('Full Throttle'),
    mono: true,
    color: C.activity,
    kind: 'stacks',
    stacks: { input: { min: 0, max: 100, step: 1, label: 'stacks', prefix: 'x' }, initial: 100 },
    bonus: (_state, count) => 0.01 * Math.max(0, Math.min(100, Math.round(count))),
  },
  {
    id: 'heavyweight',
    code: 'hw',
    cat: 'activity',
    sub: "Boons",
    name: 'Heavyweight',
    note: 'Boon · Power weapons only',
    info: 'Heavyweight grants 100% increased Power weapon damage.',
    detail: 'Also grants 1.5x Power Ammo progress. Power weapons only.',
    icon: pic('Heavyweight'),
    mono: true,
    color: C.activity,
    kind: 'toggle',
    bonus: pick(1.00),
  },
  {
    id: 'shot-caller',
    code: 'sc',
    cat: 'activity',
    sub: "Boons",
    name: 'Shot Caller',
    note: 'Boon · Special and Power weapons',
    info: 'After 3 Primary Ammo precision hits within 2 seconds, grants Shot Caller for 15 seconds: 20% increased Special and Power weapon damage.',
    detail: 'Also grants 20% damage resistance. Special and Power weapons only.',
    icon: pic('Shot Caller'),
    mono: true,
    color: C.activity,
    kind: 'toggle',
    bonus: pick(0.20),
  },
  {
    id: 'slayer',
    code: 'sly',
    cat: 'activity',
    sub: "Boons",
    name: 'Slayer',
    note: 'Boon · most kills in fireteam',
    info: 'The Guardian with the most kills in the fireteam gains 15% increased weapon and ability damage.',
    detail: 'Only one Guardian can hold Slayer.',
    icon: pic('Slayer'),
    mono: true,
    color: C.activity,
    kind: 'toggle',
    bonus: pick(0.15),
  },
];

export const SOURCE_BY_ID = Object.fromEntries(SOURCES.map((source) => [source.id, source]));

/* State helpers */

const MODE_GROUP = new Set(['global', 'empowering', 'surge', 'activity']);

const modeKeyFor = (id) => `__mode:${id}`;

export const modeKey = (source) => modeKeyFor(source.id);

/** The selected mode index for any source, read from a bonus callback. */
const modeAt = (state, id) => Number(state[modeKeyFor(id)]) || 0;

const modeIs = (state, id, index) => modeAt(state, id) === index;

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

/**
 * The buff card a source is tied to: either the card itself (Radiant, Blessing of the Sky)
 * or a provider that grants it and contributes no bonus of its own.
 */
export const grantCard = (source) => (
  source.radiant ? 'radiant' : source.blessing ? 'blessing-of-the-sky' : ''
);

/** True when a buff card is toggled by hand or granted by an active source. */
export const grantActive = (state, card) => Boolean(state) && (
  Boolean(state[card])
  || SOURCES.some((source) => source.id !== card && grantCard(source) === card && isActive(source, state))
);

/** The active source granting a buff card, if any. */
export const grantProvider = (state, card) => SOURCES.find(
  (source) => source.id !== card && grantCard(source) === card && isActive(source, state),
) ?? null;

export const isActive = (source, state) => {
  if (!state) return false;
  if (source.id === 'weaken') return weakenTier(state) > 0;
  if (source.id === 'weapon-surge') return surgeTier(state) > 0;
  if (grantCard(source) === source.id) return grantActive(state, source.id);
  if (source.kind === 'stat') return true;
  const value = state[stateKey(source)];
  if (source.kind === 'stacks') return stacksIn(state, stateKey(source)) > 0;
  return Boolean(value);
};

/** A card counts as active when its stat is non-zero or the source is on. */
export const isCounted = (source, state) => (
  source.kind === 'stat' ? Number(state[stateKey(source)]) > 0 : isActive(source, state)
);

/**
 * Five armor slots hold one exotic and four set pieces, so a build fits one
 * 4-piece bonus (which brings its own 2-piece bonus) or two 2-piece bonuses:
 * always two set bonuses and never a third. Rows of the same set describe one
 * set of armor, so a set always costs its highest active tier rather than the
 * sum.
 */
export const SET_PIECES = 5;

export const isArmorSet = (source) => Boolean(source.armorSet);

/** Pieces each armor set currently holds, keyed by set. */
const piecesBySet = (state) => {
  const held = new Map();
  for (const source of SOURCES) {
    if (!isArmorSet(source) || !isActive(source, state)) continue;
    held.set(source.armorSet, Math.max(held.get(source.armorSet) ?? 0, source.setPieces));
  }
  return held;
};

/**
 * Set bonuses equipped: a 4-piece bonus comes with its 2-piece bonus, so one
 * 4-piece set is two bonuses and two 2-piece sets are two as well. Never more.
 */
export const setBonusesEquipped = (state) => [...piecesBySet(state).values()]
  .reduce((total, pieces) => total + (pieces === 4 ? 2 : 1), 0);

const totalPieces = (held) => [...held.values()].reduce((total, pieces) => total + pieces, 0);

const roomIn = (held, source) => {
  const own = held.get(source.armorSet) ?? 0;
  return Math.max(0, SET_PIECES - (totalPieces(held) - own));
};

/** Pieces this set bonus may use, keeping the pieces its own set already holds. */
export const setRoom = (state, source) => (isArmorSet(source) ? roomIn(piecesBySet(state), source) : 0);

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

/** Target-specific exceptions that are not simple blocking (Well of Radiance overrides Radiant vs Champions). */
const blockedForTarget = (source, state, target) => (
  Boolean(source.radiant)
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
  const baseState = { ...state, __enhanced: false };
  const enhancedState = { ...state, __enhanced: true };
  const result = {};
  for (const target of TARGETS) {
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

  // Five armor pieces fit one 4-piece bonus or two different 2-piece bonuses, so
  // drop whatever an older link crammed in, keeping the larger bonus.
  const held = new Map();
  const setSources = SOURCES.filter(isArmorSet).sort((a, b) => b.setPieces - a.setPieces);
  for (const source of setSources) {
    if (!isActive(source, state)) continue;
    if (roomIn(held, source) < source.setPieces) {
      state[stateKey(source)] = source.kind === 'stacks' ? 0 : false;
      continue;
    }
    held.set(source.armorSet, Math.max(held.get(source.armorSet) ?? 0, source.setPieces));
  }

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
      if (!bonus) continue;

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

  const activeCount = SOURCES.filter((source) => isCounted(source, state)).length;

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
    // Granted buffs (Radiant, Blessing of the Sky) encode their manual toggle only, so a
    // grant keeps travelling through its provider.
    const manualOnly = source.id === 'radiant' || source.id === 'blessing-of-the-sky';
    const active = manualOnly ? Boolean(state[key]) : isActive(source, state);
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
  // Codes, numbers (including fractional stack values), commas and newlines.
  if (!/^[a-z0-9_,\n.-]*$/i.test(csv)) return null;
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
