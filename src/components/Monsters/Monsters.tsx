import React, { useState, useRef } from "react";
import MonsterDefinition from "./MonsterDefinition";
import Monster from "./Monster";
import { getSortFunction, monsterImages } from "../Utility";

interface MonstersProps {
  screenWidth: number;
  monsters: Array<MonsterDefinition>;
}

const Monsters: React.FC<MonstersProps> = (props) => {
  const [nameQuery, setNameQuery] = useState("");
  const [typeQuery, setTypeQuery] = useState("");
  const [sizeQuery, setSizeQuery] = useState("");
  const [minChallengeQuery, setMinChallengeQuery] = useState(0);
  const [maxChallengeQuery, setMaxChallengeQuery] = useState(30);
  const [sortType, setSortType] = useState("name");
  const [resultCount, setResultCount] = useState(0);

  const nameInputRef = useRef(null);

  const reset = () => {
    let nameInput: any = nameInputRef.current;
    nameInput.value = "";
    setNameQuery("");
    setTypeQuery("");
    setSizeQuery("");
    setMinChallengeQuery(0);
    setMaxChallengeQuery(30);
    setSortType("name");
  };

  const getFilteredMonsters = () => {
    let filteredMonsters = props.monsters
      .filter((monster) => {
        if (
          (nameQuery === "" ||
            monster.name.toLowerCase().includes(nameQuery)) &&
          (typeQuery === "" || getTypeString(monster.type) === typeQuery) &&
          (sizeQuery === "" || monster.size === sizeQuery) &&
          monster.cr >= minChallengeQuery &&
          monster.cr <= maxChallengeQuery
        ) {
          return monster;
        }
        return null;
      })
      .sort(getSortFunction(sortType));
    if (filteredMonsters.length !== resultCount) {
      setResultCount(filteredMonsters.length);
    }
    return filteredMonsters;
  };

  const getTypeString = (type: any) => {
    let str = "";
    if (!type) {
      return str;
    }
    if (typeof type == "string") {
      str = type;
    }
    if (type.type) {
      str += type.type;
    }
    return str;
  };
  return (
    <div>
      <div>
        <table className="input">
          <tbody>
            <tr>
              <td>Monster name:</td>
              <td>
                <input
                  ref={nameInputRef}
                  defaultValue={nameQuery}
                  placeholder="Type monster name here"
                  onChange={(event) =>
                    setNameQuery(event.target.value.toLowerCase().trim())
                  }
                />
              </td>
            </tr>
            <tr>
              <td>Type:</td>
              <td>
                <select
                  value={typeQuery}
                  onChange={(e) => setTypeQuery(e.target.value)}
                >
                  <option value="">Any</option>
                  <option value="aberration">Aberration</option>
                  <option value="beast">Beast</option>
                  <option value="celestial">Celestial</option>
                  <option value="construct">Construct</option>
                  <option value="dragon">Dragon</option>
                  <option value="elemental">Elemental</option>
                  <option value="fey">Fey</option>
                  <option value="fiend">Fiend</option>
                  <option value="giant">Giant</option>
                  <option value="humanoid">Humanoid</option>
                  <option value="monstrosity">Monstrosity</option>
                  <option value="ooze">Ooze</option>
                  <option value="plant">Plant</option>
                  <option value="undead">Undead</option>
                </select>
              </td>
            </tr>
            <tr>
              <td>Size:</td>
              <td>
                <select
                  value={sizeQuery}
                  onChange={(e) => setSizeQuery(e.target.value)}
                >
                  <option value="">Any</option>
                  <option value="T">Tiny</option>
                  <option value="S">Small</option>
                  <option value="M">Medium</option>
                  <option value="L">Large</option>
                  <option value="H">Huge</option>
                  <option value="G">Gargantuan</option>
                </select>
              </td>
            </tr>
            <tr>
              <td>Min challenge:</td>
              <td>
                <input
                  type="number"
                  min="0"
                  max="30"
                  value={minChallengeQuery}
                  onChange={(e) =>
                    setMinChallengeQuery(
                      Number(parseFloat(e.target.value).toFixed(6))
                    )
                  }
                ></input>
              </td>
            </tr>
            <tr>
              <td>Max challenge:</td>
              <td>
                <input
                  type="number"
                  min="0"
                  max="30"
                  value={maxChallengeQuery}
                  onChange={(e) =>
                    setMaxChallengeQuery(
                      Number(parseFloat(e.target.value).toFixed(6))
                    )
                  }
                ></input>
              </td>
            </tr>
            <tr>
              <td>Sort by:</td>
              <td>
                <select
                  onChange={(e) => setSortType(e.target.value)}
                  value={sortType}
                >
                  <option value="name">Name (Asc)</option>
                  <option value="name-desc">Name (Desc)</option>
                  <option value="cr">Challenge Rating (Asc)</option>
                  <option value="cr-desc">Challenge Rating (Desc)</option>
                </select>
              </td>
            </tr>
            <tr>
              <td colSpan={2} style={{ textAlign: "center" }}>
                {props.monsters.length === 0
                  ? "Summoning fell beasts..."
                  : resultCount +
                    " / " +
                    props.monsters.length +
                    " monsters displayed"}{" "}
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
          {getFilteredMonsters().map((monster, index) => {
            return (
              <Monster
                key={index}
                monster={monster}
                monsterImages={monsterImages}
                screenWidth={props.screenWidth}
                getTypeString={getTypeString}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Monsters;
