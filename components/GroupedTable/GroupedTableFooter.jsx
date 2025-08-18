/** GroupedTableFooter
 * 
 * @prop {Array<any>} data        : Array of footer row values
 * @prop {String}     rowLabel    : Footer row label (displayed in first footer cell)
 * @prop {Function}   onDisplay   : aggregation value format function
 * @prop {Function}   onExtraData : custom extra computed rows function, called with footer aggregated data
 */
const GroupedTableFooter = ({data, rowLabel, onDisplay, onExtraData}) => {
  return (
    <tfoot className='grouped-table-foot'>
      <tr className='grouped-table-foot-row'>
        <th className='grouped-table-foot-cell'>{rowLabel}</th>
        {
          data.map((value, i) => <th key={i} className='grouped-table-foot-cell'>{onDisplay(value)}</th>)
        }
      </tr>
      {
        onExtraData && <tr className='grouped-table-foot-row'>
          {
            onExtraData(data).map((d, i) => <th key={i} colSpan={d.colSpan} className='grouped-table-foot-cell'>{d.label}</th>)
          }
        </tr>
      }
    </tfoot>
  );
}

export default GroupedTableFooter;
