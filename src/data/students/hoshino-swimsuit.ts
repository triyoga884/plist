import type { Student } from '../../types/student';

export const hoshinoSwimsuit: Student = {
  slug: 'hoshino-swimsuit',
  name: 'Hoshino',
  variant: 'Swimsuit',
  school: 'Abydos',
  club: 'Foreclosure Task Force',
  weaponType: 'SG',
  squad: 'Striker',
  role: 'Support',
  position: 'Front',
  attackType: 'Explosive',
  defenseType: 'Special',
  baseRarity: 3,
  currentStars: 5,
  level: 90,
  bondRank: 32,
  terrain: {
    urban: 'B',
    outdoor: 'SS',
    indoor: 'B',
  },
  assets: {
    avatar: '/images/students/hoshino-swimsuit/avatar.svg',
    portrait: '/images/students/hoshino-swimsuit/portrait.svg',
  },
  skills: {
    ex: {
      name: 'Hot Beach',
      level: 5,
      maxLevel: 5,
      cost: 5,
      description:
        'Creates a circular zone around self for 50s. Allies within the zone gain +38.5% ATK and +99% Explosive Effectiveness.',
    },
    basic: {
      name: 'Wait, Take This!',
      level: 10,
      maxLevel: 10,
      description:
        'Every 40s, deals 344% of ATK as DMG to 1 enemy and recovers 192% of Healing as HP to self.',
    },
    enhanced: {
      name: 'Summer Vacation Preparedness+',
      level: 10,
      maxLevel: 10,
      upgraded: true,
      upgradeSource: 'UE2',
      description:
        'Increases DEF by 26.6%, ATK by 14%, and additionally increases ATK by 380.',
    },
    sub: {
      name: 'The Sea is Calling!',
      level: 10,
      maxLevel: 10,
      description:
        'While EX Skill is active, increases Cost Recovery by 684.',
    },
  },
  equipment: [
    {
      slot: 1,
      category: 'Hat',
      tier: 9,
      level: 65,
      bonusSummary: 'ATK +45%, CRIT DMG +2000',
    },
    {
      slot: 2,
      category: 'Bag',
      tier: 9,
      level: 65,
      bonusSummary: 'Max HP +11500, DEF +1400',
    },
    {
      slot: 3,
      category: 'Charm',
      tier: 9,
      level: 65,
      bonusSummary: 'CRIT RES +400, CC RES +42%',
    },
  ],
  uniqueWeapon: {
    unlocked: true,
    name: 'Eye of Horus',
    stars: 3,
    level: 50,
    maxLevel: 50,
    bonusHp: 5610,
    bonusAtk: 590,
    bonusHealing: 420,
    ue2Effect: 'Upgrades Enhanced Skill to Summer Vacation Preparedness+ (adds flat ATK +380).',
    ue3Terrain: 'Outdoor',
    ue3TerrainRank: 'SS',
  },
  profile: {
    fullName: 'Takanashi Hoshino',
    age: '17',
    birthday: 'January 2',
    height: '145 cm',
    hobbies: 'Taking naps, lounging around',
    cv: 'Yumiri Hanamori',
    illustrator: '9ml',
    quote:
      'Uhe~ This beach is so nice and warm... Just let this old lady take a quick nap, okay Sensei?',
    bio: 'The lazy-going chairwoman of the Abydos Foreclosure Task Force who came to the beach to enjoy a rare summer vacation. Despite her laid-back attitude, she remains a formidable frontline protector with her trusty shotgun, Eye of Horus.',
  },
};
