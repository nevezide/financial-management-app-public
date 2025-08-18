
const EditTableHead = (props) => {
  const addButtonsCells = props.config.map(({label, onAddOption}) => (
    <td key={label + '-button-cell'}>
      { onAddOption &&
        <button onClick={onAddOption}>Ajouter</button>
      }
    </td>
  ))

  return (
    <thead>
      <tr>
        {
          props.config.map(({label}) => (
            <th key={label}>
              <div className="label">{label}</div>
            </th>
          ))
        }
      </tr>
      {
        addButtonsCells.length &&
        <tr>
          { addButtonsCells }
        </tr>
      }
    </thead>
  );
}

export default EditTableHead;
