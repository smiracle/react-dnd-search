import React, { useState, useRef } from "react";
import Spell from "./Spell";

import { getSortFunction, spellImages } from "../Utility";
import SpellDefinition from "./SpellDefinition";

interface SpellsProps {
  screenWidth: number;
  spells: Array<SpellDefinition>;
}

const Spells: React.FC<SpellsProps> = (props) => {
  const [nameQuery, setNameQuery] = useState("");
  const [classQuery, setClassQuery] = useState("");
  const [domainQuery, setDomainQuery] = useState("");
  const [minimumLevelQuery, setMinimumLevelQuery] = useState(0);
  const [maximumLevelQuery, setMaximumLevelQuery] = useState(9);
  const [sortType, setSortType] = useState("name");
  const [resultCount, setResultCount] = useState(0);
  const nameInputRef = useRef(null);

  const reset = () => {
    let nameInput: any = nameInputRef.current;
    nameInput.value = "";
    setNameQuery("");
    setClassQuery("");
    setDomainQuery("");
    setMinimumLevelQuery(0);
    setMaximumLevelQuery(9);
    setSortType("name");
  };

  const getFilteredSpells = () => {
    let filteredSpells = props.spells
      .filter((spell) => {
        if (
          spell.name.toLowerCase().includes(nameQuery) &&
          spell.casterClass.toLowerCase().includes(classQuery) &&
          (!domainQuery ||
            (spell.domains &&
              spell.domains.toLowerCase().includes(domainQuery))) &&
          spell.level >= minimumLevelQuery &&
          spell.level <= maximumLevelQuery
        ) {
          return spell;
        }
        return null;
      })
      .sort(getSortFunction(sortType));

    if (filteredSpells.length !== resultCount) {
      setResultCount(filteredSpells.length);
    }
    return filteredSpells;
  };

  return (
    <div>
      <div>
        <table className="input">
          <tbody>
            <tr>
              <td>Spell name:</td>
              <td>
                <input
                  ref={nameInputRef}
                  placeholder="Type spell name here"
                  defaultValue={nameQuery}
                  onChange={(event) =>
                    setNameQuery(event.target.value.toLowerCase().trim())
                  }
                />
              </td>
            </tr>
            <tr>
              <td>Class:</td>
              <td>
                <select
                  value={classQuery}
                  onChange={(e) => setClassQuery(e.target.value)}
                >
                  <option value="">Any</option>
                  <option value="bard">Bard</option>
                  <option value="cleric">Cleric</option>
                  <option value="druid">Druid</option>
                  <option value="paladin">Paladin</option>
                  <option value="ranger">Ranger</option>
                  <option value="sorcerer">Sorcerer</option>
                  <option value="warlock">Warlock</option>
                  <option value="wizard">Wizard</option>
                  <option value="ritual caster">Ritual Caster</option>
                </select>
              </td>
            </tr>
            <tr>
              <td>Domain:</td>
              <td>
                <select
                  value={domainQuery}
                  onChange={(e) => setDomainQuery(e.target.value)}
                >
                  <option value="">Any</option>
                  <option value="arcana">Arcana</option>
                  <option value="death">Death</option>
                  <option value="forge">Forge</option>
                  <option value="grave">Grave</option>
                  <option value="knowledge">Knowledge</option>
                  <option value="life">Life</option>
                  <option value="light">Light</option>
                  <option value="nature">Nature</option>
                  <option value="order">Order</option>
                  <option value="peace">Peace</option>
                  <option value="tempest">Tempest</option>
                  <option value="trickery">Trickery</option>
                  <option value="twilight">Twilight</option>
                  <option value="war">War</option>
                </select>
              </td>
            </tr>
            <tr>
              <td>Min level:</td>
              <td>
                {" "}
                <input
                  type="number"
                  value={minimumLevelQuery}
                  min="0"
                  max="9"
                  onChange={(e) => setMinimumLevelQuery(Number(e.target.value))}
                ></input>
              </td>
            </tr>
            <tr>
              <td>Max level:</td>
              <td>
                <input
                  type="number"
                  min="0"
                  max="9"
                  value={maximumLevelQuery}
                  onChange={(e) => setMaximumLevelQuery(Number(e.target.value))}
                ></input>
              </td>
            </tr>
            <tr>
              <td>Sort by:</td>
              <td>
                <select
                  value={sortType}
                  onChange={(e) => setSortType(e.target.value)}
                >
                  <option value="name">Name (Asc)</option>
                  <option value="name-desc">Name (Desc)</option>
                  <option value="level">Level (Asc)</option>
                  <option value="level-desc">Level (Desc)</option>
                </select>
              </td>
            </tr>
            <tr>
              <td colSpan={2} style={{ textAlign: "center" }}>
                {props.spells.length === 0
                  ? "Combing the reliquary..."
                  : resultCount +
                    " / " +
                    props.spells.length +
                    " spells displayed"}{" "}
              </td>
            </tr>
            <tr>
              <td colSpan={2} style={{ textAlign: "center" }}>
                <button onClick={() => reset()}>Reset Form</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="card-listing-outer">
        <div className="card-listing">
          {getFilteredSpells().map((spell, index) => {
            return (
              <Spell
                key={index}
                spell={spell}
                screenWidth={props.screenWidth}
                spellImages={spellImages}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Spells;
