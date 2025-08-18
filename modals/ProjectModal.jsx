import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { DateTime, Interval } from 'luxon';

import Modal from '../components/Modal';
import Button from '../components/Form/Button';

import { createAsyncProject } from '../reducers/projectsReducer';

import './ProjectModal.scss';

/**
 * If from AND to are filled, will check that the selected interval will contains from/to one
 */
const ProjectModal = ({label = '', from = '', to = '', onClose}) => {
  const dispatch = useDispatch();
  const [labelValue, setLabelValue] = useState(label);
  const [fromValue, setFromValue] = useState(from);
  const [toValue, setToValue] = useState(to);
  const [formErrors, setFormErrors] = useState({});

  const isRequiredIntervalValid = () => {
    if (fromValue && toValue && from && to) {
      const requiredInterval = Interval.fromDateTimes(
        DateTime.fromISO(from),
        DateTime.fromISO(to).endOf('month')
      );
      const currentInterval = Interval.fromDateTimes(
        DateTime.fromISO(fromValue),
        DateTime.fromISO(toValue).endOf('month')
      );
      return currentInterval.overlaps(requiredInterval);
    }
    return true;
  }

  const onLabelChange = (event) => {
    setLabelValue(event.target.value);
  }

  const onFromChange = (event) => {
    setFromValue(event.target.value);
  }

  const onToChange = (event) => {
    setToValue(event.target.value);
  }

  const onClick = () => {
    const errors = {};
    if (!labelValue) {
      errors.label = 'Champ requis';
    }
    if (!fromValue) {
      errors.dateFrom = 'Champ requis';
    }
    if (!toValue) {
      errors.dateTo = 'Champ requis';
    }
    if (DateTime.fromISO(fromValue) > DateTime.fromISO(toValue)) {
      errors.dateFrom = 'La date de début doit être avant la date de fin';
    }
    if (!isRequiredIntervalValid()) {
      errors.dateFrom = `L'interval de dates doit contenir l'interval requis ${from} / ${to}`;
    }
    if (Object.keys(errors).length > 0) {
      return setFormErrors(errors);
    }
    const project = {
      label: labelValue,
      dateFrom: fromValue + '-01',
      dateTo: toValue + '-01'
    }
    dispatch(createAsyncProject(project));
    onClose();
  }

  return (
    <Modal className="modal-project" title="Ajout d'un projet" onClose={onClose}>
      <label htmlFor="label">Nom</label>
      {formErrors.label || ''}
      <input type="text" name="label" id="label" value={labelValue} onChange={onLabelChange} />
      <label htmlFor="from">De</label>
      {formErrors.dateFrom || ''}
      <input type="month" name="from" id="from" value={fromValue} onChange={onFromChange} />
      <label htmlFor="to">A</label>
      {formErrors.dateTo || ''}
      <input type="month" name="to" id="to" value={toValue} onChange={onToChange} />
      <Button className="modal-project-submit" label="Enregistrer" onClick={onClick} />
    </Modal>
  );
}

export default ProjectModal;
