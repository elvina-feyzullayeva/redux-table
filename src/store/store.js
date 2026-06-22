import { configureStore } from "@reduxjs/toolkit";
import {dataReducer} from "../features/productSlice";

export default configureStore({
  reducer: {
    data: dataReducer,
  }
})