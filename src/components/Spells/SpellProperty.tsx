interface SpellPropertyProps {
  prop: any;
  propertyName: any;
}

const SpellProperty: React.FC<SpellPropertyProps> = (props) => {
  return (
    props.prop && (
      <tr>
        <td className="rightAlign">{props.propertyName}: </td>
        <td dangerouslySetInnerHTML={{ __html: props.prop }}></td>
      </tr>
    )
  );
};

export default SpellProperty;
