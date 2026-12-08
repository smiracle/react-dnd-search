class ChallengeRatingDefinition {
  cr: number;
  proficiencyBonus: number;
  ac: number;
  hpMin: number;
  hpMax: number;
  accuracyBonus: number;
  damageMin: number;
  damageMax: number;
  saveDc: number;

  constructor(
    cr: number,
    proficiencyBonus: number,
    ac: number,
    hpMin: number,
    hpMax: number,
    accuracyBonus: number,
    damageMin: number,
    damageMax: number,
    saveDc: number
  ) {
    this.cr = cr;
    this.proficiencyBonus = proficiencyBonus;
    this.ac = ac;
    this.hpMin = hpMin;
    this.hpMax = hpMax;
    this.accuracyBonus = accuracyBonus;
    this.damageMin = damageMin;
    this.damageMax = damageMax;
    this.saveDc = saveDc;
  }
}

export default ChallengeRatingDefinition;
