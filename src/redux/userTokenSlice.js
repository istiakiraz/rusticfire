import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

const initialState = {
  value: Cookies.get("accessToken") || null,
};

export const userTokenSlice = createSlice({
  name: "userToken",
  initialState,
  reducers: {
    setUserToken: (state, action) => {
      state.value = action.payload;

      if (action.payload) {
        Cookies.set("accessToken", action.payload, {
          expires: 7,
          secure: true,
          sameSite: "strict",
        });
      } else {
        Cookies.remove("accessToken");
      }
    },
  },
});

export const { setUserToken } = userTokenSlice.actions;

export default userTokenSlice.reducer;