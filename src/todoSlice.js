import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
    name: "todo",
    initialState : [],
    reducers:{
        addTodo : (state,action)=>{
            state.push({id : Date.now(),text:action.payload})
        },
        dltTodo : (state,action)=>{
            return state.filter((todos)=> todos.id !== action.payload)
        }
    }
})

export const {addTodo,dltTodo} = todoSlice.actions
export default todoSlice.reducer