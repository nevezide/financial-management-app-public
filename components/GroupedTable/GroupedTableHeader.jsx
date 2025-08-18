import { useMemo } from 'react';

const computeColSpans = (headers) => {
  const colSpans = [];

  for (let i = 0; i < headers.length ; i += 1) {
    let colSpan = 1;
    for (let j = i + 1; j < headers.length ; j += 1) {
      colSpan *= headers[j].length;
    }
    colSpans.push(colSpan);
  }

  return colSpans;
}

// TODO A fusionner avec la génération des lignes / cellules d'entête
const computeHeaders = (headers) => {
  const acc = [headers[0]];

  const compute = (headerIndex) => {
    if (headerIndex >= headers.length) {
      return acc;
    }

    const result = acc[headerIndex - 1].flatMap((headerItem) => {
      return headers[headerIndex].map((currentHeader) => ({
        id: headerItem.id + currentHeader.id,
        label: currentHeader.label,
      }));
    });
    acc.push(result);

    return compute(headerIndex + 1);
  }

  return compute(1);
}

/** GroupedTableHeader
 * 
 * @prop {Array<Array<String | Object>>} columnLabels
 *       Multiple Column headers titles.
 *       First array contains header rows and for each, a second array of column titles
 *       Column titles must are [{id: 1, label: 'label 1'}, {id: 2, label: 'label 2'}, ...]
 * Example : [
 *   [{ "id": 1, "label": "Janvier" }, { "id": 2, "label": "Février" }, ...10],
 *   [{ "id": "C", "label": "Incomes" }, { "id": "D", "label": "Expenses" }, ...22 ]
 * ]
 * @prop {String} rowLabel : Header row label (displayed in first header cell of first header row)
 */
const GroupedTableHeader = ({rowLabel, config}) => {
  const headers = useMemo(
    () => computeHeaders(config),
    [config]
  );
  const colSpans = useMemo(
    () => computeColSpans(config),
    [config]
  )

  return (
    <thead className='grouped-table-head'>
      {
        headers.map((headerRow, i) => (
          <tr key={i} className='grouped-table-head-row'>
            <th className='grouped-table-head-cell'>{i === 0 && rowLabel}</th>
            {
              headerRow.map((headerTitle, j) => (
                <th colSpan={colSpans[i]} key={j} className='grouped-table-head-cell'>{headerTitle.label}</th>
              ))
            }
          </tr>
        ))
      }
    </thead>
  );
}

export default GroupedTableHeader;
