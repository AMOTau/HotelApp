import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  checkInDate: '',
  checkOutDate: '',
  visitors: 1,
  suite: '',
  nights: 1,
  totalPrice: 0,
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
    },
    setNights: (state, action) => {
      state.nights = action.payload;
    },
    setTotalPrice: (state, action) => {
      state.totalPrice = action.payload;
    },
    setBookingDetails: (state, action) => {
      return { ...state, ...action.payload };
    },
  },
});

export const { setCheckInDate, setCheckOutDate, setVisitors, setSuite, setNights, setTotalPrice, setBookingDetails } = bookingSlice.actions;
export default bookingSlice.reducer;
