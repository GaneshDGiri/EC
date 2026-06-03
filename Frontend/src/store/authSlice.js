import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isAdminLoggedIn: localStorage.getItem('adminAuth') === 'true',
    isUserLoggedIn: localStorage.getItem('userAuth') === 'true',
    // Load saved user info or default to null
    userData: JSON.parse(localStorage.getItem('userData')) || null, 
  },
  reducers: {
    // Admin Actions
    loginAdmin: (state) => {
      state.isAdminLoggedIn = true;
      localStorage.setItem('adminAuth', 'true');
    },
    logoutAdmin: (state) => {
      state.isAdminLoggedIn = false;
      localStorage.removeItem('adminAuth');
    },
    // Customer Actions
    loginUser: (state, action) => {
      state.isUserLoggedIn = true;
      state.userData = action.payload;
      localStorage.setItem('userAuth', 'true');
      localStorage.setItem('userData', JSON.stringify(action.payload));
    },
    logoutUser: (state) => {
      state.isUserLoggedIn = false;
      state.userData = null;
      localStorage.removeItem('userAuth');
      localStorage.removeItem('userData');
    },
    updateUser: (state, action) => {
      state.userData = { ...state.userData, ...action.payload };
      localStorage.setItem('userData', JSON.stringify(state.userData));
    }
  }
});

export const { loginAdmin, logoutAdmin, loginUser, logoutUser, updateUser } = authSlice.actions;
export default authSlice.reducer;