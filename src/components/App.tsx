import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "../styles/App.css";
import Spells from "./Spells/Spells";
import Items from "./Items/Items";
import Monsters from "./Monsters/Monsters";
import NpcGenerator from "./NpcGenerator/NpcGenerator";
import NpcWeapon from "./NpcGenerator/NpcWeapon";
import Navbar from "./Navbar";
import NotFound from "./NotFound";
import MonsterDefinition from "./Monsters/MonsterDefinition";
import ItemDefinition from "./Items/ItemDefinition";
import ItemsJson from "../data/items.json";
import SpellDefinition from "./Spells/SpellDefinition";
import SpellJson from "../data/spells.json";
import MonsterJson from "../data/monsters.json";
import Npc from "./NpcGenerator/Npc";
import NpcWeaponsJson from "../data/npc-weapons.json";
import ChallengeRatingDefinition from "./NpcGenerator/ChallengeRatingDefinition";
import ChallengeRatingJson from "../data/challenge-rating.json";
import NpcCalculator from "../components/NpcGenerator/NpcCalculator";

const App = () => {
  const getScreenWidth = () => {
    return window.innerWidth;
  };
  const [npcCalculator] = useState(new NpcCalculator());
  const [screenWidth, setScreenWidth] = useState(getScreenWidth());
  const [showButton, setShowButton] = useState(false);
  const [items, setItems] = useState(new Array<ItemDefinition>());
  const [spells, setSpells] = useState(new Array<SpellDefinition>());
  const [monsters, setMonsters] = useState(new Array<MonsterDefinition>());
  const [archetypes, setArchetypes] = useState(new Array<Npc>());
  const [challengeRatingMap, setChallengeRatingMap] = useState(
    new Map<number, ChallengeRatingDefinition>()
  );
  const [npcWeaponsMap, setNpcWeaponsMap] = useState(
    new Map<string, NpcWeapon>()
  );

  useEffect(() => {
    if (spells.length === 0) {
      setSpells(getAllSpells());
    }

    if (items.length === 0) {
      setItems(getAllItems());
    }

    if (monsters.length === 0) {
      setMonsters(getAllMonsters());
    }

    if (archetypes.length === 0) {
      setArchetypes(npcCalculator.getAllArchetypes());
    }

    if (challengeRatingMap.keys.length === 0) {
      setChallengeRatingMap(getAllChallengeRatings());
    }

    if (npcWeaponsMap.keys.length === 0) {
      setNpcWeaponsMap(getAllNpcWeapons());
    }

    window.addEventListener("scroll", () => {
      if (window.pageYOffset > 0) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    });
    function handleResize() {
      setScreenWidth(getScreenWidth());
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spells, setSpells, items, setItems, monsters, setMonsters]);

  const getAllSpells = () => {
    let spellDefinitions: Array<SpellDefinition> = [];
    SpellJson.map((spell: any) => {
      spellDefinitions.push(
        new SpellDefinition(
          spell.name,
          spell.desc,
          spell.range,
          spell.level,
          spell.page,
          spell.source,
          spell.class,
          spell.school,
          spell.ritual,
          spell.concentration,
          spell.components,
          spell.duration,
          spell.material,
          spell.casting_time,
          spell.higher_level,
          spell.archetype,
          spell.patrons,
          spell.domains,
          spell.oaths,
          spell.circles,
          spell.gif
        )
      );
      return null;
    });
    return spellDefinitions;
  };

  const getAllItems = () => {
    let itemDefinitions: Array<ItemDefinition> = [];
    ItemsJson.map((item: any) => {
      itemDefinitions.push(
        new ItemDefinition(
          item.name,
          String(item.type),
          item.entries as Array<string>,
          item.ac,
          item.age,
          item.ammunition,
          item.carryingcapacity,
          item.dmg1,
          item.dmg2,
          item.dmgType,
          item.hp,
          item.img,
          item.immune,
          item.isVariant,
          item.page,
          item.property,
          item.range,
          item.rarity,
          item.reload,
          item.reqAttune,
          item.resist,
          item.size,
          item.speed,
          item.source,
          item.strength,
          item.technology,
          item.value,
          item.weaponCategory,
          item.weight,
          item.wondrous
        )
      );
      return null;
    });
    return itemDefinitions;
  };

  const getAllMonsters = () => {
    let monsters: Array<MonsterDefinition> = [];
    MonsterJson.map((monster) => {
      monsters.push(
        new MonsterDefinition(
          monster.name,
          monster.size,
          monster.alignment,
          monster.cr,
          monster.crInLair,
          monster.crInCoven,
          monster.ac,
          monster.hp,
          monster.speed,
          monster.type,
          monster.source,
          monster.page,
          monster.resist,
          monster.vulnerable,
          monster.senses,
          monster.passive,
          monster.str,
          monster.dex,
          monster.con,
          monster.int,
          monster.wis,
          monster.cha,
          monster.save,
          monster.immune,
          monster.conditionImmune,
          monster.spellcasting,
          monster.skill,
          monster.languages,
          monster.trait,
          monster.action,
          monster.legendary,
          monster.img
        )
      );
      return null;
    });
    return monsters;
  };

  const getAllChallengeRatings = () => {
    let map = new Map<number, ChallengeRatingDefinition>();
    const fractions = [0.125, 0.25, 0.5];
    ChallengeRatingJson.map((definition: any, index) => {
      let newDefinition = new ChallengeRatingDefinition(
        definition.cr,
        definition.proficiencyBonus,
        definition.ac,
        definition.hpMin,
        definition.hpMax,
        definition.accuracyBonus,
        definition.damageMin,
        definition.damageMax,
        definition.saveDc
      );
      if (index < fractions.length) {
        map.set(fractions[index], newDefinition);
      } else {
        map.set(index - fractions.length + 1, newDefinition);
      }
      return null;
    });
    return map;
  };

  const getAllNpcWeapons = () => {
    let weaponMap = new Map<string, NpcWeapon>();
    for (var weapon of NpcWeaponsJson.weapons) {
      let newWeapon = new NpcWeapon(
        weapon.name,
        weapon.range1,
        weapon.weaponCategory,
        weapon.dmgType,
        weapon.property,
        weapon.dmg1,
        weapon.dmg2,
        weapon.dmgBonus,
        weapon.toHitBonus,
        weapon.entries
      );
      weaponMap.set(newWeapon.name, newWeapon);
    }
    return weaponMap;
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  };

  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <div className="app-contents">
          <Routes>
            <Route
              path="/"
              element={<Spells spells={spells} screenWidth={screenWidth} />}
            />
            <Route
              path="/spells"
              element={<Spells spells={spells} screenWidth={screenWidth} />}
            ></Route>
            <Route
              path="/items"
              element={<Items items={items} screenWidth={screenWidth} />}
            ></Route>
            <Route
              path="/bestiary"
              element={
                <Monsters monsters={monsters} screenWidth={screenWidth} />
              }
            ></Route>
            <Route
              path="/npc-generator"
              element={
                <NpcGenerator
                  archetypes={archetypes}
                  challengeRatingMap={challengeRatingMap}
                  weaponsMap={npcWeaponsMap}
                  npcCalculator={npcCalculator}
                />
              }
            ></Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
          {showButton && (
            <button onClick={scrollToTop} className="back-to-top">
              &#8679;
            </button>
          )}
        </div>
      </BrowserRouter>
    </div>
  );
};

export default App;
