import Entry from "../Entry";
import ItemDefinition from "./ItemDefinition";
import ItemTypesJson from "../../data/item-types.json";

interface ItemProps {
  item: ItemDefinition;
  screenWidth: number;
  itemImages: any;
}

const Item: React.FC<ItemProps> = (props) => {
  const getRarityString = () => {
    if (props.item.rarity) {
      if (props.item.rarity !== "Unknown" && props.item.rarity !== "None") {
        return props.item.rarity + ". ";
      }
    }
    return "";
  };
  const rarityString = getRarityString();
  const rarityClassname =
    rarityString &&
    rarityString
      .substring(0, rarityString.length - 2)
      .toLowerCase()
      .replace(/\s/g, "");

  const getPropertiesString = () => {
    let str = "";
    if (props.item.property) {
      props.item.property.map((propertyAbbr, index) => {
        str += ItemTypesJson.find((x) => x.abbreviation === propertyAbbr)?.name;
        if (index < props.item.property!.length - 1) {
          str += ", ";
        }
        return true;
      });
    }
    return str;
  };
  const getSizeString = () => {
    if (props.item.size) {
      switch (props.item.size) {
        case "S":
          return "Small item. ";
        case "M":
          return "Medium item. ";
        case "L":
          return "Large item. ";
        case "H":
          return "Huge item. ";
        case "G":
          return "Gargantuan item. ";
        default:
          return "";
      }
    }
    return "";
  };
  const getAttunementString = () => {
    if (props.item.reqAttune) {
      if (props.item.reqAttune === "YES") {
        return "Requires attunement. ";
      } else {
        return "Requires attunement " + props.item.reqAttune + ". ";
      }
    }
    return "";
  };
  return (
    <div className="card-block">
      {props.item.img && props.screenWidth > 500 && (
        <div>
          <img
            src={props.itemImages[props.item.img]}
            alt={props.item.img}
            className="item-image"
          />
        </div>
      )}
      {props.item.name && (
        <div className={"name-block " + rarityClassname}>{props.item.name}</div>
      )}
      <span>
        <i>
          {props.item.isVariant && "Item Variant. "}
          {props.item.ammunition && "Ammunition. "}
          {props.item.technology && props.item.technology + ". "}
          {props.item.age && props.item.age + ". "}
          {rarityString}
          {props.item.wondrous && "Wondrous Item. "}
          {props.item.size && getSizeString()}
          {getAttunementString()}
        </i>
      </span>
      <table className="card-table">
        <tbody>
          {props.item.type && (
            <tr>
              <td>Type:</td>
              <td>{props.item.type}</td>
            </tr>
          )}
          {props.item.weaponCategory && (
            <tr>
              <td>Weapon Category:</td>
              <td>{props.item.weaponCategory}</td>
            </tr>
          )}
          {props.item.value && (
            <tr>
              <td>Value:</td>
              <td>{props.item.value} gp</td>
            </tr>
          )}
          {props.item.weight && (
            <tr>
              <td>Weight:</td>
              <td>{props.item.weight}</td>
            </tr>
          )}
          {props.item.strength && (
            <tr>
              <td>Req. Strength:</td>
              <td>{props.item.strength}</td>
            </tr>
          )}
          {props.item.property && (
            <tr>
              <td>Properties:</td>
              <td>{getPropertiesString()}</td>
            </tr>
          )}
          {props.item.dmg1 && (
            <tr>
              <td>Damage:</td>
              <td>
                {props.item.dmg1}
                {props.item.dmg2 ? " / " + props.item.dmg2 : ""} (
                {props.item.dmgType ? props.item.dmgType : ""})
              </td>
            </tr>
          )}
          {props.item.range && (
            <tr>
              <td>Range:</td>
              <td>{props.item.range} ft.</td>
            </tr>
          )}
          {props.item.speed && (
            <tr>
              <td>Speed:</td>
              <td>{props.item.speed}</td>
            </tr>
          )}
          {props.item.ac && (
            <tr>
              <td>AC:</td>
              <td>{props.item.ac}</td>
            </tr>
          )}
          {props.item.hp && (
            <tr>
              <td>HP:</td>
              <td>{props.item.hp}</td>
            </tr>
          )}
          {props.item.carryingcapacity && (
            <tr>
              <td>Capacity:</td>
              <td>{props.item.carryingcapacity}</td>
            </tr>
          )}
          {props.item.resist && (
            <tr>
              <td>Resist:</td>
              <td>{props.item.resist}</td>
            </tr>
          )}
          {props.item.immune && (
            <tr>
              <td>Immune:</td>
              <td>{props.item.immune}</td>
            </tr>
          )}
          <tr>
            <td>Source:</td>
            <td>{props.item.source + " " + props.item.page}</td>
          </tr>
        </tbody>
      </table>
      {props.item.img && props.screenWidth <= 500 && (
        <div>
          <img
            src={props.itemImages[props.item.img]}
            alt={props.item.img}
            className="item-image"
          />
        </div>
      )}
      {props.item.entries &&
        props.item.entries.map((entry, index) => {
          return <Entry key={index} data={entry} />;
        })}
    </div>
  );
};

export default Item;
