import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchItems = createAsyncThunk('items/fetchItems', async () => {
  const response = await fetch('http://localhost:3001/items');
  return response.json();
});

export const addItem = createAsyncThunk('items/addItem', async (item) => {
  const response = await fetch('http://localhost:3001/items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  });
  return response.json();
});

export const updateItem = createAsyncThunk('items/updateItem', async (item) => {
  const response = await fetch(`http://localhost:3001/items/${item.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  });

  if (!response.ok) {
    throw new Error('Failed to update item');
  }

  return response.json();
});

export const removeItem = createAsyncThunk('items/removeItem', async (id) => {
  await fetch(`http://localhost:3001/items/${id}`, { method: 'DELETE' });
  return id;
});

const itemsSlice = createSlice({
  name: 'items',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchItems.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(addItem.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(removeItem.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      })
      .addCase(updateItem.fulfilled, (state, action) => {
        const { id, name, quantity, notes, brand, category } = action.payload;
        const existingItem = state.items.find(item => item.id === id);
        if (existingItem) {
          existingItem.name = name;
          existingItem.quantity = quantity;
          existingItem.notes = notes;
          existingItem.brand = brand;
          existingItem.category = category;
        }
      });      
  },
});

export default itemsSlice.reducer;
