import { useState } from 'react';

import SelectBox from '../Form/SelectBox';
import TextBox from '../Form/TextBox';

/*
 * props
 * - data         : row data object
 * - config       : fields config {fieldName: {label, isReadOnly, selectOptions, display}, fieldName: {...}}
 * - onRowChanged : function called with data when a value changed in a row
 * - isChanged    : true if the row is marked as changed
 */
const EditTableRow = (props) => {
  /* rowData : memoize for multiple changes in same row */
  const [rowData, setRowData] = useState(props.data);

  const onValueChanged = (fieldName, value) => {
    const { type } = props.config[fieldName];
    const newData = Object.assign({}, rowData);

    if (type === 'integer') {
      newData[fieldName] = parseInt(value, 10);
    } else if (type === 'float') {
      newData[fieldName] = parseFloat(value);
    } else if (type === 'text') {
      newData[fieldName] = value;
    } else {
      throw new Error(`Not Implemented TableRow data type ${type}`);
    }

    setRowData(newData);
    props.onRowChanged(newData);
  }

  const cells = Object.keys(props.config).map((fieldName) => {
    const {
      isReadOnly, selectOptions, display, applyClassName
    } = props.config[fieldName];
    const value = display ? display(rowData) : rowData[fieldName];
    const className = applyClassName ? applyClassName(rowData) : '';

    if (selectOptions) {
      return (
        <td key={fieldName} className={className}>
          <SelectBox fieldName={fieldName} defaultValue={value} onChange={onValueChanged} options={selectOptions} />
        </td>
      )
    } else if (isReadOnly) {
      return (
        <td key={fieldName} className={className}>{value}</td>
      )
    }

    return (
      <td key={fieldName} className={className}>
        <TextBox fieldName={fieldName} defaultValue={value} onChange={onValueChanged} />
      </td>
    )
  });

  return (
    <tr className={props.isChanged ? 'row-changed' : ''}>{cells}</tr>
  );
}

export default EditTableRow;
