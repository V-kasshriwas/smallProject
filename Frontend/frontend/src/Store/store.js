import { configureStore } from "@reduxjs/toolkit";
import employeeReducer from "./Slice/UserSlice.js";
import authReducer from "./Slice/authSlice.js";

export const store = configureStore({
  reducer: {
    employee: employeeReducer,
    auth: authReducer,
  },
});
