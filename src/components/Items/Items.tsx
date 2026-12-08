import React, { useState, useRef } from "react";
import Item from "./Item";
import { getSortFunction, itemImages } from "../Utility";
import ItemDefinition from "./ItemDefinition";

interface ItemsProps {
  screenWidth: number;
  items: Array<ItemDefinition>;
}

const Items: React.FC<ItemsProps> = (props) => {
  const [nameQuery, setNameQuery] = useState("");
  const [typeQuery, setTypeQuery] = useState("");
  const [rarityQuery, setRarityQuery] = useState("");
  const [showVariantsQuery, setShowVariantsQuery] = useState("show");
  const [minValueQuery, setMinValueQuery] = useState(0);
  const [maxValueQuery, setMaxValueQuery] = useState(50000);
  const [sortType, setSortType] = useState("name");
  const [resultCount, setResultCount] = useState(0);

  const nameInputRef = useRef(null);

  const reset = () => {
    let nameInput: any = nameInputRef.current;
    nameInput.value = "";
    setNameQuery("");
    setTypeQuery("");
    setRarityQuery("");
    setShowVariantsQuery("show");
    setMinValueQuery(0);
    setMaxValueQuery(50000);
    setSortType("name");
  };

  const getFilteredItems = () => {
    let filteredItems = props.items
      .filter((item) => {
        if (
          (nameQuery === "" || item.name.toLowerCase().includes(nameQuery)) &&
          (typeQuery === "" || (item.type && item.type === typeQuery)) &&
          (showVariantsQuery === "show" ||
            (showVariantsQuery === "hide" && !item.isVariant) ||
            (showVariantsQuery === "showonly" && item.isVariant)) &&
          (rarityQuery === "" ||
            (item.rarity && item.rarity === rarityQuery)) &&
          (!item.value ||
            (item.value >= minValueQuery && item.value <= maxValueQuery))
        ) {
          return item;
        }
        return null;
      })
      .sort(getSortFunction(sortType));

    if (filteredItems.length !== resultCount) {
      setResultCount(filteredItems.length);
    }
    return filteredItems;
  };

  return (
    <div>
      <div>
        <table className="input">
          <tbody>
            <tr>
              <td>Item name:</td>
              <td>
                <input
                  ref={nameInputRef}
                  placeholder="Type item name here"
                  defaultValue={nameQuery}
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
                  <option value="Treasure">Treasure</option>
                  <option value="Melee Weapon">Melee Weapon</option>
                  <option value="Ranged Weapon">Ranged Weapon</option>
                  <option value="Light Armor">Light Armor</option>
                  <option value="Medium Armor">Medium Armor</option>
                  <option value="Heavy Armor">Heavy Armor</option>
                  <option value="Special">Special</option>
                  <option value="Ring">Ring</option>
                  <option value="Shield">Shield</option>
                  <option value="Helmet">Helmet</option>
                  <option value="Eyeware">Eyeware</option>
                  <option value="Gloves">Gloves</option>
                  <option value="Belt">Belt</option>
                  <option value="Boots">Boots</option>
                  <option value="Instrument">Instrument</option>
                  <option value="Wand">Wand</option>
                  <option value="Rod">Rod</option>
                  <option value="Spell Scroll">Spell Scroll</option>
                  <option value="Potion">Potion</option>
                  <option value="Ammunition">Ammunition</option>
                  <option value="Ammunition (Firearm)">
                    Ammunition (Firearm)
                  </option>
                  <option value="Gaming Set">Gaming Set</option>
                  <option value="Trade Good">Trade Good</option>
                  <option value="Adventuring Gear">Adventuring Gear</option>
                  <option value="Artisan Tools">Artisan Tools</option>
                  <option value="Tools">Tools</option>
                  <option value="Explosive">Explosive</option>
                  <option value="Tack and Harness">Tack and Harness</option>
                  <option value="Siege Weapon">Siege Weapon</option>
                  <option value="Mount">Mount</option>
                  <option value="Vehicle">Vehicle</option>
                  <option value="Any Weapon">Variant (Any Weapon)</option>
                  <option value="Any Armor">Variant (Any Armor)</option>
                </select>
              </td>
            </tr>
            <tr>
              <td>Rarity:</td>
              <td>
                <select
                  value={rarityQuery}
                  onChange={(e) => setRarityQuery(e.target.value)}
                >
                  <option value="">Any</option>
                  <option value="Artifact">Artifact</option>
                  <option value="Legendary">Legendary</option>
                  <option value="Very Rare">Very Rare</option>
                  <option value="Rare">Rare</option>
                  <option value="Uncommon">Uncommon</option>
                  <option value="Unknown">Unknown</option>
                  <option value="Common">Common</option>
                  <option value="None">None</option>
                </select>
              </td>
            </tr>
            <tr>
              <td>Min value:</td>
              <td>
                <input
                  type="number"
                  min="0"
                  max="999999"
                  value={minValueQuery}
                  onChange={(e) =>
                    setMinValueQuery(
                      Number(parseFloat(e.target.value).toFixed(6))
                    )
                  }
                ></input>
              </td>
            </tr>
            <tr>
              <td>Max value:</td>
              <td>
                <input
                  type="number"
                  min="0"
                  max="999999"
                  value={maxValueQuery}
                  onChange={(e) =>
                    setMaxValueQuery(
                      Number(parseFloat(e.target.value).toFixed(6))
                    )
                  }
                ></input>
              </td>
            </tr>
            <tr>
              <td>Variants:</td>
              <td>
                <select
                  value={showVariantsQuery}
                  onChange={(e) => setShowVariantsQuery(e.target.value)}
                >
                  <option value="show">Show</option>
                  <option value="hide">Hide</option>
                  <option value="showonly">Show Only</option>
                </select>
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
                  <option value="rarity">Rarity (Asc)</option>
                  <option value="rarity-desc">Rarity (Desc)</option>
                  <option value="value">Value (Asc)</option>
                  <option value="value-desc">Value (Desc)</option>
                </select>
              </td>
            </tr>
            <tr>
              <td colSpan={2} style={{ textAlign: "center" }}>
                {props.items.length === 0
                  ? "Unpacking trinkets and baubles..."
                  : resultCount +
                    " / " +
                    props.items.length +
                    " items displayed"}{" "}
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
          {getFilteredItems().map((item, index) => {
            return (
              <Item
                key={index}
                item={item}
                screenWidth={props.screenWidth}
                itemImages={itemImages}
              ></Item>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Items;
