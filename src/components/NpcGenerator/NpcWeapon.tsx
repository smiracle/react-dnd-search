export default class NpcWeapon {
  name: string;
  range1: number;
  weaponCategory: string;
  dmgType: string;
  property: Array<string>;
  dmg1: string;
  dmg2?: string;
  dmgBonus?: number;
  toHitBonus?: number;
  entries?: Array<String>;

  constructor(
    name: string,
    range1: number,
    weaponCategory: string,
    dmgType: string,
    property: Array<string>,
    dmg1: string,
    dmg2?: string,
    dmgBonus?: number,
    toHitBonus?: number,
    entries?: Array<string>
  ) {
    this.name = name;
    this.range1 = range1;
    this.weaponCategory = weaponCategory;
    this.dmgType = dmgType;
    this.property = property;
    this.dmg1 = dmg1;
    this.dmg2 = dmg2;
    this.dmgBonus = dmgBonus;
    this.toHitBonus = toHitBonus;
    this.entries = entries;
  }
}
