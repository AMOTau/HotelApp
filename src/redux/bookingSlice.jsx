import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  checkInDate: localStorage.getItem('checkInDate') || '',
  checkOutDate: localStorage.getItem('checkOutDate') || '',
  visitors: parseInt(localStorage.getItem('visitors')) || 1, // Ensure it's a number
  suite: localStorage.getItem('suite') || '',
  nights: parseInt(localStorage.getItem('nights')) || 1, // Ensure it's a number
  totalPrice: parseFloat(localStorage.getItem('totalPrice')) || 0, // Ensure it's a number
  pricePerNight: parseFloat(localStorage.getItem('pricePerNight')) || 0, // Ensure it's a number
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setCheckInDate: (state, action) => {
      state.checkInDate = action.payload;
      localStorage.setItem('checkInDate', action.payload);
    },
    setCheckOutDate: (state, action) => {
      state.checkOutDate = action.payload;
      localStorage.setItem('checkOutDate', action.payload);
    },
    setVisitors: (state, action) => {
      state.visitors = action.payload;
      localStorage.setItem('visitors', action.payload);
    },
    setSuite: (state, action) => {
      state.suite = action.payload;
      localStorage.setItem('suite', action.payload);
    },
    setNights: (state, action) => {
      state.nights = action.payload;
      localStorage.setItem('nights', action.payload);
    },
    setTotalPrice: (state, action) => {
      state.totalPrice = action.payload;
      localStorage.setItem('totalPrice', action.payload);
    },
    setPricePerNight: (state, action) => {
      state.pricePerNight = action.payload;
      localStorage.setItem('pricePerNight', action.payload);
    },
    setBookingDetails: (state, action) => {
      const { checkInDate, checkOutDate, visitors, suite, nights, totalPrice, pricePerNight } = action.payload;
      state.checkInDate = checkInDate;
      state.checkOutDate = checkOutDate;
      state.visitors = visitors;
      state.suite = suite;
      state.nights = nights;
      state.totalPrice = totalPrice;
      state.pricePerNight = pricePerNight;

      // Save to local storage
      localStorage.setItem('checkInDate', checkInDate);
      localStorage.setItem('checkOutDate', checkOutDate);
      localStorage.setItem('visitors', visitors);
      localStorage.setItem('suite', suite);
      localStorage.setItem('nights', nights);
      localStorage.setItem('totalPrice', totalPrice);
      localStorage.setItem('pricePerNight', pricePerNight);
    },
  },
});

export const { setCheckInDate, setCheckOutDate, setVisitors, setSuite, setNights, setTotalPrice, setPricePerNight, setBookingDetails } = bookingSlice.actions;
export default bookingSlice.reducer;
