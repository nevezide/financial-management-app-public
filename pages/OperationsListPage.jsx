import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { DateTime } from 'luxon';

// TODO : Find a way to prevent direct dependencies of reducers
import { fetchAsyncOperations, saveChangedAsyncOperations, retrieveLastBankAsyncOperations } from '../reducers/operationsReducer';
import { fetchAsyncProjects } from '../reducers/projectsReducer';
import { fetchAsyncCategories } from '../reducers/categoriesReducer';

import EditTable from '../components/EditTable/EditTable';
import MonthSelector from '../components/Form/MonthSelector';
import Button from '../components/Form/Button';
import ProjectModal from '../modals/ProjectModal';
import CategoryModal from '../modals/CategoryModal';

import './OperationsListPage.scss';

const OperationsListPage = () => {
  const dispatch = useDispatch();
  const operations = useSelector((state) => state.operations);
  const projects = useSelector((state) => state.projects);
  const categories = useSelector((state) => state.categories);
  const [currentMonth, setCurrentMonth] = useState(DateTime.now().minus({months: 1}).toFormat('yyyy-MM'));
  const [bankAPIToken, setBankAPIToken] = useState('');
  const [isModalProjectShown, setIsModalProjectShown] = useState(false);
  const [isModalCategoryShown, setIsModalCategoryShown] = useState(false);

  useEffect(() => {
    dispatch(fetchAsyncCategories());
  }, []);

  useEffect(() => {
    dispatch(fetchAsyncOperations(currentMonth));
    dispatch(fetchAsyncProjects(currentMonth));
  }, [currentMonth]);

  const onRowChanged = (data) => {
    dispatch({type: 'operations/updateOperation', payload: data});
  }

  const onMonthChange = (newMonth) => {
    setCurrentMonth(newMonth);
  }

  const onSaveButtonClick = () => {
    dispatch(saveChangedAsyncOperations());
  }

  const onBankAPITokenChange = (event) => {
    setBankAPIToken(event.target.value);
  }

  const onRetrieveLastOperationsButtonClick = () => {
    dispatch(retrieveLastBankAsyncOperations({currentMonth, bankAPIToken}));
  }

  const onAddProject = () => {
    setIsModalProjectShown(true);
  }

  const onAddCategory = () => {
    setIsModalCategoryShown(true);
  }

  const onProjectModalClose = () => {
    setIsModalProjectShown(false);
  }

  const onCategoryModalClose = () => {
    setIsModalCategoryShown(false);
  }

  const config = {
    id: {
      label: 'Id',
      type: 'integer',
      isReadOnly: true,
    },
    dateOperation: {
      label: 'Date de l\'opération',
      type: 'date',
      isReadOnly: true,
      display: (data) => DateTime.fromISO(data.dateOperation).toLocaleString(DateTime.DATE_SHORT),
    },
    dateValue: {
      label: 'Date de la valeur',
      type: 'date',
      isReadOnly: true,
      display: (data) => DateTime.fromISO(data.dateValue).toLocaleString(DateTime.DATE_SHORT),
    },
    userLabel: {
      label: 'Intitulé',
      type: 'text',
      isReadOnly: false,
      display: (data) => (data.userLabel === '' ? data.label : data.userLabel),
    },
    value: {
      label: 'Montant',
      type: 'float',
      isReadOnly: true,
      display: (data) => (data.type === 'C' ? `+ ${data.value} €` : `- ${data.value} €`),
      applyClassName: (data) => data.type === 'C' ? 'positive' : 'negative',
    },
    projectId: {
      label: 'Projet',
      type: 'integer',
      isReadOnly: false,
      selectOptions: projects.data,
      onAddOption: onAddProject
    },
    categoryId: {
      label: 'Catégorie',
      type: 'integer',
      isReadOnly: false,
      selectOptions: categories.selectOptions,
      onAddOption: onAddCategory
    },
  };

  return (
    <main className="page-operations-list">
      <nav className="control-bar">
        <MonthSelector onChange={onMonthChange} currentMonth={currentMonth} />
        <Button label="Enregistrer" onClick={onSaveButtonClick} />
        <input type="text" placeholder="Bank API Token" value={bankAPIToken} onChange={onBankAPITokenChange} />
        <Button label="Récupérer les dernières opérations" onClick={onRetrieveLastOperationsButtonClick} />
      </nav>
      {operations.loading ? (
        <p>Chargement en cours...</p>
      ) : (
        <EditTable data={operations.data} config={config} onRowChanged={onRowChanged} />
      )}
      {
        isModalProjectShown &&
        <ProjectModal onClose={onProjectModalClose} from={currentMonth} to={currentMonth} />
      }
      {
        isModalCategoryShown &&
        <CategoryModal onClose={onCategoryModalClose} currentCategories={categories.selectOptions} categoryTypes={categories.types} />
      }
    </main>
  );
};

export default OperationsListPage;
