import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createSelector } from '@reduxjs/toolkit';
import { Info, DateTime } from 'luxon';

import GroupedTable from '../components/GroupedTable/GroupedTable';
import YearSelector from '../components/Form/YearSelector';
import ProvisionalOperationModal from '../modals/ProvisionalOperationModal';
import Button from '../components/Form/Button';

import { fetchAsyncBeginYearSolde } from '../reducers/metricsReducer';
import { fetchAsyncCategories } from '../reducers/categoriesReducer';
import { 
  fetchAsyncTreasureSituation,
  deleteAsyncProvisionalOperation,
  setAsyncProvisionalOperationnBank
} from '../reducers/treasureReducer';

import './TreasurePage.scss';

const TreasurePage = () => {
  const MONEY_DEVISE = '€';

  const [currentYear, setCurrentYear] = useState(DateTime.now().toFormat('yyyy'));
  const dispatch = useDispatch();
  const beginYearSolde = useSelector((state) => state.metrics.data.beginYearSolde);
  const constants = useSelector((state) => state.metrics.constants);
  const treasureSituation = useSelector((state) => state.treasure.data);
  const categoriesForModal = useSelector((state) => state.categories.selectOptions);
  const [isModalProvisionalOperationShown, setIsModalProvisionalOperationShown] = useState(false);
  const filteredCategoriesSelector = createSelector(
    [(state) => state.categories.data],
    (categories) => categories.filter((c) => c.type !== 'Excluded')
  );
  const categories = useSelector(filteredCategoriesSelector);

  useEffect(() => {
    dispatch(fetchAsyncCategories());
  }, []);

  useEffect(() => {
    dispatch(fetchAsyncTreasureSituation(currentYear));
    dispatch(fetchAsyncBeginYearSolde(currentYear));
  }, [currentYear]);

  const onFormatRow = (row) => row
      .map(({id, label, userLabel, value, isProvisionalOperation}) => ({
        id,
        label: (!userLabel || userLabel === '') ? label : userLabel,
        value: value + MONEY_DEVISE,
        isProvisionalOperation
      }));

  const onDisplayValue = (value) => value === 0 ? '' : (Math.round(value * 100) / 100) + MONEY_DEVISE;

  const onDimensionParse = (item) => {
    return [
      new Date(item.dateValue).getMonth() + 1,
      item.type,
    ]
  }

  const makeDimensions = (months, operationTypes) => {
    const monthsDim = months.map((month, id) => ({
      label: month.charAt(0).toUpperCase() + month.slice(1),
      id: id + 1
    }));
    const typesDim = Object.entries(operationTypes).map(
      ([label, id]) => ({id, label})
    );
    return [
      monthsDim,
      typesDim,
    ];
  }

  const makeSolde = (solde) => (totals) => {
    const cumuls = [];
    totals.forEach((value, i) => {
      // Crédits
      if (i % 2 === 0) {
        const lastValue = cumuls.length === 0 ? solde : cumuls[cumuls.length - 1];
        cumuls.push(lastValue + value);
      // Débits
      } else {
        const lastValue = cumuls[cumuls.length - 1];
        cumuls[cumuls.length - 1] = lastValue - value;
      }
    });
    return [{colSpan: 1, label: `Solde début année ${solde}${MONEY_DEVISE}`}].concat(cumuls.map((value) => ({
      colSpan: 2,
      label: onDisplayValue(value)
    })));
  }

  const config = {
    treeLabel: 'Catégorie',
    treeIdField: 'categoryId',
    dimensions: makeDimensions(
      Info.months('long'),
      constants.operationTypes
    ),
    aggregation: {
        fieldName: 'value',
        onDisplay: onDisplayValue,
        totalLabel: 'Total'
    },
    detail : {
      noChildCategoryLabel: '*** Aucune ***',
      onDisplay: onFormatRow,
      onDimensionParse: onDimensionParse,
      actionButtons : {
        isProvisionalOperation: [{
          label: '❌',
          onClick: (rowData, _) => dispatch(deleteAsyncProvisionalOperation(rowData.id))
        },{
          label: '✅',
          onClick: (rowData, event) => dispatch(setAsyncProvisionalOperationnBank(rowData.id))
        }]
      }
    },
    footer : {
      onDisplay: onDisplayValue,
      onExtraData: makeSolde(beginYearSolde.solde)
    }
  };

  const onYearChange = (value) => {
    setCurrentYear(value);
  }

  const onProvisionalOperationModalClose = () => {
    setIsModalProvisionalOperationShown(false);
  }

  const onProvisionalOperationModalOpen = () => {
    setIsModalProvisionalOperationShown(true);
  }

  return (
    <main className="page-treasure">
      <nav className="control-bar">
        <p>Année</p>
        <YearSelector onChange={onYearChange} currentYear={currentYear} />
        <Button label="Créer une opération prévisionnelle" onClick={onProvisionalOperationModalOpen} />
      </nav>
      <div className="container">
        {
          isModalProvisionalOperationShown &&
          <ProvisionalOperationModal onClose={onProvisionalOperationModalClose} currentCategories={categoriesForModal} monthYearDate="2024-01-01" />
        }
        <GroupedTable tree={categories} data={treasureSituation} config={config} />
      </div>
    </main>
  );
};

export default TreasurePage;
