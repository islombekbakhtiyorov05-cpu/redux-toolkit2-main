import { createSlice } from "@reduxjs/toolkit";

const TodoSlice = createSlice({
    name:"Todo",
    initialState:{
List:[],
},
    reducers:{
addTodo:(state, action) =>{
    state.List = [ action.payload, ...state.List ]
    

},
deleteTodo:(state, action) =>{
    state.List = state.List.filter(item => item.id !== action.payload)

},
updateTodo:(state, action) => {
    state.List = state.List.map(item => item.id === action.payload.id ? {...action.payload} : item )
    
}
    }
})

export const {addTodo, deleteTodo, updateTodo} = TodoSlice.actions
export default TodoSlice.reducer