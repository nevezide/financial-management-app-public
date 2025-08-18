
import { useState, Fragment } from 'react';

const GroupedRow = ({id, label, groupData, onDisplay, children}) => {
  const [contentShown, setContentShown] = useState(false);

  const computedCells = groupData.map((item, i) => (
    <td key={`${i}-computed`} className='grouped-row-data-cell'>{onDisplay(item)}</td>
  ));

  const onGroupClick = () => {
    setContentShown(!contentShown);
  }

  return (
    <Fragment>
      <tr className={`grouped-row ${contentShown && 'unfolded'}`} onClick={onGroupClick}>
        <td key={`${id}-label`} className='grouped-row-data-cell'>{label}</td>
        {computedCells}
      </tr>
      {
        contentShown && children
      }
    </Fragment>
  );
}

export default GroupedRow;
