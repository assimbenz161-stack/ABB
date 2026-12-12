import type { ArtPresetKey } from '../types/game';

export const BUNDLED_ART_URLS = {
  menuBg: '/src/assets/images/menu_dragon_bg_1796799136155.jpg',
  arenaBg: '/src/assets/images/battle_cavern_bg_1796799135508.jpg',
  cardBack: '/src/assets/images/card_back_ornate_1796811231060.jpg',
  deckEnemy: '/src/assets/images/deck_pile_enemy_1796811230999.jpg',
  deckPlayer: '/src/assets/images/deck_pile_player_1796811231491.jpg',
  graveyardPile: '/src/assets/images/graveyard_pile_skull_1796811231960.jpg',
  frostveilExtractSheet: '/src/assets/images/frostveil_extract_sheet_1797095637189.jpg',
  voltreaverExtractSheet: '/src/assets/images/voltreaver_extract_sheet_1797098187740.jpg',
} as const;

export const BUNDLED_CARD_ART: Partial<Record<ArtPresetKey, string>> = {
  'shadow-fiend': '/src/assets/images/art_shadow_fiend_1796799137070.jpg',
  'abyssal-titan': '/src/assets/images/art_abyssal_titan_1796799136909.jpg',
  'ember-drake': '/src/assets/images/art_ember_drake_1796799137265.jpg',
  'solar-valkyrie': '/src/assets/images/art_solar_valkyrie_1796799138209.jpg',
  'ironclad-warrior': '/assets/ironclad_warrior.png',
  'emberfang-warrior': '/assets/emberfang_warrior.png',
  'emberfang-blade': '/assets/emberfang_blade.png',
  'emberfang-flameblade': '/assets/emberfang_flameblade.png',
  'frostveil-initiate': '/src/assets/images/frostveil_initiate_1797095638133.jpg',
  'frostveil-warden': '/src/assets/images/frostveil_warden_1797095638225.jpg',
  'frostveil-archon': '/src/assets/images/frostveil_archon_1797095640073.jpg',
  'frostveil-sovereign': '/src/assets/images/frostveil_sovereign_1797095640135.jpg',
  'voltreaver-squire': '/src/assets/images/voltreaver_l1_2_portrait_1797098187379.jpg',
  'voltreaver-striker': '/src/assets/images/voltreaver_l3_portrait_1797098185200.jpg',
  'voltreaver-archon': '/src/assets/images/voltreaver_l4_5_portrait_1797098185687.jpg',
  'voltreaver-sovereign': '/src/assets/images/voltreaver_l6_portrait_1797098185825.jpg',
  'terrabane-warden': '/src/assets/images/terrabane_portrait_1797099202094.jpg',
  'terrabane-lvl1': '/src/assets/images/terrabane_lvl1_portrait.jpg',
  'terrabane-lvl2': '/src/assets/images/terrabane_lvl2_portrait.jpg',
  'terrabane-lvl3': '/src/assets/images/terrabane_lvl3_portrait.jpg',
  'terrabane-lvl4': '/src/assets/images/terrabane_lvl4_portrait.jpg',
  'terrabane-lvl5': '/src/assets/images/terrabane_lvl5_portrait.jpg',
  'terrabane-lvl6': '/src/assets/images/terrabane_lvl6_portrait.jpg',
  'blightfang-reaper': '/src/assets/images/blightfang_portrait_1797099201693.jpg',
  'blightfang-lvl1': '/src/assets/images/blightfang_lvl1_portrait.jpg',
  'blightfang-lvl2': '/src/assets/images/blightfang_lvl2_portrait.jpg',
  'blightfang-lvl3': '/src/assets/images/blightfang_lvl3_portrait.jpg',
  'blightfang-lvl4': '/src/assets/images/blightfang_lvl4_portrait.jpg',
  'blightfang-lvl5': '/src/assets/images/blightfang_lvl5_portrait.jpg',
  'blightfang-lvl6': '/src/assets/images/blightfang_lvl6_portrait.jpg',
  'dawnblade-paladin': '/src/assets/images/dawnblade_portrait_1797099201792.jpg',
  'dawnblade-lvl1': '/src/assets/images/dawnblade_lvl1_portrait.jpg',
  'dawnblade-lvl2': '/src/assets/images/dawnblade_lvl2_portrait.jpg',
  'dawnblade-lvl3': '/src/assets/images/dawnblade_lvl3_portrait.jpg',
  'dawnblade-lvl4': '/src/assets/images/dawnblade_lvl4_portrait.jpg',
  'dawnblade-lvl5': '/src/assets/images/dawnblade_lvl5_portrait.jpg',
  'dawnblade-lvl6': '/src/assets/images/dawnblade_lvl6_portrait.jpg',
  'duskweaver-warlock': '/src/assets/images/duskweaver_portrait_1797099203318.jpg',
  'duskweaver-lvl1': '/src/assets/images/duskweaver_lvl1_portrait.jpg',
  'duskweaver-lvl2': '/src/assets/images/duskweaver_lvl2_portrait.jpg',
  'duskweaver-lvl3': '/src/assets/images/duskweaver_lvl3_portrait.jpg',
  'duskweaver-lvl4': '/src/assets/images/duskweaver_lvl4_portrait.jpg',
  'duskweaver-lvl5': '/src/assets/images/duskweaver_lvl5_portrait.jpg',
  'duskweaver-lvl6': '/src/assets/images/duskweaver_lvl6_portrait.jpg',
  'crimsonhorn-vanguard': '/src/assets/images/crimsonhorn_portrait_1797099202658.jpg',
  'crimsonhorn-lvl1': '/src/assets/images/crimsonhorn_lvl1_portrait.jpg',
  'crimsonhorn-lvl2': '/src/assets/images/crimsonhorn_lvl2_portrait.jpg',
  'crimsonhorn-lvl3': '/src/assets/images/crimsonhorn_lvl3_portrait.jpg',
  'crimsonhorn-lvl4': '/src/assets/images/crimsonhorn_lvl4_portrait.jpg',
  'crimsonhorn-lvl5': '/src/assets/images/crimsonhorn_lvl5_portrait.jpg',
  'crimsonhorn-lvl6': '/src/assets/images/crimsonhorn_lvl6_portrait.jpg',
  'tidemir-depths': '/src/assets/images/tidemir_lvl1_portrait.jpg',
  'tidemir-lvl1': '/src/assets/images/tidemir_lvl1_portrait.jpg',
  'tidemir-lvl2': '/src/assets/images/tidemir_lvl2_portrait.jpg',
  'tidemir-lvl3': '/src/assets/images/tidemir_lvl3_portrait.jpg',
  'tidemir-lvl4': '/src/assets/images/tidemir_lvl4_portrait.jpg',
  'tidemir-lvl5': '/src/assets/images/tidemir_lvl5_portrait.jpg',
  'tidemir-lvl6': '/src/assets/images/tidemir_lvl6_portrait.jpg',
  'zephyra-tempest': '/src/assets/images/zephyra_lvl1_portrait.jpg',
  'zephyra-lvl1': '/src/assets/images/zephyra_lvl1_portrait.jpg',
  'zephyra-lvl2': '/src/assets/images/zephyra_lvl2_portrait.jpg',
  'zephyra-lvl3': '/src/assets/images/zephyra_lvl3_portrait.jpg',
  'zephyra-lvl4': '/src/assets/images/zephyra_lvl4_portrait.jpg',
  'zephyra-lvl5': '/src/assets/images/zephyra_lvl5_portrait.jpg',
  'zephyra-lvl6': '/src/assets/images/zephyra_lvl6_portrait.jpg',
  'gravehowl-nether': '/src/assets/images/gravehowl_lvl1_portrait.jpg',
  'gravehowl-lvl1': '/src/assets/images/gravehowl_lvl1_portrait.jpg',
  'gravehowl-lvl2': '/src/assets/images/gravehowl_lvl2_portrait.jpg',
  'gravehowl-lvl3': '/src/assets/images/gravehowl_lvl3_portrait.jpg',
  'gravehowl-lvl4': '/src/assets/images/gravehowl_lvl4_portrait.jpg',
  'gravehowl-lvl5': '/src/assets/images/gravehowl_lvl5_portrait.jpg',
  'gravehowl-lvl6': '/src/assets/images/gravehowl_lvl6_portrait.jpg',
  'ironvow-steelforge': '/src/assets/images/ironvow_lvl1_portrait.jpg',
  'ironvow-lvl1': '/src/assets/images/ironvow_lvl1_portrait.jpg',
  'ironvow-lvl2': '/src/assets/images/ironvow_lvl2_portrait.jpg',
  'ironvow-lvl3': '/src/assets/images/ironvow_lvl3_portrait.jpg',
  'ironvow-lvl4': '/src/assets/images/ironvow_lvl4_portrait.jpg',
  'ironvow-lvl5': '/src/assets/images/ironvow_lvl5_portrait.jpg',
  'ironvow-lvl6': '/src/assets/images/ironvow_lvl6_portrait.jpg',
  'pyresoul-solstice': '/src/assets/images/pyresoul_lvl1_portrait.jpg',
  'pyresoul-lvl1': '/src/assets/images/pyresoul_lvl1_portrait.jpg',
  'pyresoul-lvl2': '/src/assets/images/pyresoul_lvl2_portrait.jpg',
  'pyresoul-lvl3': '/src/assets/images/pyresoul_lvl3_portrait.jpg',
  'pyresoul-lvl4': '/src/assets/images/pyresoul_lvl4_portrait.jpg',
  'pyresoul-lvl5': '/src/assets/images/pyresoul_lvl5_portrait.jpg',
  'pyresoul-lvl6': '/src/assets/images/pyresoul_lvl6_portrait.jpg',
  'drakos-depths': '/src/assets/images/art_ember_drake_1796799137265.jpg',
  'drakos-lvl1': '/src/assets/images/art_ember_drake_1796799137265.jpg',
  'drakos-lvl2': '/src/assets/images/art_ember_drake_1796799137265.jpg',
  'drakos-lvl3': '/src/assets/images/art_ember_drake_1796799137265.jpg',
  'drakos-lvl4': '/src/assets/images/art_ember_drake_1796799137265.jpg',
  'drakos-lvl5': '/src/assets/images/art_ember_drake_1796799137265.jpg',
  'drakos-lvl6': '/src/assets/images/art_ember_drake_1796799137265.jpg',
  'valoris-tempest': '/src/assets/images/art_solar_valkyrie_1796799138209.jpg',
  'valoris-lvl1': '/src/assets/images/art_solar_valkyrie_1796799138209.jpg',
  'valoris-lvl2': '/src/assets/images/art_solar_valkyrie_1796799138209.jpg',
  'valoris-lvl3': '/src/assets/images/art_solar_valkyrie_1796799138209.jpg',
  'valoris-lvl4': '/src/assets/images/art_solar_valkyrie_1796799138209.jpg',
  'valoris-lvl5': '/src/assets/images/art_solar_valkyrie_1796799138209.jpg',
  'valoris-lvl6': '/src/assets/images/art_solar_valkyrie_1796799138209.jpg',
  'umbris-nether': '/src/assets/images/art_shadow_fiend_1796799137070.jpg',
  'umbris-lvl1': '/src/assets/images/art_shadow_fiend_1796799137070.jpg',
  'umbris-lvl2': '/src/assets/images/art_shadow_fiend_1796799137070.jpg',
  'umbris-lvl3': '/src/assets/images/art_shadow_fiend_1796799137070.jpg',
  'umbris-lvl4': '/src/assets/images/art_shadow_fiend_1796799137070.jpg',
  'umbris-lvl5': '/src/assets/images/art_shadow_fiend_1796799137070.jpg',
  'umbris-lvl6': '/src/assets/images/art_shadow_fiend_1796799137070.jpg',
};

