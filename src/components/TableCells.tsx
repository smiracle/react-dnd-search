interface TableCellsProps {
  data: any;
}

const TableCells: React.FC<TableCellsProps> = (props) => {
  return props.data.map((cell: any, index: number) => {
    return (
      <td key={index} className="table-border">
        {cell}
      </td>
    );
  });
};
export default TableCells;
