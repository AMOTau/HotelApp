import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  checkInDate: '',
  checkOutDate: '',
  visitors: 1,
  suite: ''
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setCheckInDate: (state, action) => {
      state.checkInDate = action.payload;
    },
    setCheckOutDate: (state, action) => {
      state.checkOutDate = action.payload;
    },
    setVisitors: (state, action) => {
      state.visitors = action.payload;
    },
    setSuite: (state, action) => {
      state.suite = action.payload;
    }
  }
});

export const { setCheckInDate, setCheckOutDate, setVisitors, setSuite } = bookingSlice.actions;
export default bookingSlice.reducer;