export const AI_ART_PROMPTS: Record<string, { prompt: string; aspectRatio: '1:1' | '16:9' | '3:4' }> = {
  'bg-menu': {
    aspectRatio: '16:9',
    prompt:
      'Dark fantasy painterly illustration of a colossal rocky crystal-horned shadow dragon looming in a dark cavern with glowing orange eyes and cyan forehead crystals',
  },
  'bg-arena': {
    aspectRatio: '16:9',
    prompt:
      'Moody underground dark fantasy cavern battlefield arena with cracked obsidian stone floor, glowing runes, torches, and dramatic rim lighting',
  },
  'card-back': {
    aspectRatio: '3:4',
    prompt:
      'Intricate dark fantasy trading card back featuring obsidian slate, hammered antiqued bronze and gold filigree corners, and a central embossed coiled dragon and arcane rune crest',
  },
  'deck-enemy': {
    aspectRatio: '3:4',
    prompt:
      'Dark fantasy enemy deck top plate featuring charred ironwood, antiqued bronze filigree, and a fiery amber-orange gemstone clutched by dragon claws',
  },
  'deck-player': {
    aspectRatio: '3:4',
    prompt:
      'Dark fantasy player deck top plate featuring weathered slate and bronze filigree framing a luminous sapphire-blue arcane rune diamond crystal',
  },
  'graveyard-pile': {
    aspectRatio: '3:4',
    prompt:
      'Gothic dark fantasy graveyard stone slab with carved granite filigree, a sculpted silver skull emblem, and faint violet underworld mist wisps',
  },
  'shadow-fiend': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Shadow Fiend, slate-scaled dragon beast with curved horns, glowing cyan forehead crystals, blazing orange eyes, and claws',
  },
  'abyssal-titan': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Abyssal Titan, muscular horned shadow demon warrior with bat wings, molten amber eyes, and glowing ember core in chest, emerald mist',
  },
  'ember-drake': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Inferno Drake, fierce obsidian magma dragon with glowing golden horns, lava cracks, and swirling fire embers',
  },
  'solar-valkyrie': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Crystal Guardian, armored valkyrie seraph in gilded dark bronze plate with luminous cyan-gold wings and runic greatsword',
  },
  'venom-hydra': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Venom Hydra, three-headed toxic emerald swamp serpent dragon with glowing acid fangs in a misty dark marsh',
  },
  'storm-archon': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Storm Archon, hooded arcane tempest sorcerer wreathed in crackling blue and gold lightning bolts in a dark storm sky',
  },
  'void-reaper': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Void Reaper, spectral shadow wraith assassin in tattered obsidian robes wielding a glowing violet crescent scythe',
  },
  'iron-colossus': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Iron Colossus, towering obsidian and bronze stone golem titan with molten forge runes glowing through cracked armor',
  },
  'frost-wraith': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Frost Wraith, undead glacial lich crowned with jagged ice spikes and glowing frostfire eyes in a frozen abyss',
  },
  'blood-knight': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Blood Knight, cursed crimson vanguard in spiked dark steel armor and blood-red cloak holding a runic greatsword',
  },
  'oracle-wyrm': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Oracle Wyrm, hooded serpent dragon coiled around floating glowing tarot cards and violet prophecy runes in a dark shrine',
  },
  'abyssal-oracle': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Abyssal Oracle, hooded seer in tattered teal robes surrounded by floating glowing rune tablets and icy abyssal mist',
  },
  'ironclad-warrior': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Ironclad Warrior in spiked dark steel armor and horned helm wielding a battleaxe amid burning ruins',
  },
  'emberfang-warrior': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Emberfang, horned obsidian magma demon knight with blazing fire claws and glowing molten chest core amid burning ruins',
  },
  'emberfang-blade': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Emberfang, horned magma demon knight wielding a curved steel saber and blazing fire claw in ruined citadel',
  },
  'emberfang-flameblade': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Emberfang, horned magma demon champion wielding a blazing hellfire greatsword and glowing magma claws',
  },
  'frostveil-initiate': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Frostveil Initiate, hooded cryo-paladin knight in weathered slate-iron armor holding a chilled silver longsword in falling snow',
  },
  'frostveil-warden': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Frostveil Warden, armored glacial battlemage in dark steel and ice-crystal pauldrons wielding twin frost-runed broadswords',
  },
  'frostveil-archon': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Frostveil Archon, horned glacial vanguard knight in frost-crusted obsidian helm wielding a runic frostfire halberd amid glacier lightning',
  },
  'frostveil-sovereign': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Frostveil Sovereign, mythic ice-dragon champion with crystalline sapphire wings and twin frost-lightning greatswords',
  },
  'voltreaver-squire': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Voltreaver Squire, storm-forged initiate knight in gunmetal steel armor holding a crackling electric halberd',
  },
  'voltreaver-striker': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Voltreaver Striker, horned tempest vanguard knight wielding twin lightning war-blades in a stormy citadel',
  },
  'voltreaver-archon': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Voltreaver Archon, winged thunder paladin wreathed in electric cobalt plasma and gilded storm runes',
  },
  'voltreaver-sovereign': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Voltreaver Sovereign, mythic storm-dragon knight with crackling lightning wings and a maelstrom greatsword',
  },
  'terrabane-warden': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Terrabane, ancient obsidian and moss-veined stone colossus warden with glowing molten amber rune fissures',
  },
  'terrabane-lvl1': { aspectRatio: '1:1', prompt: 'Terrabane Level 1 mossy slate initiate warrior holding rough basalt hammer' },
  'terrabane-lvl2': { aspectRatio: '1:1', prompt: 'Terrabane Level 2 granite sentinel holding chiseled amber-veined war-maul' },
  'terrabane-lvl3': { aspectRatio: '1:1', prompt: 'Terrabane Level 3 armored obsidian monolith guardian with glowing amber runes and battleaxe' },
  'terrabane-lvl4': { aspectRatio: '1:1', prompt: 'Terrabane Level 4 spiked crag titan with magma chest fissures and runic great-axe' },
  'terrabane-lvl5': { aspectRatio: '1:1', prompt: 'Terrabane Level 5 volcanic bastion colossus with molten shield and fire-earth axe' },
  'terrabane-lvl6': { aspectRatio: '1:1', prompt: 'Terrabane Level 6 mythic caldera juggernaut with blazing volcanic wings and orbiting boulders' },
  'blightfang-reaper': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Blightfang, lethal hooded serpent-scale venom reaper wielding curved jade-poison daggers',
  },
  'blightfang-lvl1': { aspectRatio: '1:1', prompt: 'Blightfang Level 1 hooded swamp scout in serpent-scale leather with curved jade daggers' },
  'blightfang-lvl2': { aspectRatio: '1:1', prompt: 'Blightfang Level 2 masked viper assassin wielding twin dripping venom blades' },
  'blightfang-lvl3': { aspectRatio: '1:1', prompt: 'Blightfang Level 3 cobra-cowled plague stalker with toxic claws and violet swamp mist' },
  'blightfang-lvl4': { aspectRatio: '1:1', prompt: 'Blightfang Level 4 ascended venom knight with spectral emerald cobra wings and dual scythes' },
  'blightfang-lvl5': { aspectRatio: '1:1', prompt: 'Blightfang Level 5 dark blight archon fusing toxic emerald venom with violet shadow mist' },
  'blightfang-lvl6': { aspectRatio: '1:1', prompt: 'Blightfang Level 6 mythic abyssal hydra-reaper sovereign with three spectral hydra heads and storm aura' },
  'dawnblade-paladin': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Dawnblade, noble gilded solar paladin with radiant sun halo and luminous golden greatsword',
  },
  'dawnblade-lvl1': { aspectRatio: '1:1', prompt: 'Dawnblade Level 1 young paladin squire in ivory-steel armor holding silver longsword' },
  'dawnblade-lvl2': { aspectRatio: '1:1', prompt: 'Dawnblade Level 2 consecrated sun knight in gilded silver breastplate with glowing golden sword' },
  'dawnblade-lvl3': { aspectRatio: '1:1', prompt: 'Dawnblade Level 3 sanctum champion wearing winged golden helm and halo ring with radiant blade' },
  'dawnblade-lvl4': { aspectRatio: '1:1', prompt: 'Dawnblade Level 4 ascended seraph paladin with golden angel wings and twin sun-blades' },
  'dawnblade-lvl5': { aspectRatio: '1:1', prompt: 'Dawnblade Level 5 solar-fire templar archon wreathed in golden sun flames holding radiant halberd' },
  'dawnblade-lvl6': { aspectRatio: '1:1', prompt: 'Dawnblade Level 6 mythic six-winged celestial sovereign with blazing solar eclipse halo and sunfire greatsword' },
  'duskweaver-warlock': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Duskweaver, abyssal void warlock archmage with orbiting amethyst astrolabe rings',
  },
  'duskweaver-lvl1': { aspectRatio: '1:1', prompt: 'Duskweaver Level 1 hooded void apprentice holding amethyst orb and obsidian staff' },
  'duskweaver-lvl2': { aspectRatio: '1:1', prompt: 'Duskweaver Level 2 masked shadow-mystic mage surrounded by glowing violet runes' },
  'duskweaver-lvl3': { aspectRatio: '1:1', prompt: 'Duskweaver Level 3 horned astral warlock with crescent eclipse crown and orbiting astrolabe ring' },
  'duskweaver-lvl4': { aspectRatio: '1:1', prompt: 'Duskweaver Level 4 ascended voidweaver mage with dark feathered wings and amethyst rift flames' },
  'duskweaver-lvl5': { aspectRatio: '1:1', prompt: 'Duskweaver Level 5 storm-void archmage wielding cyan lightning and triple violet rune rings' },
  'duskweaver-lvl6': { aspectRatio: '1:1', prompt: 'Duskweaver Level 6 mythic eclipse-nexus sovereign levitating amid cosmic black-hole rifts and lightning wings' },
  'crimsonhorn-vanguard': {
    aspectRatio: '1:1',
    prompt:
      'Dark fantasy trading card portrait of Crimsonhorn, horned crimson-iron abyssal demon vanguard wielding a molten blood-iron battleaxe',
  },
  'crimsonhorn-lvl1': { aspectRatio: '1:1', prompt: 'Crimsonhorn Level 1 young horned half-demon warrior in scarred iron armor with dual cleavers' },
  'crimsonhorn-lvl2': { aspectRatio: '1:1', prompt: 'Crimsonhorn Level 2 spiked blood-iron knight with glowing ruby chest sigil and battleaxe' },
  'crimsonhorn-lvl3': { aspectRatio: '1:1', prompt: 'Crimsonhorn Level 3 towering horned warlord in crimson cloak wielding twin notched war-axes' },
  'crimsonhorn-lvl4': { aspectRatio: '1:1', prompt: 'Crimsonhorn Level 4 ascended bat-winged demon berserker amid rising bloodfire' },
  'crimsonhorn-lvl5': { aspectRatio: '1:1', prompt: 'Crimsonhorn Level 5 hellfire-obsidian warlord covered in glowing molten crimson runes' },
  'crimsonhorn-lvl6': { aspectRatio: '1:1', prompt: 'Crimsonhorn Level 6 mythic infernal vanguard king with blazing crown, giant wings, and molten greataxe' },
  'tidemir-depths': { aspectRatio: '1:1', prompt: 'Dark fantasy abyssal siren leviathan priestess with coral crown and bioluminescent deep sea trident' },
  'tidemir-lvl1': { aspectRatio: '1:1', prompt: 'Tidemir Level 1 aquatic sea-nymph with pearl circlet and shell dagger' },
  'tidemir-lvl2': { aspectRatio: '1:1', prompt: 'Tidemir Level 2 tide siren warrior with coral pauldrons and crystal spear' },
  'tidemir-lvl3': { aspectRatio: '1:1', prompt: 'Tidemir Level 3 abyssal witch summoning dark turquoise whirlpools' },
  'tidemir-lvl4': { aspectRatio: '1:1', prompt: 'Tidemir Level 4 maelstrom priestess flanked by spectral kraken tendrils' },
  'tidemir-lvl5': { aspectRatio: '1:1', prompt: 'Tidemir Level 5 kraken matron in deep abyss armor with glowing cyan runes' },
  'tidemir-lvl6': { aspectRatio: '1:1', prompt: 'Tidemir Level 6 leviathan queen crowned with abyssal starburst holding ocean trident' },
  'zephyra-tempest': { aspectRatio: '1:1', prompt: 'Dark fantasy tempest stalker huntress with recurve storm-bow and crackling lightning arrows' },
  'zephyra-lvl1': { aspectRatio: '1:1', prompt: 'Zephyra Level 1 wind scout in leather falconer tunic with hunting bow' },
  'zephyra-lvl2': { aspectRatio: '1:1', prompt: 'Zephyra Level 2 gale huntress in teal-feathered mail with glowing quiver' },
  'zephyra-lvl3': { aspectRatio: '1:1', prompt: 'Zephyra Level 3 storm strider with twin electrified daggers and wind aura' },
  'zephyra-lvl4': { aspectRatio: '1:1', prompt: 'Zephyra Level 4 cyclone ranger with lightning falcon wings drawing stormbow' },
  'zephyra-lvl5': { aspectRatio: '1:1', prompt: 'Zephyra Level 5 tempest bastion paladin in storm-plate with crackling arc shield' },
  'zephyra-lvl6': { aspectRatio: '1:1', prompt: 'Zephyra Level 6 sky sovereign goddess with blazing electrical wings and thunder crown' },
  'gravehowl-nether': { aspectRatio: '1:1', prompt: 'Dark fantasy shadow beast wolf with glowing violet spectral fur and netherfire fangs' },
  'gravehowl-lvl1': { aspectRatio: '1:1', prompt: 'Gravehowl Level 1 nether pup with misty black fur and glowing violet eyes' },
  'gravehowl-lvl2': { aspectRatio: '1:1', prompt: 'Gravehowl Level 2 bone stalker shadow wolf with ribbed skeletal spine' },
  'gravehowl-lvl3': { aspectRatio: '1:1', prompt: 'Gravehowl Level 3 shadow howler beast atop a jagged necrotic cliff' },
  'gravehowl-lvl4': { aspectRatio: '1:1', prompt: 'Gravehowl Level 4 spectral alpha direwolf wreathed in violet hellfire' },
  'gravehowl-lvl5': { aspectRatio: '1:1', prompt: 'Gravehowl Level 5 nether cerberus beast with multiple blazing spirit heads' },
  'gravehowl-lvl6': { aspectRatio: '1:1', prompt: 'Gravehowl Level 6 abyssal fenrir king crowned with shadow runes tearing open a void rift' },
  'ironvow-steelforge': { aspectRatio: '1:1', prompt: 'Dark fantasy runic steelforge golem colossus with molten bronze furnace core' },
  'ironvow-lvl1': { aspectRatio: '1:1', prompt: 'Ironvow Level 1 bronze sentry automaton with glowing clockwork eye' },
  'ironvow-lvl2': { aspectRatio: '1:1', prompt: 'Ironvow Level 2 steam enforcer golem in riveted iron plates' },
  'ironvow-lvl3': { aspectRatio: '1:1', prompt: 'Ironvow Level 3 forge warder with glowing magma veins and war hammer' },
  'ironvow-lvl4': { aspectRatio: '1:1', prompt: 'Ironvow Level 4 runic automaton with steam exhausts and heavy anvil fists' },
  'ironvow-lvl5': { aspectRatio: '1:1', prompt: 'Ironvow Level 5 dreadnought colossus covered in ancient earth runes' },
  'ironvow-lvl6': { aspectRatio: '1:1', prompt: 'Ironvow Level 6 primeval titan fortress golem with molten lightning reactor' },
  'pyresoul-solstice': { aspectRatio: '1:1', prompt: 'Dark fantasy solar phoenix firebird with radiant golden feathers and incandescent solar flames' },
  'pyresoul-lvl1': { aspectRatio: '1:1', prompt: 'Pyresoul Level 1 ash hatchling with embers glowing between fledgling wings' },
  'pyresoul-lvl2': { aspectRatio: '1:1', prompt: 'Pyresoul Level 2 cinder fledgling rising from a basalt pyre' },
  'pyresoul-lvl3': { aspectRatio: '1:1', prompt: 'Pyresoul Level 3 solar firebird soaring with twin trailing flame crests' },
  'pyresoul-lvl4': { aspectRatio: '1:1', prompt: 'Pyresoul Level 4 solstice phoenix with sweeping four-winged fire pinions' },
  'pyresoul-lvl5': { aspectRatio: '1:1', prompt: 'Pyresoul Level 5 crowned sunhawk archon engulfed in golden thermonuclear flares' },
  'pyresoul-lvl6': { aspectRatio: '1:1', prompt: 'Pyresoul Level 6 supernova sovereign phoenix queen crowned with cosmic solar ring' },
  'drakos-depths': { aspectRatio: '1:1', prompt: 'Dark fantasy magma drake wreathed in volcanic embers and obsidian scales' },
  'drakos-lvl1': { aspectRatio: '1:1', prompt: 'Drakos Level 1 magma hatchling wyrmling glowing with ember fissures' },
  'drakos-lvl2': { aspectRatio: '1:1', prompt: 'Drakos Level 2 cinder berserker drake with horned basalt plating' },
  'drakos-lvl3': { aspectRatio: '1:1', prompt: 'Drakos Level 3 inferno drake roaring amid volcanic firestorms' },
  'drakos-lvl4': { aspectRatio: '1:1', prompt: 'Drakos Level 4 magma warlord dragon with blazing ember wings' },
  'drakos-lvl5': { aspectRatio: '1:1', prompt: 'Drakos Level 5 hellfire titan wyrm armored in molten obsidian crust' },
  'drakos-lvl6': { aspectRatio: '1:1', prompt: 'Drakos Level 6 mythic inferno dragon king crowned with solar magma horns' },
  'valoris-tempest': { aspectRatio: '1:1', prompt: 'Dark fantasy solar seraph paladin in gilded celestial armor with luminous blade' },
  'valoris-lvl1': { aspectRatio: '1:1', prompt: 'Valoris Level 1 dawn squire clad in radiant silver-gold armor' },
  'valoris-lvl2': { aspectRatio: '1:1', prompt: 'Valoris Level 2 sun knight raising a consecrated radiant shield' },
  'valoris-lvl3': { aspectRatio: '1:1', prompt: 'Valoris Level 3 sanctum templar haloed in bright solar runes' },
  'valoris-lvl4': { aspectRatio: '1:1', prompt: 'Valoris Level 4 seraph champion spreading luminous golden war wings' },
  'valoris-lvl5': { aspectRatio: '1:1', prompt: 'Valoris Level 5 solar archon sentinel forged in celestial flame' },
  'valoris-lvl6': { aspectRatio: '1:1', prompt: 'Valoris Level 6 mythic celestial sovereign crowned with blazing sun-halo' },
  'umbris-nether': { aspectRatio: '1:1', prompt: 'Dark fantasy void reaver dragon wreathed in astral purple lightning' },
  'umbris-lvl1': { aspectRatio: '1:1', prompt: 'Umbris Level 1 void novice stalking in obsidian shadow mist' },
  'umbris-lvl2': { aspectRatio: '1:1', prompt: 'Umbris Level 2 shadow stalker armored in amethyst-lit abyssal scales' },
  'umbris-lvl3': { aspectRatio: '1:1', prompt: 'Umbris Level 3 astral warlock channeling void rifts and crystal claws' },
  'umbris-lvl4': { aspectRatio: '1:1', prompt: 'Umbris Level 4 void executioner spreading jagged nether wings' },
  'umbris-lvl5': { aspectRatio: '1:1', prompt: 'Umbris Level 5 abyss lord surrounded by crackling void storm lightning' },
  'umbris-lvl6': { aspectRatio: '1:1', prompt: 'Umbris Level 6 mythic eclipse sovereign commanding cosmic abyssal energy' },
};
