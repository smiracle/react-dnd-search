import { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import diceIcon from "../../images/svgs/dice.svg";
import strongIcon from "../../images/svgs/strong.svg";
import weakIcon from "../../images/svgs/weak.svg";
import Npc from "./Npc";
import Archetypes from "./Archetypes";
import DescriptionProperty from "../DescriptionProperty";
import ChallengeRatingDefinition from "./ChallengeRatingDefinition";
import NpcCalculator from "./NpcCalculator";
import IStatSnapshot from "./IStatSnapshot";
import TraitsData from "../../data/npc-traits.json";
import NpcWeapon from "./NpcWeapon";
import {
  getRandom,
  getStatModifier,
  getStatModifierString,
  getStringRecursive,
  getLowerCr,
  getHigherCr,
  getNearestCr,
  getProficiencyBonus,
} from "../Utility";

interface NpcGeneratorProps {
  archetypes: Array<Npc>;
  challengeRatingMap: Map<number, ChallengeRatingDefinition>;
  weaponsMap: Map<string, NpcWeapon>;
  npcCalculator: NpcCalculator;
}

export default function NpcGenerator(props: NpcGeneratorProps) {
  const [name, setName] = useState("");
  const [archetypeKey, setArchetypeKey] = useState(0);
  const [race, setRace] = useState("");
  const [gender, setGender] = useState("");

  const [calculatedCr, setCalculatedCr] = useState(0);
  const [calculatedOffensiveCr, setCalculatedOffensiveCr] = useState(0);
  const [calculatedDefensiveCr, setCalculatedDefensiveCr] = useState(0);
  const [calculatedProficiencyBonus, setCalculatedProficiencyBonus] =
    useState(0);
  const [calculatedLevel, setCalculatedLevel] = useState(0);
  const [calculatedAc, setCalculatedAc] = useState(0);
  const [calculatedHp, setCalculatedHp] = useState(0);
  const [calculatedAccuracyBonus, setCalculatedAccuracyBonus] = useState(0);
  const [calculatedSaveDc, setCalculatedSaveDc] = useState(0);

  const [strength, setStrength] = useState(0);
  const [dexterity, setDexterity] = useState(0);
  const [constitution, setConstitution] = useState(0);
  const [intelligence, setIntelligence] = useState(0);
  const [wisdom, setWisdom] = useState(0);
  const [charisma, setCharisma] = useState(0);
  const [weapon, setWeapon] = useState("Unarmed");
  const [speed, setSpeed] = useState("");
  const [actions, setActions] = useState("");
  const [entries, setEntries] = useState("(None)");

  const [bond, setBond] = useState("");
  const [ideals, setIdeals] = useState("");
  const [flaws, setFlaws] = useState("");
  const [mannerisms, setMannerisms] = useState("");
  const [demeanor, setDemeanor] = useState("");
  const [physicalTraits, setPhysicalTraits] = useState("");
  const [randomFact, setRandomFact] = useState("");
  const [randomLoot, setRandomLoot] = useState("");

  const [lockedArray, setLockedArray] = useState(new Array<boolean>(24));
  const [statStack, setStatStack] = useState(new Array<IStatSnapshot>());

  const enum Rows {
    Name = 0,
    Archetype,
    Gender,
    Race,
    Cr,
    Hp,
    Ac,
    Weapon,
    SaveDc,
    Speed,
    Bond,
    Ideals,
    Flaws,
    Mannerisms,
    Demeanor,
    PhyiscalTraits,
    RandomFact,
    RandomLoot,
  }

  const randomize = () => {
    if (props.archetypes.length === 0 || !props.archetypes[archetypeKey]) {
      throw new Error("Randomize should not be called without archetypes");
    }
    setStatStack(new Array<IStatSnapshot>());

    if (!lockedArray[Rows.Name]) {
      setName(props.npcCalculator.getRandomName(race, gender));
    }
    if (!lockedArray[Rows.Race]) {
      setRace(props.npcCalculator.getRandomRace());
    }
    if (!lockedArray[Rows.Gender]) {
      setGender(props.npcCalculator.getRandomGender());
    }
    let newArchetypeKey = archetypeKey || 0;
    if (!lockedArray[Rows.Archetype]) {
      setArchetypeKey(props.npcCalculator.getRandomArchetypeKey());
    }

    randomizeArchetypeDependentData(newArchetypeKey);

    if (!lockedArray[Rows.Bond]) {
      setBond(props.npcCalculator.getRandomBond());
    }
    if (!lockedArray[Rows.Ideals]) {
      setIdeals(getRandom(TraitsData.Ideals));
    }
    if (!lockedArray[Rows.Flaws]) {
      setFlaws(getRandom(TraitsData.Flaws));
    }
    if (!lockedArray[Rows.Mannerisms]) {
      setMannerisms(getRandom(TraitsData.Mannerisms));
    }
    if (!lockedArray[Rows.Demeanor]) {
      setDemeanor(getRandom(TraitsData.Demeanor));
    }
    if (!lockedArray[Rows.PhyiscalTraits]) {
      setPhysicalTraits(getRandom(TraitsData.PhysicalTraits));
    }
    if (!lockedArray[Rows.RandomFact]) {
      setRandomFact(getRandom(TraitsData.RandomFact));
    }
    if (!lockedArray[Rows.RandomLoot]) {
      setRandomLoot(getRandom(TraitsData.RandomLoot));
    }
  };

  const randomizeArchetypeDependentData = (newArchetypeKey: number) => {
    const archetype = props.archetypes[newArchetypeKey];
    if (!lockedArray[Rows.Cr]) {
      setCalculatedCr(archetype.cr);
    }
    setCalculatedLevel(archetype.level);
    setCalculatedProficiencyBonus(getProficiencyBonus(archetype.level));
    setCalculatedSaveDc(archetype.saveDc);
    setCalculatedHp(archetype.hp);
    setCalculatedAc(archetype.ac);
    setSpeed(getStringRecursive("", 0, archetype.speed));

    if (archetype.entries) {
      setEntries(getStringRecursive("", 0, archetype.entries));
    } else {
      setEntries("(None)");
    }

    let weaponName = weapon;
    if (!lockedArray[Rows.Weapon]) {
      weaponName = archetype.weaponProgression[0];
      handleWeaponChange(weaponName);
    }

    setStrength(archetype.str);
    setDexterity(archetype.dex);
    setConstitution(archetype.con);
    setIntelligence(archetype.int);
    setWisdom(archetype.wis);
    setCharisma(archetype.cha);

    recalculateCr();
  };

  const makeStronger = () => {
    if (isAtStatLimit() || calculatedLevel >= 30) {
      return;
    }
    let archetype = props.archetypes[archetypeKey];
    let snapshot: IStatSnapshot = {
      level: calculatedLevel,
      proficiencyBonus: calculatedProficiencyBonus,
      ac: calculatedAc,
      hp: calculatedHp,
      accuracyBonus: calculatedAccuracyBonus,
      saveDc: calculatedSaveDc,
      str: strength,
      dex: dexterity,
      con: constitution,
      int: intelligence,
      wis: wisdom,
      cha: charisma,
    };
    let crDefinition: ChallengeRatingDefinition =
      props.challengeRatingMap.get(calculatedCr)!;

    // Increase defense
    let hitDie = archetype.hitDie;
    snapshot.hp = calculatedHp + hitDie / 2 + 1 + getStatModifier(constitution);
    if (crDefinition.ac - calculatedAc > 2) {
      snapshot.ac = Math.min(calculatedAc + 1, crDefinition.ac);
    }

    // Increase offense
    const equippedWeapon: NpcWeapon = props.weaponsMap.get(weapon)!;
    if (!equippedWeapon) {
      throw new Error(weapon + " could not be found in props");
    }
    if (
      crDefinition.damageMin > getMinDamage(equippedWeapon) &&
      !lockedArray[Rows.Weapon]
    ) {
      // Only equip stronger weapon if the row is unlocked
      equipStrongerWeapon(equippedWeapon, props.archetypes[archetypeKey]);
    }

    if (crDefinition.accuracyBonus - calculatedAccuracyBonus > 1) {
      snapshot.accuracyBonus = Math.min(
        calculatedAccuracyBonus + 1,
        crDefinition.accuracyBonus
      );
    }

    snapshot.level = calculatedLevel;
    let hpThreshold = crDefinition!.hpMax;
    if (snapshot.hp >= hpThreshold) {
      // A new cr threshold was reached
      increaseWeightedRandomStat(snapshot);
      snapshot.level = calculatedLevel + 1;
      if (
        archetype.spellcasting &&
        archetype.statPriority[0] !== "str" &&
        archetype.statPriority[0] !== "dex"
      ) {
        snapshot.saveDc =
          8 +
          getProficiencyBonus(snapshot.level) +
          getStatModifier(getStatByString(archetype.statPriority[0]));
      } else {
        snapshot.saveDc = calculatedSaveDc;
      }
    }

    applyStatSnapshot(snapshot);
    setStatStack([...statStack, snapshot]);
    recalculateCr();
  };

  const recalculateCr = () => {
    let oCr = getOffensiveCr();
    let dCr = getDefensiveCr();
    setCalculatedOffensiveCr(oCr);
    setCalculatedDefensiveCr(dCr);
    setCalculatedCr(getNearestCr((oCr + dCr) / 2));
  };

  const makeWeaker = () => {
    if (statStack.length > 1) {
      let snapshot = statStack[statStack.length - 2];
      applyStatSnapshot(snapshot);
      setStatStack(statStack.slice(0, statStack.length - 1));

      const equippedWeapon: NpcWeapon = props.weaponsMap.get(weapon)!;
      if (equippedWeapon === undefined) {
        throw new Error(weapon + " could not be found in props");
      }
      recalculateCr();
      let crDefinition: ChallengeRatingDefinition =
        props.challengeRatingMap.get(calculatedCr)!;
      if (crDefinition.damageMax < getMaxDamage(equippedWeapon)) {
        equipWeakerWeapon(equippedWeapon);
      }
      recalculateCr();
    }
  };

  const handleWeaponChange = (weaponValue: string) => {
    setWeapon(weaponValue);
    setActions(getActionsString(weaponValue));
    recalculateCr();
  };

  const getActionsString = (weaponValue: string) => {
    let s = "";
    let equippedWeapon: NpcWeapon = props.weaponsMap.get(weaponValue)!;
    if (equippedWeapon === undefined) {
      throw new Error(weapon + " could not be found in props");
    }
    const rangeType = equippedWeapon.range1 > 5 ? "Ranged" : "Melee";
    const isReach = equippedWeapon.property.includes("R");
    const isFinesse = equippedWeapon.property.includes("F");
    let toHit = equippedWeapon.toHitBonus ?? 0;
    let dmgBonus = equippedWeapon.dmgBonus ?? 0;
    let dmgString = equippedWeapon.dmg2
      ? equippedWeapon.dmg2
      : equippedWeapon.dmg1;
    if (isFinesse && dexterity > strength) {
      toHit += getStatModifier(dexterity);
      dmgBonus += getStatModifier(dexterity);
    } else {
      toHit += getStatModifier(strength);
      dmgBonus += getStatModifier(strength);
    }

    s +=
      equippedWeapon.name +
      ": " +
      rangeType +
      " Weapon Attack: " +
      "+" +
      (toHit === 0 ? "" : toHit + " to hit,") +
      (isReach ? " reach 10 ft.," : " reach 5 ft.,") +
      " one target. " +
      "Hit: " +
      dmgString +
      " " +
      (dmgBonus === 0 ? "" : "+" + dmgBonus + " ") +
      equippedWeapon.dmgType.toLowerCase() +
      " damage.";

    if (equippedWeapon.entries) {
      s += getStringRecursive("</br> ", 0, equippedWeapon.entries);
    }

    if (props.archetypes[archetypeKey].spellcasting) {
      let fullSpellcastingString = getStringRecursive(
        "</br></br>Spellcasting. ",
        0,
        props.archetypes[archetypeKey].spellcasting
      );
      s += fullSpellcastingString;
    }
    return s;
  };

  const equipStrongerWeapon = (equippedWeapon: NpcWeapon, archetype: Npc) => {
    let newWeaponName = weapon;
    let index = -1;
    for (let i = 0; i < archetype.weaponProgression.length - 1; i++) {
      if (archetype.weaponProgression[i] === equippedWeapon.name) {
        index = i + 1;
      }
    }
    if (index !== -1) {
      let newWeapon: NpcWeapon = props.weaponsMap.get(
        archetype.weaponProgression[index]
      )!;
      newWeaponName = newWeapon.name;
      handleWeaponChange(newWeaponName);
    }
    return newWeaponName;
  };

  const equipWeakerWeapon = (equippedWeapon: NpcWeapon) => {
    let newWeaponName = weapon;
    if (lockedArray[Rows.Weapon]) {
      // Don't change anything if weapon is locked by the user.
      return newWeaponName;
    }
    let index = -1;
    for (
      let i = 1;
      i < props.archetypes[archetypeKey].weaponProgression.length - 1;
      i++
    ) {
      if (
        props.archetypes[archetypeKey].weaponProgression[i] ===
        equippedWeapon.name
      ) {
        index = i - 1;
      }
    }
    if (index !== -1) {
      let newWeapon: NpcWeapon = props.weaponsMap.get(
        props.archetypes[archetypeKey].weaponProgression[index]
      )!;
      newWeaponName = newWeapon.name;
      handleWeaponChange(newWeapon.name);
    }
    return newWeaponName;
  };

  const getMaxDamage = (equippedWeapon: NpcWeapon) => {
    const isFinesse = equippedWeapon.property.includes("F");
    let maxDamage = 0;
    let dmgBonus = equippedWeapon.dmgBonus ?? 0;
    if (isFinesse && dexterity > strength) {
      dmgBonus += getStatModifier(dexterity);
    } else {
      dmgBonus += getStatModifier(strength);
    }
    let dmg1Arr = equippedWeapon.dmg1.split("d");
    let dmg1 = Number(dmg1Arr[0]) * Number(dmg1Arr[1]);
    let dmg2 = 0;
    if (equippedWeapon.dmg2) {
      let dmg2Arr = equippedWeapon.dmg2 ? equippedWeapon.dmg2.split("d") : [];
      if (dmg2Arr.length > 1) {
        dmg2 = Number(dmg2Arr[0]) * Number(dmg2Arr[1]);
      }
    }
    let physDamage = Math.max(dmg1, dmg2);
    return Math.max(maxDamage, physDamage + dmgBonus);
  };

  const getMinDamage = (equippedWeapon: NpcWeapon) => {
    let minDamage = 0;
    const isFinesse = equippedWeapon.property.includes("F");
    let dmgBonus = equippedWeapon.dmgBonus ?? 0;
    if (isFinesse && dexterity < strength) {
      dmgBonus += getStatModifier(dexterity);
    } else {
      dmgBonus += getStatModifier(strength);
    }
    let dmg1Arr = equippedWeapon.dmg1.split("d");

    let dmg1 = Number(dmg1Arr[0]) + dmgBonus;
    minDamage = dmg1;
    let dmg2 = 0;
    if (equippedWeapon.dmg2) {
      let dmg2Arr = equippedWeapon.dmg2 ? equippedWeapon.dmg2.split("d") : [];
      if (dmg2Arr.length > 1) {
        dmg2 = Number(dmg2Arr[0]) + dmgBonus;
      }
      if (dmg2 > 0 && dmg2 < dmg1) {
        minDamage = dmg2;
      }
    }
    return minDamage;
  };

  const getAverageDamage = (weaponValue: string) => {
    let equippedWeapon: NpcWeapon = props.weaponsMap.get(weaponValue)!;
    let max = getMaxDamage(equippedWeapon);
    let min = getMinDamage(equippedWeapon);
    let average = Math.round((max - min) / 2);
    return average;
  };

  // const getAverageSpellcastingDamage = () => {
  //   let archetype = props.archetypes[archetypeKey];
  //   if (!archetype.spellcasting) {
  //     return 0;
  //   }
  //   let spellSlotCount = 0;
  //   archetype.spellcasting.map((element: any) => {
  //     if (element.spells) {
  //       spellSlotCount = Object.keys(element.spells).length;
  //     }
  //     return null;
  //   });

  //   //https://rpg.stackexchange.com/questions/192277/approximately-how-much-damage-should-a-concentration-spell-do-each-round-to-be-b
  //   switch (spellSlotCount) {
  //     case 0:
  //       return 0;
  //     case 1:
  //       return 4;
  //     case 2:
  //       return 7;
  //     case 3:
  //       return 9;
  //     case 4:
  //       return 15;
  //     case 5:
  //       return 17;
  //     case 6:
  //       return 21;
  //     case 7:
  //       return 28;
  //     case 8:
  //       return 30;
  //     case 9:
  //       return 31;
  //     case 10:
  //       return 40;
  //     default:
  //       throw new Error("Invalid number of spell slots " + spellSlotCount);
  //   }
  // };

  const getAcAdjustedCr = (currentCr: number, crDefinitionAc: number) => {
    let acDiff = Math.floor((calculatedAc - crDefinitionAc) / 2);
    let isPositiveDiff = acDiff > 0;
    let adjustedCr = currentCr;
    if (isPositiveDiff) {
      for (let i = 0; i < acDiff; i++) {
        adjustedCr = getHigherCr(adjustedCr);
      }
    } else {
      for (let i = 0; i > acDiff; i--) {
        adjustedCr = getLowerCr(adjustedCr);
      }
    }
    return adjustedCr;
  };

  const getOffensiveCr = () => {
    let index = 0.125;
    let archetype = props.archetypes[archetypeKey];
    let def = props.challengeRatingMap.get(index)!;
    let averageWeaponDamage = getAverageDamage(weapon);
    if (archetype.spellcasting) {
      // Base offense on Save DC
      if (calculatedSaveDc <= 12) {
        return index;
      }

      for (let i = 0; i < 32; i++) {
        def = props.challengeRatingMap.get(index)!;
        if (calculatedSaveDc === def.saveDc) {
          return index;
        } else {
          index = getHigherCr(index);
        }
      }
    } else {
      // Base offense on Weapon damage
      for (let i = 0; i < 32; i++) {
        def = props.challengeRatingMap.get(index)!;
        if (
          averageWeaponDamage >= def.damageMin &&
          averageWeaponDamage <= def.damageMax
        ) {
          return index;
        } else {
          index = getHigherCr(index);
        }
      }
    }

    return index;
  };

  const getDefensiveCr = () => {
    if (props.challengeRatingMap.size === 0) {
      return 0;
    }
    let index = 0.125;
    let def = props.challengeRatingMap.get(index)!;
    if (calculatedHp < def.hpMin) {
      return getAcAdjustedCr(index, Math.max(def.ac, 13));
    }
    for (let i = 0; i < 32; i++) {
      def = props.challengeRatingMap.get(index)!;
      if (calculatedHp >= def.hpMin && calculatedHp <= def.hpMax) {
        return getAcAdjustedCr(index, def.ac);
      } else {
        index = getHigherCr(index);
      }
    }
    return -1;
  };

  const applyStatSnapshot = (snapshot: IStatSnapshot) => {
    setCalculatedHp(snapshot.hp);
    setCalculatedAc(snapshot.ac);
    setCalculatedAccuracyBonus(snapshot.accuracyBonus);
    setCalculatedSaveDc(snapshot.saveDc);
    setStrength(snapshot.str);
    setDexterity(snapshot.dex);
    setConstitution(snapshot.con);
    setIntelligence(snapshot.int);
    setWisdom(snapshot.wis);
    setCharisma(snapshot.cha);
    setCalculatedLevel(snapshot.level);
    setCalculatedProficiencyBonus(getProficiencyBonus(snapshot.level));
  };

  const getStatByString = (statName: string) => {
    switch (statName) {
      case "str":
        return strength;
      case "dex":
        return dexterity;
      case "con":
        return constitution;
      case "int":
        return intelligence;
      case "wis":
        return wisdom;
      case "cha":
        return charisma;
      default:
        throw new Error("invalid stat string");
    }
  };

  const increaseWeightedRandomStat = (snapshot: IStatSnapshot) => {
    switch (
      props.npcCalculator.getWeightedRandomStat(props.archetypes[archetypeKey])
    ) {
      case "str":
        snapshot.str = strength + 1;
        break;
      case "dex":
        snapshot.dex = dexterity + 1;
        break;
      case "con":
        snapshot.con = constitution + 1;
        break;
      case "int":
        snapshot.int = intelligence + 1;
        break;
      case "wis":
        snapshot.wis = wisdom + 1;
        break;
      case "cha":
        snapshot.cha = charisma + 1;
        break;
      default:
        throw new Error("invalid stat string");
    }
    return snapshot;
  };

  const isAtStatLimit = () => {
    return (
      strength >= 30 ||
      dexterity >= 30 ||
      constitution >= 30 ||
      intelligence >= 30 ||
      wisdom >= 30 ||
      charisma >= 30
    );
  };

  const handleLockToggle = (row: Rows) => {
    let newArray = [...lockedArray];
    newArray[row] = !lockedArray[row];
    setLockedArray(newArray);
  };

  useEffect(() => {
    if (name === "" && strength === 0) {
      // Data has not yet been loaded
      lockedArray.fill(false);
      if (props.archetypes.length !== 0) {
        randomize();
      }
    } else {
      // Data has been loaded
      randomizeArchetypeDependentData(archetypeKey);
    }
    if (!lockedArray[Rows.Name]) {
      setName(props.npcCalculator.getRandomName(race, gender));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gender, race, archetypeKey, props.archetypes]);

  return (
    <div>
      <div className="npc-button-div">
        <Button
          variant="dark"
          onClick={() => randomize()}
          className="border-button"
        >
          Randomize!{" "}
          <img
            src={diceIcon}
            alt="randomize"
            className="npc-button-icons filter-white"
          />
        </Button>
        <Button
          variant="dark"
          onClick={() => makeStronger()}
          className="border-button"
        >
          Make stronger
          <img
            src={strongIcon}
            alt="strengthen"
            className="npc-button-icons filter-white"
          />
        </Button>
        <Button
          variant="dark"
          onClick={() => makeWeaker()}
          className="border-button"
        >
          Make weaker
          <img
            src={weakIcon}
            alt="weaken"
            className="npc-button-icons filter-white"
          />
        </Button>
      </div>
      <div className="card-listing-outer">
        <div className="card-listing">
          {strength ? (
            <table className="stats-table">
              <tbody>
                <tr>
                  <th>STR</th>
                  <th>DEX</th>
                  <th>CON</th>
                  <th>INT</th>
                  <th>WIS</th>
                  <th>CHA</th>
                </tr>
                <tr>
                  <td>
                    {strength}({getStatModifierString(strength)})
                  </td>
                  <td>
                    {dexterity}({getStatModifierString(dexterity)})
                  </td>
                  <td>
                    {constitution}({getStatModifierString(constitution)})
                  </td>
                  <td>
                    {intelligence}({getStatModifierString(intelligence)})
                  </td>
                  <td>
                    {wisdom}({getStatModifierString(wisdom)})
                  </td>
                  <td>
                    {charisma}({getStatModifierString(charisma)})
                  </td>
                </tr>
              </tbody>
            </table>
          ) : (
            <></>
          )}
          {props.archetypes.length > 0 && props.archetypes[archetypeKey] && (
            <table className="npc-table">
              <tbody>
                <tr>
                  <th>Characteristic</th>
                  <th>Value</th>
                  <th>Lock</th>
                </tr>
                <tr>
                  <td>Name:</td>
                  <td>
                    <input
                      type="text"
                      value={name ?? ""}
                      onChange={(e) => setName(e.target.value)}
                    ></input>
                  </td>

                  <td>
                    <input
                      type="checkbox"
                      checked={lockedArray[Rows.Name] ?? false}
                      onChange={() => handleLockToggle(Rows.Name)}
                    />
                  </td>
                </tr>

                <tr>
                  <td>Gender:</td>
                  <td>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      checked={lockedArray[Rows.Gender] ?? false}
                      onChange={() => handleLockToggle(Rows.Gender)}
                    />
                  </td>
                </tr>
                <tr>
                  <td>Race:</td>
                  <td>
                    <select
                      value={race}
                      onChange={(e) => setRace(e.target.value)}
                    >
                      <option value="Human">Human</option>
                      <option value="Elf">Elf</option>
                      <option value="Dwarf">Dwarf</option>
                      <option value="Orc">Orc</option>
                    </select>
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      checked={lockedArray[Rows.Race]}
                      onChange={() => handleLockToggle(Rows.Race)}
                    />
                  </td>
                </tr>

                <tr>
                  <td>Archetype:</td>
                  <td>
                    <select
                      value={archetypeKey ?? 0}
                      onChange={(e) => setArchetypeKey(Number(e.target.value))}
                    >
                      <option value={Archetypes.Acolyte}>Acolyte</option>
                      <option value={Archetypes.Cultist}>Cultist</option>
                    </select>
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      checked={lockedArray[Rows.Archetype] ?? false}
                      onChange={() => handleLockToggle(Rows.Archetype)}
                    />
                  </td>
                </tr>

                <tr>
                  <td>Weapon:</td>
                  <td>
                    <select
                      value={weapon}
                      onChange={(e) => handleWeaponChange(e.target.value)}
                    >
                      <option value="Club">Club</option>
                      <option value="Club +1">Club +1</option>
                      <option value="Club +2">Club +2</option>
                      <option value="Club +3">Club +3</option>
                      <option value="Vicious Club">Vicious Club</option>
                      <option value="Scimitar">Scimitar</option>
                      <option value="Scimitar +1">Scimitar +1</option>
                      <option value="Scimitar +2">Scimitar +2</option>
                      <option value="Scimitar +3">Scimitar +3</option>
                      <option value="Vorpal Scimitar +3">
                        Vorpal Scimitar +3
                      </option>
                      <option value="Flame Tongue Scimitar">
                        Flame Tongue Scimitar
                      </option>
                    </select>
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      checked={lockedArray[Rows.Weapon] ?? false}
                      onChange={() => handleLockToggle(Rows.Weapon)}
                    />
                  </td>
                </tr>

                <tr>
                  <td>Challenge:</td>
                  <td>{calculatedCr}</td>
                  <td></td>
                </tr>

                <tr>
                  <td>Offensive cr:</td>
                  <td>{calculatedOffensiveCr}</td>
                  <td></td>
                </tr>

                <tr>
                  <td>Defensive cr:</td>
                  <td>{calculatedDefensiveCr}</td>
                  <td></td>
                </tr>

                <tr>
                  <td>Proficiency Bonus:</td>
                  <td>{calculatedProficiencyBonus}</td>
                  <td></td>
                </tr>

                <tr>
                  <td>Hit Points:</td>
                  <td>{calculatedHp}</td>
                  <td></td>
                </tr>

                <tr>
                  <td>Armor Class:</td>
                  <td>{calculatedAc}</td>
                  <td></td>
                </tr>

                <tr>
                  <td>Save DC:</td>
                  <td>{calculatedSaveDc}</td>
                  <td></td>
                </tr>

                <tr>
                  <td>Speed:</td>
                  <td>{speed}</td>
                  <td></td>
                </tr>
                <tr>
                  <td>Special Traits:</td>
                  <td>
                    <DescriptionProperty data={entries} />
                  </td>
                  <td></td>
                </tr>

                <tr>
                  <td>Actions:</td>
                  <td>
                    <DescriptionProperty data={actions} />
                  </td>
                  <td></td>
                </tr>

                <tr>
                  <td>Bond:</td>
                  <td>
                    <input
                      type="text"
                      value={bond ?? ""}
                      onChange={(e) => setBond(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      checked={lockedArray[Rows.Bond] ?? false}
                      onChange={() => handleLockToggle(Rows.Bond)}
                    />
                  </td>
                </tr>

                <tr>
                  <td>Ideals:</td>
                  <td>
                    <input
                      type="text"
                      value={ideals}
                      onChange={(e) => setIdeals(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      checked={lockedArray[Rows.Ideals]}
                      onChange={() => handleLockToggle(Rows.Ideals)}
                    />
                  </td>
                </tr>

                <tr>
                  <td>Flaws:</td>
                  <td>
                    <input
                      type="text"
                      value={flaws}
                      onChange={(e) => setFlaws(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      checked={lockedArray[Rows.Flaws]}
                      onChange={() => handleLockToggle(Rows.Flaws)}
                    />
                  </td>
                </tr>

                <tr>
                  <td>Mannerisms:</td>
                  <td>
                    {" "}
                    <input
                      type="text"
                      value={mannerisms}
                      onChange={(e) => setMannerisms(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      checked={lockedArray[Rows.Mannerisms]}
                      onChange={() => handleLockToggle(Rows.Mannerisms)}
                    />
                  </td>
                </tr>

                <tr>
                  <td>Demeanor:</td>
                  <td>
                    <input
                      type="text"
                      value={demeanor}
                      onChange={(e) => setDemeanor(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      checked={lockedArray[Rows.Demeanor]}
                      onChange={() => handleLockToggle(Rows.Demeanor)}
                    />
                  </td>
                </tr>

                <tr>
                  <td>Physical Traits:</td>
                  <td>
                    <input
                      type="text"
                      value={physicalTraits}
                      onChange={(e) => setPhysicalTraits(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      checked={lockedArray[Rows.PhyiscalTraits]}
                      onChange={() => handleLockToggle(Rows.PhyiscalTraits)}
                    />
                  </td>
                </tr>

                <tr>
                  <td>Random fact:</td>
                  <td>
                    <input
                      type="text"
                      value={randomFact}
                      onChange={(e) => setRandomFact(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      checked={lockedArray[Rows.RandomFact]}
                      onChange={() => handleLockToggle(Rows.RandomFact)}
                    />
                  </td>
                </tr>

                <tr>
                  <td>Random loot:</td>
                  <td>
                    <input
                      type="text"
                      value={randomLoot}
                      onChange={(e) => setRandomLoot(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      checked={lockedArray[Rows.RandomLoot]}
                      onChange={() => handleLockToggle(Rows.RandomLoot)}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
