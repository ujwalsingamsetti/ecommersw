import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isLoading: false,
  isMobileMenuOpen: false,
  isSearchOpen: false,
  theme: 'light'
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    toggleMobileMenu: (state) => {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    toggleSearch: (state) => {
      state.isSearchOpen = !state.isSearchOpen;
    },
    setTheme: (state, action) => {
      state.theme = action.payload;
    }
  }
});

export const { setLoading, toggleMobileMenu, toggleSearch, setTheme } = uiSlice.actions;
export default uiSlice.reducer;