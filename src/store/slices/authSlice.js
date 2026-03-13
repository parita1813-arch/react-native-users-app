import { createSlice } from '@reduxjs/toolkit';
import { apiClient } from '../../services/api';

const initialState = {
  isAuthenticated: false,
  loading: false,
  error: null,
  token: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart(state) {
      state.loading = true;
      state.error = null;
    },
    loginSuccess(state, action) {
      state.loading = false;
      state.isAuthenticated = true;
      state.token = action.payload;
    },
    loginFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    logout(state) {
      state.isAuthenticated = false;
      state.token = null;
    },
    clearAuthError(state) {
      state.error = null;
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  clearAuthError,
} = authSlice.actions;

export const loginUser = (username, password) => async dispatch => {
  try {
    dispatch(loginStart());
    const { data } = await apiClient.post('/auth/login', {
      username,
      password,
    });
    dispatch(loginSuccess(data.token));
  } catch (error) {
    const message =
      (error && error.response && error.response.data && error.response.data.message) ||
      error.message ||
      'Login failed';
    dispatch(loginFailure(message));
  }
};

export default authSlice.reducer;


