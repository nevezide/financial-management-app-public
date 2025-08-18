import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { DateTime } from 'luxon';

import Modal from '../components/Modal';
import Button from '../components/Form/Button';
import SelectBox from '../components/Form/SelectBox';
import MonthSelector from '../components/Form/MonthSelector';

import { createAsyncProvisionalOperation } from '../reducers/treasureReducer';

import './ProvisionalOperationModal.scss';

const ProvisionalOperationModal = ({currentCategories, amount = 0, label = '', type = 'D', idCategory = 0, onClose}) => {
  const dispatch = useDispatch();
  const [currentMonth, setCurrentMonth] = useState(DateTime.now().toFormat('yyyy-MM'));
  const [labelValue, setLabelValue] = useState(label);
  const [amountValue, setAmountValue] = useState(amount);
  const [typeValue, setTypeValue] = useState(type);
  const [categoryValue, setCategoryValue] = useState(idCategory);
  const [formErrors, setFormErrors] = useState({});
  const categoriesOptions = [{
    value: 0,
    label: '--',
  }].concat(currentCategories);
  const typesOptions = [{
    value: 'C',
    label: 'Crédit'
  },{
    value: 'D',
    label: 'Débit'
  }]

  const onMonthChange = (newMonth) => {
    setCurrentMonth(newMonth);
  }

  const onLabelChange = (event) => {
    setLabelValue(event.target.value);
  }

  const onTypeChange = (_, value) => {
    setTypeValue(value);
  }

  const onAmountChange = (event) => {
    setAmountValue(parseFloat(event.target.value));
  }

  const onCategoryChange = (_, value) => {
    setCategoryValue(parseInt(value));
  }

  const onClick = () => {
    const errors = {};
    if (!labelValue) {
      errors.label = 'Champ requis';
    }
    if (categoryValue === 0) {
      errors.category = 'Champ requis';
    }
    if (parseFloat(amountValue) === 0) {
      errors.amount = 'Champ requis';
    }
    if (Object.keys(errors).length > 0) {
      return setFormErrors(errors);
    }
    const provisionalOperation = {
      label: labelValue,
      type: typeValue,
      value: amountValue,
      categoryId: categoryValue,
      dateOperation: currentMonth + '-01',
      dateValue: currentMonth + '-01'
    };

    dispatch(createAsyncProvisionalOperation(provisionalOperation));
    onClose();
  }

  return (
    <Modal className="modal-provisionalOperation" title="Ajout d'une opération prévisionnelle" onClose={onClose}>
      <label htmlFor="monthYear">Mois</label>
      <MonthSelector onChange={onMonthChange} currentMonth={currentMonth} />
      <label htmlFor="label">Libellé</label>
      {formErrors.label || ''}
      <input type="text" name="label" id="label" value={labelValue} onChange={onLabelChange} />
      <label htmlFor="type">Type</label>
      {formErrors.type || ''}
      <SelectBox fieldName="type" options={typesOptions} onChange={onTypeChange} defaultValue={typeValue} />
      <label htmlFor="amount">Valeur</label>
      {formErrors.amount || ''}
      <input type="number" step="0.01" name="amount" id="amount" value={amountValue} onChange={onAmountChange} />
      <label htmlFor="category">Catégorie</label>
      {formErrors.category || ''}
      <SelectBox fieldName="category" options={categoriesOptions} onChange={onCategoryChange} />
      <Button className="modal-provisionalOperation-submit" label="Créer" onClick={onClick} />
    </Modal>
  );
}

export default ProvisionalOperationModal;
