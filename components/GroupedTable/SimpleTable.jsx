
import './SimpleTable.scss';

const SimpleTable = ({data, actionButtons}) => {
  const makeTableCells = ({id, ...rowData}) => Object.entries(rowData).map(([key, value]) => (
    value && (
      <td key={key} className='simple-table-data-cell' title={value}>
        {actionButtons[key] ? actionButtons[key].map(({label, onClick}, i) => (
            <button key={i} className='simple-table-action-button' onClick={(e) => onClick({id, ...rowData}, e)}>
              {label}
            </button>
        )) : value}
      </td>
    )
  ));

  const makeTableRows = (rowsData) => rowsData.map((rowData) => (
    <tr key={rowData.id} className='simple-table-row'>
      {makeTableCells(rowData)}
    </tr>
  ));

  return (
    <table className='simple-table'>
      <tbody className='simple-table-body'>
        {makeTableRows(data)}
      </tbody>
    </table>
  )
};

export default SimpleTable;
