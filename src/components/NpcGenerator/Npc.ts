class Npc {
  name: string;
  size: string;
  alignment: string;
  possibleAlignments: Array<string>;
  weaponProgression: Array<string>;
  statPriority: Array<string>;
  cr: number;
  level: number;
  hp: any;
  hitDie: number;
  ac: number;
  str: number;
  dex: number;
  con: number;
  int: number;
  wis: number;
  cha: number;
  saveDc: number;
  speed: any;
  type: any;
  bond: string;
  ideals: string;
  flaws: string;
  mannerisms: string;
  demeanor: string;
  physicalTraits: string;
  randomFact: string;
  randomLoot: string;
  immune?: any;
  conditionImmune?: any;
  spellcasting?: any;
  skill?: any;
  resist?: any;
  vulnerable?: any;
  senses?: string;
  passive?: number;
  languages?: string;
  entries?: Array<string>;
  action?: Array<any>;
  legendary?: Array<any>;

  constructor(
    name: string,
    size: string,
    alignment: string,
    possibleAlignments: Array<string>,
    cr: number,
    level: number,
    hp: number,
    hitDie: number,
    ac: number,
    weaponProgression: Array<string>,
    statPriority: Array<string>,
    str: number,
    dex: number,
    con: number,
    int: number,
    wis: number,
    cha: number,
    saveDc: number,
    speed?: any,
    type?: any,
    resist?: any,
    vulnerable?: any,
    senses?: string,
    passive?: number,
    immune?: any,
    conditionImmune?: any,
    spellcasting?: any,
    skill?: any,
    languages?: string,
    entries?: Array<string>,
    action?: Array<any>,
    legendary?: Array<any>
  ) {
    this.name = name;
    this.level = level;
    this.hp = hp;
    this.hitDie = hitDie;
    this.ac = ac;
    this.weaponProgression = weaponProgression;
    this.size = size;
    this.alignment = alignment;
    this.type = type;
    this.possibleAlignments = possibleAlignments;
    this.statPriority = statPriority;
    this.str = str;
    this.dex = dex;
    this.con = con;
    this.int = int;
    this.wis = wis;
    this.cha = cha;
    this.saveDc = saveDc;
    this.speed = speed;

    this.bond = "";
    this.ideals = "";
    this.flaws = "";
    this.mannerisms = "";
    this.demeanor = "";
    this.physicalTraits = "";
    this.randomFact = "";
    this.randomLoot = "";

    this.immune = immune;
    this.conditionImmune = conditionImmune;
    this.spellcasting = spellcasting;
    this.skill = skill;
    this.resist = resist;
    this.vulnerable = vulnerable;
    this.senses = senses;
    this.passive = passive;
    this.languages = languages;
    this.cr = cr;
    this.entries = entries;
    this.action = action;
    this.legendary = legendary;
  }
}

export default Npc;
