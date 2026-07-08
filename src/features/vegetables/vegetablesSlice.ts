import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { Product } from '../../types';

const PRODUCTS_URL =
  'https://res.cloudinary.com/sivadass/raw/upload/v1535817394/json/products.json';

export const fetchVegetables = createAsyncThunk(
  'vegetables/fetchVegetables',
  async () => {
    const res = await fetch(PRODUCTS_URL);
    if (!res.ok) throw new Error('Failed to load products');
    return (await res.json()) as Product[];
  }
);

interface VegetablesState {
  items: Product[];
  loading: boolean;
  error: string | null;
}

const initialState: VegetablesState = {
  items: [],
  loading: false,
  error: null,
};

const vegetablesSlice = createSlice({
  name: 'vegetables',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchVegetables.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchVegetables.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchVegetables.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Ошибка загрузки';
      });
  },
});

export default vegetablesSlice.reducer;
