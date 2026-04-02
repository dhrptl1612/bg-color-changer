import { createSlice } from "@reduxjs/toolkit";

const getInitialColor = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("bgColor") || "#f87171"; // default NOT white
  }
  return "#f87171";
};

const initialState = {
  color: getInitialColor(),
};

const bgColorSlice = createSlice({
  name: "bgColor",
  initialState,
  reducers: {
    setColor: (state, action) => {
      state.color = action.payload;
      if (typeof window !== "undefined") {
        localStorage.setItem("bgColor", action.payload);
      }
    },
  },
});

export const { setColor } = bgColorSlice.actions;
export default bgColorSlice.reducer;