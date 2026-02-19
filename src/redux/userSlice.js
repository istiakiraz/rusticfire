import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

const savedUser = Cookies.get("user");
const initialState = {
  user: savedUser ? JSON.parse(savedUser) : null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;

      Cookies.set("user", JSON.stringify(action.payload), {
        expires: 7,
        secure: true,
        sameSite: "strict",
      });
    },

    clearUser: (state) => {
      state.user = null;
      Cookies.remove("user");
    },
  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
