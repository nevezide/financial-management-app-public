import { useState } from 'react';
import { useDispatch } from 'react-redux';

import Modal from '../components/Modal';
import Button from '../components/Form/Button';
import SelectBox from '../components/Form/SelectBox';

import { createAsyncCategory } from '../reducers/categoriesReducer';

import './CategoryModal.scss';

const CategoryModal = ({currentCategories, categoryTypes, label = '', type = '--', idParent = 0, onClose}) => {
  const dispatch = useDispatch();
  const [labelValue, setLabelValue] = useState(label);
  const [typeValue, setTypeValue] = useState(type);
  const [parentValue, setParentValue] = useState(idParent);
  const [formErrors, setFormErrors] = useState({});
  const categoriesOptions = [{
    value: 0,
    label: '--',
  }].concat(currentCategories.filter((c) => c.level === 0));
  const typesOptions = [{
    value: '--',
    label: '--',
  }].concat(categoryTypes);

  const onLabelChange = (event) => {
    setLabelValue(event.target.value);
  }

  const onTypeChange = (_, value) => {
    setTypeValue(value);
  }

  const onParentChange = (_, value) => {
    setParentValue(parseInt(value));
  }

  const onClick = () => {
    const errors = {};
    if (!labelValue) {
      errors.label = 'Champ requis';
    }
    if (typeValue === '--') {
      errors.type = 'Champ requis';
    }
    if (Object.keys(errors).length > 0) {
      return setFormErrors(errors);
    }
    const category = {
      label: labelValue,
      type: typeValue
    };
    if (parentValue > 0) {
      category.idParent = parentValue;
    }
    dispatch(createAsyncCategory(category));
    onClose();
  }

  return (
    <Modal className="modal-category" title="Ajout d'une catégorie" onClose={onClose}>
      <label htmlFor="label">Nom</label>
      {formErrors.label || ''}
      <input type="text" name="label" id="label" value={labelValue} onChange={onLabelChange} />
      <label htmlFor="type">Type</label>
      {formErrors.type || ''}
      <SelectBox fieldName="type" options={typesOptions} onChange={onTypeChange} />
      <label htmlFor="parent">Catégorie parente</label>
      {formErrors.parent || ''}
      <SelectBox fieldName="parent" options={categoriesOptions} onChange={onParentChange} />
      <Button className="modal-category-submit" label="Enregistrer" onClick={onClick} />
    </Modal>
  );
}

export default CategoryModal;
