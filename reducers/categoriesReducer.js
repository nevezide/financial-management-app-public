import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

import config from '../config';

const formatCategoriesRecursively = (categoryList, level = 0) => {
  let options = [];

  categoryList.forEach((category) => {
    const { id, label, children } = category;
    const option = {
      value: id,
      label,
      level,
    };
    options.push(option);
    if (children.length > 0) {
      options = options.concat(formatCategoriesRecursively(children, level + 1));
    }
  });

  return options;
}

const formatCategoryTypes = (types) => {
  return types.map((type) => {
    return {
      value: type,
      label: type,
    };
  });
}

const fetchCategories = () => {
  return axios.get(`${config.categoryListUrl}`)
    .then((response) => response.data);
}

const fetchCategoryTypes = () => {
  return axios.get(`${config.categoryListUrl}/types`)
    .then((response) => formatCategoryTypes(response.data));
}

const createCategory = (category) => {
  return axios({
    method: 'POST',
    url: `${config.categoryListUrl}`,
    data: category
  })
  .then((response) => response.data);
}

export const fetchAsyncCategories = createAsyncThunk('categories/fetchCategories', async (_, thunkApi) => {
  try {
    const data = await fetchCategories();
    const types = await fetchCategoryTypes();

    return { data, types };
  } catch (error) {
    console.error('Erreur lors de la récupération des catégories:', error);

    const message = 'Impossible de récupérer les catégories';
    thunkApi.dispatch({type: 'alerts/addAlert', payload: {type: 'error', message}});

    throw error;
  }
});

export const createAsyncCategory = createAsyncThunk('categories/createCategory', async (category, thunkApi) => {
  try {
    const data = await createCategory(category);

    const message = `Catégorie créée avec succès`;
    thunkApi.dispatch({type: 'alerts/addAlert', payload: {message}});

    return data;
  } catch (error) {
    console.error('Erreur lors de la création de la catégorie:', error);

    const message = 'Impossible de créer la catégorie';
    thunkApi.dispatch({type: 'alerts/addAlert', payload: {type: 'error', message}});

    throw error;
  }
});

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: {
    loading: false,
    data: [],
    selectOptions: [],
    types: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAsyncCategories.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAsyncCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
        state.selectOptions = formatCategoriesRecursively(state.data);
        state.types = action.payload.types;
      })
      .addCase(fetchAsyncCategories.rejected, (state) => {
        state.loading = false;
      })
      .addCase(createAsyncCategory.pending, (state) => {
        state.processing = true;
      })
      .addCase(createAsyncCategory.fulfilled, (state, action) => {
        state.processing = false;
        const newCategory = action.payload;
        const newData = state.data;

        if (newCategory.idParent) {
          const parentCategory = newData.find((c) => c.id === newCategory.idParent);
          parentCategory.children.push(newCategory);
          parentCategory.children.sort((a, b) => a.label.localeCompare(b.label));
        } else {
          newData.push(newCategory);
          newData.sort((a, b) => a.label.localeCompare(b.label));
        }

        state.data = newData;
        state.selectOptions = formatCategoriesRecursively(newData);
      })
      .addCase(createAsyncCategory.rejected, (state) => {
        state.processing = false;
      });
  },
});

export default categoriesSlice.reducer;
