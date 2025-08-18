
import { Fragment } from 'react';

import SimpleTable from './SimpleTable';

const GroupedDetailRow = ({id, label, data, onDisplay, actionButtons}) => {

  const groupCells = Object.values(data).map((collection, i) => {
    const formattedCollection = onDisplay(collection);
    return (
      <td key={`${id}-${i}`} className='grouped-detail-data-cell'>
        <SimpleTable data={formattedCollection} actionButtons={actionButtons} />
      </td>
    );
  });

  return (
    <Fragment>
      <tr className='grouped-detail-row'>
        <td key={`${id}-label`} className='grouped-detail-data-cell'>{label}</td>
        {groupCells}
      </tr>
    </Fragment>
  );
}

export default GroupedDetailRow;
