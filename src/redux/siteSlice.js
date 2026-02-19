import { createSlice } from "@reduxjs/toolkit";

const siteSlice = createSlice({
  name: "site",
  initialState: {
    homeData: null,
  },
  reducers: {
    setHomeData: (state, action) => {
      state.homeData = action.payload;
    },
  },
});

export const { setHomeData } = siteSlice.actions;
export default siteSlice.reducer;
