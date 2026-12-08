class MonsterDefinition {
  id: any;
  name: string;
  size: string;
  alignment: Array<any>;
  cr: number;
  crInLair?: number;
  crInCoven?: number;
  ac?: string;
  hp?: any;
  speed?: any;
  type?: any;
  source?: string;
  str?: number;
  dex?: number;
  con?: number;
  int?: number;
  wis?: number;
  cha?: number;
  save?: any;
  immune?: any;
  conditionImmune?: any;
  spellcasting?: any;
  skill?: any;
  resist?: any;
  vulnerable?: any;
  senses?: string;
  passive?: number;
  languages?: string;
  trait?: Array<any>;
  action?: Array<any>;
  legendary?: Array<any>;
  page?: number;
  img?: string;

  constructor(
    name: string,
    size: string,
    alignment: Array<any>,
    cr: number,
    crInLair?: number,
    crInCoven?: number,
    ac?: string,
    hp?: any,
    speed?: any,
    type?: any,
    source?: string,
    page?: number,
    resist?: any,
    vulnerable?: any,
    senses?: string,
    passive?: number,
    str?: number,
    dex?: number,
    con?: number,
    int?: number,
    wis?: number,
    cha?: number,
    save?: any,
    immune?: any,
    conditionImmune?: any,
    spellcasting?: any,
    skill?: any,
    languages?: string,
    trait?: Array<any>,
    action?: Array<any>,
    legendary?: Array<any>,
    img?: string
  ) {
    this.name = name;
    this.ac = ac;
    this.hp = hp;
    this.size = size;
    this.type = type;
    this.source = source;
    this.alignment = alignment;
    this.speed = speed;
    this.str = str;
    this.dex = dex;
    this.con = con;
    this.int = int;
    this.wis = wis;
    this.cha = cha;
    this.save = save;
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
    this.crInLair = crInLair;
    this.crInCoven = crInCoven;
    this.trait = trait;
    this.action = action;
    this.page = page;
    this.legendary = legendary;
    this.img = img;
  }
}

export default MonsterDefinition;
