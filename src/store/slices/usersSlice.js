import { createSlice } from '@reduxjs/toolkit';
import { apiClient } from '../../services/api';

const PAGE_SIZE = 10;

const initialState = {
  list: [],
  page: 1,
  totalPages: 1,
  loading: false,
  error: null,
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    fetchUsersStart(state) {
      state.loading = true;
      state.error = null;
    },

    fetchUsersSuccess(state, action) {
      const { data, page, totalPages } = action.payload;

      state.loading = false;
      state.page = page;
      state.totalPages = totalPages;

      if (page === 1) {
        state.list = data;
      } else {
        const existingIds = new Set(state.list.map(u => u.id));
        const merged = [...state.list];

        data.forEach(u => {
          if (!existingIds.has(u.id)) {
            merged.push(u);
          }
        });

        state.list = merged;
      }
    },

    fetchUsersFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    //update OR insert
    upsertUser(state, action) {
      const idx = state.list.findIndex(u => u.id === action.payload.id);

      if (idx >= 0) {
        state.list[idx] = action.payload;
      } else {
        state.list.unshift(action.payload);
      }
    },
  },
});

export const {
  fetchUsersStart,
  fetchUsersSuccess,
  fetchUsersFailure,
  upsertUser,
} = usersSlice.actions;

// async action
export const fetchUsers =
  (page = 1) =>
  async dispatch => {
    try {
      dispatch(fetchUsersStart());

      const skip = (page - 1) * PAGE_SIZE;

      const { data } = await apiClient.get(
        `/users?limit=${PAGE_SIZE}&skip=${skip}`,
      );

      const users = data.users.map(u => ({
        id: u.id,
        first_name: u.firstName,
        last_name: u.lastName,
        email: u.email,
        avatar: u.image || null,
      }));

      const totalPages = Math.max(1, Math.ceil(data.total / data.limit));

      dispatch(
        fetchUsersSuccess({
          data: users,
          page,
          totalPages,
        }),
      );
    } catch (error) {
      dispatch(fetchUsersFailure(error.message || 'Failed to fetch users'));
    }
  };

export default usersSlice.reducer;
