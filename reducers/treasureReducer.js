import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

import config from '../config';

const createProvisionalOperation = (provisionalOperation) => {
  return axios({
    method: 'POST',
    url: `${config.provisionalOperationListUrl}`,
    data: provisionalOperation
  })
  .then((response) => response.data);
}

const deleteProvisionalOperation = (provisionalOperationId) => {
  return axios({
    method: 'DELETE',
    url: `${config.provisionalOperationListUrl}/${provisionalOperationId}`,
  })
  .then((response) => response.data);
}

const setProvisionalOperationnBank = (provisionalOperationId) => {
  return axios({
    method: 'POST',
    url: `${config.provisionalOperationListUrl}/${provisionalOperationId}/inBankAck`,
  })
  .then((response) => response.data);
}

const addIsProvisionalOperationFlag = (provisionalOperationList) => {
  return provisionalOperationList.map((po) => {
    po.isProvisionalOperation = true;
    return po;
  })
}

const listTreasureSituationForYear = (year) => {
  return Promise.all([
    axios.get(`${config.operationListUrl}/year/${year}?filterExcluded=1`)
      .then((response) => response.data),
    axios.get(`${config.provisionalOperationListUrl}/year/${year}`)
      .then((response) => addIsProvisionalOperationFlag(response.data))
  ]).then(([data1, data2]) => data1.concat(data2))
};

export const createAsyncProvisionalOperation = createAsyncThunk('treasure/provisionalOperation/create', async (provisionalOperation, thunkApi) => {
  try {
    const data = await createProvisionalOperation(provisionalOperation);

    const message = `Opération prévisionnelle créée avec succès`;
    thunkApi.dispatch({type: 'alerts/addAlert', payload: {message}});

    return data;
  } catch (error) {
    console.error('Erreur lors de la création de l\'opération prévisionnelle:', error);

    const message = 'Impossible de créer l\'opération prévisionnelle';
    thunkApi.dispatch({type: 'alerts/addAlert', payload: {type: 'error', message}});

    throw error;
  }
});

export const deleteAsyncProvisionalOperation = createAsyncThunk('treasure/provisionalOperation/delete', async (provisionalOperationId, thunkApi) => {
  try {
    const data = await deleteProvisionalOperation(provisionalOperationId);

    const message = `Opération prévisionnelle supprimée avec succès`;
    thunkApi.dispatch({type: 'alerts/addAlert', payload: {message}});

    return data;
  } catch (error) {
    console.error('Erreur lors de la suppression de l\'opération prévisionnelle:', error);

    const message = 'Impossible de supprimer l\'opération prévisionnelle';
    thunkApi.dispatch({type: 'alerts/addAlert', payload: {type: 'error', message}});

    throw error;
  }
});

export const setAsyncProvisionalOperationnBank = createAsyncThunk('treasure/provisionalOperation/inBankAck', async (provisionalOperationId, thunkApi) => {
  try {
    const data = await setProvisionalOperationnBank(provisionalOperationId);

    const message = `Opération prévisionnelle mise à jour avec succès`;
    thunkApi.dispatch({type: 'alerts/addAlert', payload: {message}});

    return data;
  } catch (error) {
    console.error('Erreur lors de la mise à jour de l\'opération prévisionnelle:', error);

    const message = 'Impossible de mettre à jour l\'opération prévisionnelle';
    thunkApi.dispatch({type: 'alerts/addAlert', payload: {type: 'error', message}});

    throw error;
  }
});

export const fetchAsyncTreasureSituation = createAsyncThunk('treasure/listTreasureSituationForYear', async (year, thunkApi) => {
  try {
    const data = await listTreasureSituationForYear(year);

    return data;
  } catch (error) {
    console.error('Erreur lors de la récupération des données de situation:', error);

    const message = 'Impossible de récupérer les données de situation';
    thunkApi.dispatch({type: 'alerts/addAlert', payload: {type: 'error', message}});

    throw error;
  }
});

const treasureSlice = createSlice({
  name: 'treasure',
  initialState: {
    loading: false,
    data: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createAsyncProvisionalOperation.pending, (state) => {
        state.processing = true;
      })
      .addCase(createAsyncProvisionalOperation.fulfilled, (state, action) => {
        state.processing = false;
        const newProvisionalOperation = action.payload;
        const newData = state.data;

        newProvisionalOperation.isProvisionalOperation = true;
        newData.push(newProvisionalOperation);
        newData.sort((a, b) => a.label.localeCompare(b.label));

        state.data = newData;
      })
      .addCase(createAsyncProvisionalOperation.rejected, (state) => {
        state.processing = false;
      })
      .addCase(deleteAsyncProvisionalOperation.pending, (state) => {
        state.processing = true;
      })
      .addCase(deleteAsyncProvisionalOperation.fulfilled, (state, action) => {
        state.processing = false;
        const newData = state.data;
        const deletedId = action.payload.id;

        newData.splice(
          newData.findIndex((elt) => elt.id === deletedId),
          1
        );

        state.data = newData;
      })
      .addCase(deleteAsyncProvisionalOperation.rejected, (state) => {
        state.processing = false;
      })
      .addCase(setAsyncProvisionalOperationnBank.pending, (state) => {
        state.processing = true;
      })
      .addCase(setAsyncProvisionalOperationnBank.fulfilled, (state, action) => {
        state.processing = false;
        const newData = state.data;
        const deletedId = action.payload.id;

        newData.splice(
          newData.findIndex((elt) => elt.id === deletedId),
          1
        );

        state.data = newData;
      })
      .addCase(setAsyncProvisionalOperationnBank.rejected, (state) => {
        state.processing = false;
      })
      .addCase(fetchAsyncTreasureSituation.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAsyncTreasureSituation.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchAsyncTreasureSituation.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default treasureSlice.reducer;
