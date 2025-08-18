import EditTableHead from './EditTableHead';
import EditTableRow from './EditTableRow';
import NoData from './NoData';

import './EditTable.scss';

/*
 * props
 * - data         : table data collection [{field: value}, {...}]
 * - config       : fields config [{label: string, isReadOnly: true / false, selectOptions : see SelectBox, display}]
 * - onRowChanged : function called with data when a value changed in a row
 */
const EditTable = (props) => {
  if (!Array.isArray(props.data) || props.data.length === 0) {
    return (
      <NoData />
    );
  }

  return (
    <table className="edit-table">
      <EditTableHead config={Object.values(props.config)} />
      <tbody>
        {
          props.data.map((dataRow) => (
            <EditTableRow key={dataRow.id} data={dataRow} isChanged={dataRow.isChanged} config={props.config} onRowChanged={props.onRowChanged} />
          ))
        }
      </tbody>
    </table>
  )
};

export default EditTable;
