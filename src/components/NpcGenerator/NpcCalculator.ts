import Archetypes from "./Archetypes";
import ArchetypeJson from "../../data/npc-archetypes.json";
import TraitsData from "../../data/npc-traits.json";
import NamesHumanMale from "../../data/names/common-male.json";
import NamesHumanFemale from "../../data/names/common-female.json";
import NamesHumanSurnames from "../../data/names/common-surnames.json";
import NamesDwarfMale from "../../data/names/dwarf-male.json";
import NamesDwarfFemale from "../../data/names/dwarf-female.json";
import NamesDwarfSurnames from "../../data/names/dwarf-surnames.json";
import NamesElf from "../../data/names/elf.json";
import NamesElfSurnames from "../../data/names/elf-surnames.json";
import NamesOrc from "../../data/names/orc.json";
import NamesOrcSurnames from "../../data/names/orc-surnames.json";
import Npc from "./Npc";
import { getRandom, getRandomNumber } from "../Utility";

export default class NpcCalculator {
  statChangeFrequencies = [0.45, 0.65, 0.8, 0.87, 0.94, 1];
  races = ["Human", "Elf", "Dwarf", "Orc"];
  genders = ["Male", "Female"];

  getAllArchetypes = () => {
    let archetypes: Array<Npc> = [];
    ArchetypeJson.map((archetype: any) => {
      archetypes.push(
        new Npc(
          archetype.name,
          archetype.size,
          archetype.possibleAlignments[0],
          archetype.possibleAlignments,
          archetype.cr,
          archetype.level,
          archetype.hp,
          archetype.hitDie,
          archetype.ac,
          archetype.weaponProgression,
          archetype.statPriority,
          archetype.str,
          archetype.dex,
          archetype.con,
          archetype.int,
          archetype.wis,
          archetype.cha,
          archetype.saveDc,
          archetype.speed,
          archetype.type,
          archetype.resist,
          archetype.vulnerable,
          archetype.senses,
          archetype.passive,
          archetype.immune,
          archetype.conditionImmune,
          archetype.spellcasting,
          archetype.skill,
          archetype.languages,
          archetype.entries,
          archetype.action,
          archetype.legendary
        )
      );
      return null;
    });
    return archetypes;
  };

  getWeightedRandomStat = (archetype: Npc) => {
    let r = Math.random();
    let statString = "";
    for (let i = 0; i < this.statChangeFrequencies.length; i++) {
      if (r < this.statChangeFrequencies[i]) {
        statString = archetype.statPriority[i];
        break;
      }
    }
    return statString;
  };

  getRandomName = (race: string, gender: string) => {
    switch (race) {
      case "Human":
        return (
          (gender === "Male"
            ? getRandom(NamesHumanMale)
            : getRandom(NamesHumanFemale)) +
          " " +
          getRandom(NamesHumanSurnames)
        );
      case "Elf":
        return getRandom(NamesElf) + " " + getRandom(NamesElfSurnames);
      case "Dwarf":
        return (
          (gender === "Male"
            ? getRandom(NamesDwarfMale)
            : getRandom(NamesDwarfFemale)) +
          " " +
          getRandom(NamesDwarfSurnames)
        );
      case "Orc":
        return getRandom(NamesOrc) + " " + getRandom(NamesOrcSurnames);
      default:
        return "";
    }
  };

  getRandomBond() {
    return getRandom(TraitsData.Bonds);
  }

  getRandomRace() {
    return getRandom(this.races);
  }

  getRandomGender() {
    return getRandom(this.genders);
  }

  getRandomArchetypeKey() {
    return getRandomNumber(Object.keys(Archetypes).length / 2);
  }
}
