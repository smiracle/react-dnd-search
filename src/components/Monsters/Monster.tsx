import MonsterDefinition from "./MonsterDefinition";
import {
  sizeAbbreviationMap,
  sizeStringMap,
  getStringRecursive,
  getStatModifierString,
} from "../Utility";
import DescriptionProperty from "../DescriptionProperty";

interface MonsterProps {
  monster: MonsterDefinition;
  monsterImages: any;
  screenWidth: number;
  getTypeString: (type: any) => string;
}

const Monster: React.FC<MonsterProps> = (props) => {
  const sizeString = sizeStringMap.get(
    sizeAbbreviationMap.get(String(props.monster.size))!
  );

  const typeString = props.getTypeString(props.monster.type);

  const getTypeTagsString = (type: any) => {
    let str = "";
    if (type.tags) {
      for (let i = 0; i < type.tags.length; i++) {
        if (typeof type.tags[i] === "object") {
          str += type.tags[i].prefix + " (" + type.tags[i].tag + ")";
        } else {
          if (i === type.tags.length - 1) {
            str += " (" + type.tags[i] + ")";
          } else {
            str += " " + type.tags[i];
          }
        }
      }
    }
    return str;
  };

  return (
    <div className="card-block">
      {props.monster.img && (
        <div>
          <img
            src={props.monsterImages[props.monster.img]}
            alt={props.monster.img}
            className="monster-image"
          />
        </div>
      )}
      {props.monster.name && (
        <div className="name-block">{props.monster.name}</div>
      )}
      <span>
        <i>
          Challenge {props.monster.cr}
          {props.monster.crInLair &&
            " (" + props.monster.crInLair + " in lair)"}
          {props.monster.crInCoven &&
            " (" + props.monster.crInCoven + " in coven)"}
          {", " + sizeString}
          <span>
            {" "}
            {typeString}
            {getTypeTagsString(props.monster.type)}
          </span>
          {props.monster.alignment && (
            <span>, {getStringRecursive("", 0, props.monster.alignment)}</span>
          )}
        </i>
      </span>
      <table className="card-table">
        <tbody>
          {props.monster.ac && (
            <tr>
              <th>Armor Class:</th>
              <td>{props.monster.ac}</td>
            </tr>
          )}
          {props.monster.hp && (
            <tr>
              <th>Hit Points:</th>
              <td>
                {props.monster.hp.average} ({props.monster.hp.formula})
              </td>
            </tr>
          )}
          {props.monster.speed && (
            <tr>
              <th>Speed:</th>
              <td>
                <DescriptionProperty
                  data={getStringRecursive("", 0, props.monster.speed)}
                />
              </td>
            </tr>
          )}
          <tr>
            <th>Source:</th>
            <td>
              {props.monster.source} {props.monster.page}
            </td>
          </tr>
        </tbody>
      </table>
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
            {props.monster.str && (
              <td>
                {props.monster.str}({getStatModifierString(props.monster.str)})
              </td>
            )}
            {props.monster.dex && (
              <td>
                {props.monster.dex}({getStatModifierString(props.monster.dex)})
              </td>
            )}
            {props.monster.con && (
              <td>
                {props.monster.con}({getStatModifierString(props.monster.con)})
              </td>
            )}
            {props.monster.int && (
              <td>
                {props.monster.int}({getStatModifierString(props.monster.int)})
              </td>
            )}
            {props.monster.wis && (
              <td>
                {props.monster.wis}({getStatModifierString(props.monster.wis)})
              </td>
            )}
            {props.monster.cha && (
              <td>
                {props.monster.cha}({getStatModifierString(props.monster.cha)})
              </td>
            )}
          </tr>
        </tbody>
      </table>
      {props.monster.save && (
        <div>
          <b>Saving Throws </b>
          <span>{getStringRecursive("", 0, props.monster.save)}</span>
        </div>
      )}
      {props.monster.skill && (
        <div>
          <b>Skills </b>
          <span>{getStringRecursive("", 0, props.monster.skill)}</span>
        </div>
      )}
      {props.monster.vulnerable && (
        <div>
          <b>Damage Vulnerabilities </b>
          <span>{getStringRecursive("", 0, props.monster.vulnerable)}</span>
        </div>
      )}
      {props.monster.resist && (
        <div>
          <b>Damage Resistances </b>
          <span>{getStringRecursive("", 0, props.monster.resist)}</span>
        </div>
      )}
      {props.monster.immune && (
        <div>
          <b>Damage Immunities </b>
          <span>{getStringRecursive("", 0, props.monster.immune)}</span>
        </div>
      )}
      {props.monster.conditionImmune && (
        <div>
          <b>Condition Immunities </b>
          <span>
            {getStringRecursive("", 0, props.monster.conditionImmune)}
          </span>
        </div>
      )}
      {props.monster.spellcasting && (
        <div>
          <b>Spellcasting. </b>
          <span>{getStringRecursive("", 0, props.monster.spellcasting)}</span>
        </div>
      )}

      <div>
        {(props.monster.passive || props.monster.senses) && <b>Senses </b>}
        {props.monster.senses && (
          <span>
            {props.monster.senses}
            {", "}
          </span>
        )}
        {props.monster.passive && "passive Perception " + props.monster.passive}
      </div>
      {props.monster.languages && (
        <div>
          <b>{"Languages "}</b>
          {props.monster.languages}
        </div>
      )}
      {props.monster.trait && (
        <div>
          <hr />
          <DescriptionProperty
            data={getStringRecursive("", 0, props.monster.trait)}
          />
        </div>
      )}
      {props.monster.action && (
        <div>
          <hr />
          <div>
            <b>
              <u>Actions</u>
            </b>
          </div>
          <DescriptionProperty
            data={getStringRecursive("", 0, props.monster.action)}
          />
        </div>
      )}
      {props.monster.legendary && (
        <div>
          <hr />
          <div>
            <b>
              <u>Legendary Actions</u>
            </b>
          </div>
          <DescriptionProperty
            data={getStringRecursive("", 0, props.monster.legendary)}
          />
        </div>
      )}
    </div>
  );
};

export default Monster;
