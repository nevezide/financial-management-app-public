import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

import config from '../config';

const currentSolde = () => {
  return axios.get(`${config.metricsUrl}/currentSolde`)
    .then((response) => response.data);
}

const beginYearSolde = (year) => {
  return axios.get(`${config.metricsUrl}/beginYearSolde?year=${year}`)
    .then((response) => response.data);
}

const listTreasureSituationForYear = (year) => {
  return axios.get(`${config.operationListUrl}/year/${year}?filterExcluded=1`)
    .then((response) => response.data);
};

export const fetchAsyncCurrentSolde = createAsyncThunk('metrics/currentSolde', async (_, thunkApi) => {
  try {
    const data = await currentSolde();

    return data;
  } catch (error) {
    console.error('Erreur lors de la récupération du solde:', error);

    const message = 'Impossible de récupérer le solde';
    thunkApi.dispatch({type: 'alerts/addAlert', payload: {type: 'error', message}});

    throw error;
  }
});

export const fetchAsyncBeginYearSolde = createAsyncThunk('metrics/beginYearSolde', async (year, thunkApi) => {
  try {
    const data = await beginYearSolde(year);

    return data;
  } catch (error) {
    console.error(`Erreur lors de la récupération du solde pour l\'année ${year}:`, error);

    const message = `Impossible de récupérer le solde pour l\'année ${year}`;
    thunkApi.dispatch({type: 'alerts/addAlert', payload: {type: 'error', message}});

    throw error;
  }
});

export const fetchAsyncTreasureSituation = createAsyncThunk('metrics/listTreasureSituationForYear', async (year, thunkApi) => {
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

const metricsSlice = createSlice({
  name: 'metrics',
  initialState: {
    loading: false,
    constants: {
      operationTypes: {
        'Recettes': 'C',
        'Dépenses': 'D'
      }
    },
    data: {
      currentSolde: {},
      beginYearSolde: {},
      treasureSituation: [],
    },
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAsyncCurrentSolde.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAsyncCurrentSolde.fulfilled, (state, action) => {
        state.loading = false;
        state.data.currentSolde = action.payload;
      })
      .addCase(fetchAsyncCurrentSolde.rejected, (state) => {
        state.loading = false;
      })
      .addCase(fetchAsyncBeginYearSolde.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAsyncBeginYearSolde.fulfilled, (state, action) => {
        state.loading = false;
        state.data.beginYearSolde = action.payload;
      })
      .addCase(fetchAsyncBeginYearSolde.rejected, (state) => {
        state.loading = false;
      })
      .addCase(fetchAsyncTreasureSituation.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAsyncTreasureSituation.fulfilled, (state, action) => {
        state.loading = false;
        state.data.treasureSituation = action.payload;
      })
      .addCase(fetchAsyncTreasureSituation.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default metricsSlice.reducer;
