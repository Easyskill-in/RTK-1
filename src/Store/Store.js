import { configureStore } from "@reduxjs/toolkit";
import TaskSlice from './TaskSlice'


const Store = configureStore({
    reducer: {
        Task: TaskSlice
    }
})


export default Store