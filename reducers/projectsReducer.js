import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

import config from '../config';

const fetchProjects = (currentMonth) => {
  return axios.get(`${config.projectListUrl}/${currentMonth}`)
    .then((response) => [{
        value: 0,
        label: '--',
      }].concat(response.data.map(
        ({ id, label }) => ({ value: id, label }),
      ))
    );
}

const createProject = (project) => {
  return axios({
    method: 'POST',
    url: `${config.projectListUrl}`,
    data: project
  })
  .then((response) => ({ value: response.data.id, label: response.data.label }));
}

export const fetchAsyncProjects = createAsyncThunk('projects/fetchProjects', async (currentMonth, thunkApi) => {
  try {
    const data = await fetchProjects(currentMonth);

    return data;
  } catch (error) {
    console.error('Erreur lors de la récupération des projets:', error);

    const message = 'Impossible de récupérer les projets';
    thunkApi.dispatch({type: 'alerts/addAlert', payload: {type: 'error', message}});

    throw error;
  }
});

export const createAsyncProject = createAsyncThunk('projects/createProject', async (project, thunkApi) => {
  try {
    const data = await createProject(project);

    const message = `Projet créé avec succès`;
    thunkApi.dispatch({type: 'alerts/addAlert', payload: {message}});

    return data;
  } catch (error) {
    console.error('Erreur lors de la création du projet:', error);

    const message = 'Impossible de créer le projet';
    thunkApi.dispatch({type: 'alerts/addAlert', payload: {type: 'error', message}});

    throw error;
  }
});

const projectsSlice = createSlice({
  name: 'projects',
  initialState: {
    loading: false,
    data: [],
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAsyncProjects.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAsyncProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchAsyncProjects.rejected, (state) => {
        state.loading = false;
      })
      .addCase(createAsyncProject.pending, (state) => {
        state.processing = true;
      })
      .addCase(createAsyncProject.fulfilled, (state, action) => {
        state.processing = false;
        const newData = state.data;
        newData.push(action.payload);
        newData.sort((a, b) => a.label.localeCompare(b.label));
        state.data = newData;
      })
      .addCase(createAsyncProject.rejected, (state) => {
        state.processing = false;
      });
  },
});

export default projectsSlice.reducer;
