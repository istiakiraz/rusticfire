
import { configureStore } from "@reduxjs/toolkit";
import userTokenReducer from "./redux/userTokenSlice";
import userReducer from "./redux/userSlice";
import siteReducer from './redux/siteSlice'

export const store = configureStore({
  reducer: {
    user: userReducer,
    userToken: userTokenReducer,
    site: siteReducer,

  },
});

export default store;