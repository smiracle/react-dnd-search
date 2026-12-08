import SpellProperty from "./SpellProperty";
import DescriptionProperty from "../DescriptionProperty";
import SpellDefinition from "./SpellDefinition";

interface SpellProps {
  spell: SpellDefinition;
  screenWidth: number;
  spellImages: any;
}

const Spell: React.FC<SpellProps> = (props) => {
  return (
    <div className="card-block">
      <div className="name-block">{props.spell.name}</div>
      {props.spell.gif && props.screenWidth > 500 && (
        <div>
          <img
            src={props.spellImages[props.spell.gif]}
            alt={props.spell.source}
            className="spell-image"
          />
        </div>
      )}
      <table>
        <tbody className="rightAlign">
          <tr>
            <td>Class: </td>
            <td>{props.spell.casterClass}</td>
          </tr>
          <tr>
            <td>Level: </td>
            <td>{props.spell.level}</td>
          </tr>
          <tr>
            <td>School: </td>
            <td>{props.spell.school}</td>
          </tr>
          <tr>
            <td>Range: </td>
            <td>{props.spell.range}</td>
          </tr>
          <tr>
            <td>Casting time: </td>
            <td>{props.spell.castingTime}</td>
          </tr>
          <tr>
            <td>Duration:</td>
            <td>{props.spell.duration}</td>
          </tr>
          <tr>
            <td>Concentration:</td>
            <td>{props.spell.concentration ? "Yes" : "No"}</td>
          </tr>
          <tr>
            <td>Ritual:</td>
            <td>{props.spell.ritual ? "Yes" : "No"}</td>
          </tr>
          <SpellProperty
            propertyName="Archetype"
            prop={props.spell.archetype}
          ></SpellProperty>
          <SpellProperty
            propertyName="Domain"
            prop={props.spell.domains}
          ></SpellProperty>
          <SpellProperty
            propertyName="Patrons"
            prop={props.spell.patrons}
          ></SpellProperty>
          <SpellProperty
            propertyName="Circles"
            prop={props.spell.circles}
          ></SpellProperty>
          <SpellProperty
            propertyName="Oaths"
            prop={props.spell.oaths}
          ></SpellProperty>
          <SpellProperty
            propertyName="Components"
            prop={props.spell.components}
          ></SpellProperty>
          <SpellProperty
            propertyName="Source"
            prop={props.spell.page}
          ></SpellProperty>
        </tbody>
      </table>
      {props.spell.gif && props.screenWidth <= 500 && (
        <div>
          <img
            src={props.spellImages[props.spell.gif]}
            alt={props.spell.source}
            className="spell-image"
          />
        </div>
      )}
      <DescriptionProperty data={props.spell.desc}></DescriptionProperty>
      {props.spell.higherLevel && "Higher level: " + props.spell.higherLevel}
    </div>
  );
};

export default Spell;
