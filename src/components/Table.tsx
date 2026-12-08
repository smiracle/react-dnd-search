import Entry from "./Entry";
import TableCells from "./TableCells";

interface TableProps {
  data: any;
}

const Table: React.FC<TableProps> = (props) => {
  if (typeof props.data == "object") {
    // Recursively output entries
    switch (props.data.type) {
      case "table":
        return (
          <table className="table-border card-table">
            <tbody>
              {props.data.caption && (
                <tr>
                  <td colSpan={2} className="centerText">
                    <b>{props.data.caption}</b>
                  </td>
                </tr>
              )}
              {props.data.name && (
                <tr>
                  <td>
                    <b>{props.data.name}</b>
                  </td>
                </tr>
              )}
              <tr>
                {props.data.colLabels &&
                  props.data.colLabels.map((label: any, index: number) => {
                    return (
                      <th key={index} className="table-border">
                        {label}
                      </th>
                    );
                  })}
              </tr>

              {props.data.rows &&
                props.data.rows.map((row: any, index: number) => {
                  row.map((cell: any, index2: number) => {
                    return (
                      <tr key={index2}>
                        <td>{cell}</td>
                      </tr>
                    );
                  });
                  return (
                    <tr key={index}>
                      <TableCells key={index} data={row} />
                    </tr>
                  );
                })}
            </tbody>
          </table>
        );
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

export default Table;
