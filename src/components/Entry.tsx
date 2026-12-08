import Table from "./Table";
import List from "./List";
interface EntryProps {
  data: any;
}

const Entry: React.FC<EntryProps> = (props) => {
  if (typeof props.data == "object") {
    // Recursively output entries
    switch (props.data.type) {
      case "list":
        return <List data={props.data} />;
      case "table":
        return <Table data={props.data} />;
      case "entries":
      default:
        return (
          <div>
            {props.data.name && <b>{props.data.name}</b>}
            {props.data.entries &&
              props.data.entries.map((entry: any, index: number) => {
                return <Entry key={index} data={entry} />;
              })}
          </div>
        );
    }
  } else {
    //Output the string
    const firstPeriodIndex = props.data.indexOf(".");
    if (firstPeriodIndex > -1 && firstPeriodIndex < 25) {
      return (
        <div>
          <span>
            <b>
              <i>{props.data.substring(0, firstPeriodIndex)}</i>
            </b>
            {props.data.substring(firstPeriodIndex)}
          </span>
        </div>
      );
    } else {
      return props.data && <div>{props.data}</div>;
    }
  }
};

export default Entry;
