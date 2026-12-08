class ItemDefinition {
  name: string;
  type: string;
  entries: Array<string>;
  ac?: number;
  age?: string;
  ammunition?: boolean;
  carryingcapacity?: string;
  dmg1?: string;
  dmg2?: string;
  dmgType?: string;
  hp?: number;
  img?: string;
  immune?: string;
  isVariant?: boolean;
  page?: number;
  property?: Array<string>;
  range?: string;
  rarity?: string;
  reload?: number;
  reqAttune?: string;
  resist?: string;
  size?: string;
  speed?: string;
  source?: string;
  strength?: string;
  technology?: string;
  value?: number;
  weaponCategory?: string;
  weight?: string;
  wondrous?: boolean;

  constructor(
    name: string,
    type: string,
    entries: string[],
    ac?: number,
    age?: string,
    ammunition?: boolean,
    carryingcapacity?: string,
    dmg1?: string,
    dmg2?: string,
    dmgType?: string,
    hp?: number,
    img?: string,
    immune?: string,
    isVariant?: boolean,
    page?: number,
    property?: string[],
    range?: string,
    rarity?: string,
    reload?: number,
    reqAttune?: string,
    resist?: string,
    size?: string,
    speed?: string,
    source?: string,
    strength?: string,
    technology?: string,
    value?: number,
    weaponCategory?: string,
    weight?: string,
    wondrous?: boolean
  ) {
    this.name = name;
    this.type = type;
    this.entries = entries;
    this.ac = ac;
    this.age = age;
    this.ammunition = ammunition;
    this.carryingcapacity = carryingcapacity;
    this.hp = hp;
    this.img = img;
    this.immune = immune;
    this.isVariant = isVariant;
    this.value = value;
    this.weight = weight;
    this.property = property;
    this.dmg1 = dmg1;
    this.dmg2 = dmg2;
    this.dmgType = dmgType;
    this.page = page;
    this.range = range;
    this.rarity = rarity;
    this.reload = reload;
    this.reqAttune = reqAttune;
    this.resist = resist;
    this.size = size;
    this.speed = speed;
    this.strength = strength;
    this.source = source;
    this.technology = technology;
    this.weaponCategory = weaponCategory;
    this.wondrous = wondrous;
  }
}

export default ItemDefinition;
