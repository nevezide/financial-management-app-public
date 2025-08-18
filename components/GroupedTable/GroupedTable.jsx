import { useMemo } from 'react';

import GroupedTableHeader from './GroupedTableHeader';
import GroupedTableFooter from './GroupedTableFooter';
import GroupedTableBody from './GroupedTableBody';

import './GroupedTable.scss';

const computeBlankRows = (dimensions) => {
  const generateIDs = (dimIndex) => {
    if (dimIndex === dimensions.length - 1) {
      return dimensions[dimIndex].map((dim) => dim.id);
    }
    if (dimIndex === 0) {
      const acc = {};
      dimensions[dimIndex].forEach((dim) => {
        generateIDs(dimIndex + 1).forEach((t) => {
          acc[`${dim.id}-${t}`] = [];
        });
      });
      return acc;
    }
    const acc = [];
    dimensions[dimIndex].forEach((dim) => {
      generateIDs(dimIndex + 1).forEach((t) => {
        acc.push(`${dim.id}-${t}`);
      });
    });
    return acc;
  }

  return generateIDs(0);
}

/* Aggregates the group table following tree
 *
 * Perfs : 10 - 20ms
 * const start = performance.now();
 * ...
 * const end = performance.now();
 * console.log(end - start)
 */
const aggregate = (tree, treeDetail, aggregationField, dimensions) => {

  const aggregationTree = {};
  const nbDataFields = dimensions.reduce((acc, d) => {
    acc *= d.length;
    return acc;
  }, 1)

  const aggregateBunch = (treeBunch, level, parentComputed) => {
    treeBunch.forEach(({id, children}) => {
      // Detail collections aggregation computing
      const computedDetail = Object.values(treeDetail[id] || computeBlankRows(dimensions)).reduce((acc, collection, index) => {
        acc[index] = collection.reduce((acc, item) => acc + item[aggregationField], 0);
        return acc;
      }, []);
  
      if (children && children.length > 0) {
        aggregateBunch(children, level + 1, computedDetail);
      }

      // Children group rows and Detail collections aggregation computing
      for (let i = 0 ; i < nbDataFields ; i += 1) {
        parentComputed[i] = (parentComputed[i] || 0) + (computedDetail[i] || 0);
      }

      aggregationTree[id] = computedDetail;
    });
  }

  const totals = [];
  aggregateBunch(tree, 0, totals);
  aggregationTree['totals'] = totals;

  return aggregationTree;
}

/* Perfs : 5 - 7ms
 * const start = performance.now();
 * ...
 * const end = performance.now();
 * console.log(end - start)
 */
const computeData = (dimensions, data, treeIdField, onDimensionParse) => {
  const groupDetailData = {};

  data.forEach((item, i) => {
    const itemTreeId = item[treeIdField]
    if (!groupDetailData[itemTreeId]) {
      groupDetailData[itemTreeId] = computeBlankRows(dimensions);
    }
    const dimensionsId = onDimensionParse(item).reduce((acc, dimValue) => {
      return acc === '' ? dimValue : `${acc}-${dimValue}`;
    }, '');
    groupDetailData[itemTreeId][dimensionsId].push(item);
  });

  return groupDetailData;
}

/** GroupedTable
 * 
 * @prop {Object}     config {
 *   treeLabel:    The first column label, will be displayed in top of first cell.
 *   treeIdField : The detail row field name to map with tree id
 *   dimensions:   Table dimensions (shown in table headers)
 *                 One array per dimension, with following format
 *                 [{id: 1, label: 'label 1'}, {id: 2, label: 'label 2'}, ...]
 *   aggregation: {
 *     fieldName: Detail collection field name used for aggregation (must be a number field)
 *     onDisplay: Call with each aggregation value to format the display of it
 *     totalLabel : Table total label displayed into first footer cell
 *   }
 *   detail : {
 *     noChildCategoryLabel: Label displayed when a detail collection is associated with a category having children
 *     onDisplay: treeDetail collection item format function, called with each collection item.
 *                Must return the data to display as object.
 *     onDimensionParse: Function to map detail row with dimension ids.
 *                       Called with a data row object, must return an array with one value per dimension (in same order has dimensions)
 *   }
 *   footer : {
 *     onDisplay: Call with each aggregation value to format the display of it
 *     onExtraData : Custom extra computed rows function, called with footer total aggregated data
 *   }
 * }
 *
 * @prop {Array<any>} tree       
 *       Table rows grouping based on it, each item must have at least {id, label, children}.
 * @prop {Object}     treeDetail
 *       Data regrouped using tree. Must be an object with keys matching tree.id
 */
const GroupedTable = ({config, tree, data}) => {
  const aggregationConfig = config.aggregation;
  const detailConfig = config.detail;
  const footerConfig = config.footer;
  const treeDetail = useMemo(
    () => computeData(config.dimensions, data, config.treeIdField, config.detail.onDimensionParse),
    [data, config]
  );
  const aggregationTree = useMemo(
    () => aggregate(tree, treeDetail, aggregationConfig.fieldName, config.dimensions),
    [tree, treeDetail, aggregationConfig]
  );
  return (
    <div className='grouped-table-container'>
      <table className='grouped-table'>
        <GroupedTableHeader config={config.dimensions} rowLabel={config.treeLabel} />
        <GroupedTableBody tree={tree} treeDetail={treeDetail} treeAggregation={aggregationTree}
                          onDisplayDetail={detailConfig.onDisplay} onDisplayAggregation={aggregationConfig.onDisplay}
                          noChildCategoryLabel={detailConfig.noChildCategoryLabel}
                          detailActionButtons={detailConfig.actionButtons}
        />
        <GroupedTableFooter data={aggregationTree['totals']} rowLabel={aggregationConfig.totalLabel}
                            onDisplay={footerConfig.onDisplay} onExtraData={footerConfig.onExtraData}
        />
      </table>
    </div>
  );
};

export default GroupedTable;
