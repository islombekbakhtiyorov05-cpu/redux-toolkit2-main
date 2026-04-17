import { configureStore } from "@reduxjs/toolkit";
import TodoSlice from "../Slice/TodoSlice"


const store = configureStore({
    reducer:{TodoSlice},
})
export default store