import { configureStore } from "@reduxjs/toolkit";
import bgColorReducer from "./features/bgColorSlice";

export const store = configureStore({
  reducer: {
    bgColor: bgColorReducer,
  },
});