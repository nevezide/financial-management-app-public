import { createSlice } from '@reduxjs/toolkit';

const addAlert = (state, action) => {
  state.data.push({
    id: Date.now().toString(),
    message: action.payload.message,
    type: action.payload.type || 'info'
  });
};

const removeAlert = (state, action) => {
  const data = state.data.filter((alert) => alert.id !== action.payload.id);

  return {
    ...state,
    data
  };
};

const alertsSlice = createSlice({
  name: 'alerts',
  initialState: {
    data: []
  },
  reducers: {
    addAlert,
    removeAlert
  },
});

export default alertsSlice.reducer;
