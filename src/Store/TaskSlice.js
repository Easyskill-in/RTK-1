import { createSlice } from "@reduxjs/toolkit";

const TaskSlice = createSlice({
    name: "Task",
    initialState: [],
    reducers: {
        add: (state, action) => {
            console.log(state)
            state.push(action.payload)
        },
        remove: (state, action) => {
            console.log("State", state)
            console.log("Action", action)
            const newState = state.filter((value, index) => {
                return value.id !== action.payload
            })
            // newState.forEach((value) => {
            //     console.log(value)
            // })
            return newState

        }
    }

})

console.log("TaskSlice : ", TaskSlice)

export const { add, remove } = TaskSlice.actions;

export default TaskSlice.reducer;