
import GroupedRow from './GroupedRow';
import GroupedDetailRow from './GroupedDetailRow';

/** GroupedTableBody
 *
 * @param {Array}    tree                 - Array of {id, label, children: [{id, label}]}
 * @param {Object}   treeDetail           - Key must be tree id to link with it, as {id : data, id: data, ...}
 * @param {Object}   treeAggregation      - Aggregation result for each tree id (built from aggregate method), as {id: [r1, r2, ...]]}
 * @param {String}   noChildCategoryLabel     - Label displayed when a treeDetail item is associated to a tree item having child
 * @param {Function} onDisplayDetail      - treeDetail collection item format function, called with each collection item.
 * @param {Function} onDisplayAggregation - aggregation value format function
 *
 * @returns Array<GroupRow> as following example tree :
 * GroupRow        level 0 
 *     (GroupDetailRow  aucun   detail)
 *     GroupRow        level 1
 *         (GroupDetailRow          detail)
 *     GroupRow        level 1
 *         (GroupDetailRow          detail)
 * GroupRow        level 0
 *     (GroupDetailRow  aucun   detail)
 *     GroupRow        ...
 * ...
 */
const GroupedTableBody = ({
  tree, treeDetail, treeAggregation, noChildCategoryLabel, onDisplayDetail,
  onDisplayAggregation, detailActionButtons
}) => {
  /* Add left padding to label (for tree display) */
  const leftPadLabel = (label, nbPads) => `${'\xA0'.repeat(nbPads * 6)}${label}`;

  const makeBunch = (bunchTree, level) => {
    return bunchTree.map(({id, label, children}) => {
      const hasChildren = (children && children.length > 0);
      const groupTreeDetailItem = treeDetail[id];
      const groupChildren = [];

      if (groupTreeDetailItem) {
          const groupDetailLabel = hasChildren ? leftPadLabel(noChildCategoryLabel, level + 1) : '';
          groupChildren.push(
            <GroupedDetailRow key={id} id={id} label={groupDetailLabel} data={groupTreeDetailItem}
              onDisplay={onDisplayDetail} actionButtons={detailActionButtons}
            />
          );
      }

      if (hasChildren) {
          groupChildren.push.apply(groupChildren, makeBunch(children, level + 1));
      }

      return (
          <GroupedRow key={id} id={id} label={leftPadLabel(label, level)} groupData={treeAggregation[id]}
                      children={groupChildren} onDisplay={onDisplayAggregation}
          />
      );
    });
  }

  /* Perfs : 4 - 7ms
   * const start = performance.now();
   * ...
   * const end = performance.now();
   * console.log(end - start)
   */
  const rows = makeBunch(tree, 0);

  return (
    <tbody className='grouped-table-body'>
      {rows}
    </tbody>
  );
}

export default GroupedTableBody;
