import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { DateTime } from 'luxon';

import config from '../config';

const fetchOperations = (currentMonth) => {
  const [year, month] = currentMonth.split('-');
  return axios.get(`${config.operationListUrl}/year/${year}/month/${month}`)
    .then((response) => response.data);
}

const saveChangedOperations = (operationsToSave) => {
  return axios({
    method: 'PUT',
    url: `${config.operationListUrl}`,
    data: operationsToSave
  })
  .then((response) => response.data)
}

const retrieveLastBankOperations = (bankAPIToken) => {
  return axios({
    url: `${config.operationListUrl}/latest`,
    headers: {
      'X-Bank-API-Token': bankAPIToken
    }
  }).then((response) => response.data)
}

export const fetchAsyncOperations = createAsyncThunk('operations/fetchOperations', async (currentMonth, thunkApi) => {
  try {
    const data = await fetchOperations(currentMonth);

    return data;
  } catch (error) {
    console.error('Erreur lors de la récupération des opérations:', error);

    const message = 'Impossible de récupérer les opérations';
    thunkApi.dispatch({type: 'alerts/addAlert', payload: {type: 'error', message}});

    throw error;
  }
});

export const saveChangedAsyncOperations = createAsyncThunk('operations/saveChangedOperations', async (_, thunkApi) => {
  try {
    //TODO : Find a way to use local state instead of have full access to all states
    const state = thunkApi.getState().operations;
    const operationsToSave = state.data.filter((operation) => operation.isChanged);

    if (operationsToSave.length === 0) {;
      const message = `Aucune opération à mettre à jour`;
      thunkApi.dispatch({type: 'alerts/addAlert', payload: {message}});
      return state.data;
    }

    const savedOperations = await saveChangedOperations(operationsToSave);

    const message = `Opérations mises à jour avec succès`;
    thunkApi.dispatch({type: 'alerts/addAlert', payload: {message}});

    // Update state with saved operations (will clean isChanged flags on data rows)
    return state.data.map((operation) => {
      const foundOperation = savedOperations.find((o) => o.id === operation.id);
      if (foundOperation) {
        return foundOperation;
      }
      return operation;
    });
  } catch (error) {
    console.error('Erreur lors de la modification des opérations:', error);

    const message = 'Impossible de mettre à jour les opérations';
    thunkApi.dispatch({type: 'alerts/addAlert', payload: {type: 'error', message}});

    throw error;
  }
});

export const retrieveLastBankAsyncOperations = createAsyncThunk('operations/retrieveLastBankOperations', async ({currentMonth, bankAPIToken}, thunkApi) => {
  try {
    //TODO : Find a way to use local state instead of have full access to all states
    const state = thunkApi.getState().operations;
    const data = await retrieveLastBankOperations(bankAPIToken);

    const message = `Dernières opérations récupérées avec succès depuis la banque`;
    thunkApi.dispatch({type: 'alerts/addAlert', payload: {message}});

    const currentMonthData = data.filter((operation) => {
      const dateValueMonth = DateTime.fromISO(operation.dateValue).toFormat('yyyy-MM')
      return dateValueMonth === currentMonth;
    });

    return currentMonthData.concat(state.data);
  } catch (error) {
    console.error('Erreur lors de la récupération des dernières opérations:', error);

    const message = 'Impossible de récupérer les dernières opérations';
    thunkApi.dispatch({type: 'alerts/addAlert', payload: {type: 'error', message}});

    throw error;
  }
});

const updateOperation = (state, action) => {
  const data = state.data.map((operation) => {
    if (operation.id === action.payload.id) {
      return {
        ...action.payload,
        isChanged: true
      }
    }
    return operation;
  });

  return {
    ...state,
    data
  };
}

const operationsSlice = createSlice({
  name: 'operations',
  initialState: {
    loading: false,
    processing: false,
    data: [],
  },
  reducers: {
    updateOperation
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAsyncOperations.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAsyncOperations.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchAsyncOperations.rejected, (state) => {
        state.loading = false;
      })
      .addCase(retrieveLastBankAsyncOperations.pending, (state) => {
        state.loading = true;
      })
      .addCase(retrieveLastBankAsyncOperations.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(retrieveLastBankAsyncOperations.rejected, (state) => {
        state.loading = false;
      })
      .addCase(saveChangedAsyncOperations.pending, (state) => {
        state.processing = true;
      })
      .addCase(saveChangedAsyncOperations.fulfilled, (state, action) => {
        state.processing = false;
        state.data = action.payload;
      })
      .addCase(saveChangedAsyncOperations.rejected, (state) => {
        state.processing = false;
      });
  },
});

export default operationsSlice.reducer;
