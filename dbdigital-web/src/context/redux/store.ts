import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "@/context/redux/counterSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});
