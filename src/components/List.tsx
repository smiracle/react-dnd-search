import Entry from "./Entry";
import Table from "./Table";
interface ListProps {
  data: any;
}

const List: React.FC<ListProps> = (props) => {
  if (typeof props.data == "object") {
    // Recursively output entries
    switch (props.data.type) {
      case "list":
        return (
          <ul>
            {props.data.items.map((listItem: any, index: number) => {
              return <li key={index}>{listItem}</li>;
            })}
          </ul>
        );
      case "table":
        return <Table data={props.data} />;
      case "entries":
        return (
          <div>
            {props.data.name && <b>{props.data.name}</b>}
            {props.data.entries &&
              props.data.entries.map((entry: any, index: number) => {
                return <Entry key={index} data={entry} />;
              })}
          </div>
        );
      default:
        throw new Error("Unmapped type: " + props.data.type);
    }
  } else {
    //Output the string
    return props.data && <div>{props.data}</div>;
  }
};

export default List;
