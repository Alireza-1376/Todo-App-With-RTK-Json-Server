import { createAsyncThunk, createSlice } from "@reduxjs/toolkit" ;
import axios from "axios";

const initialState = {
    todos : [] ,
    loading : false , 
    error : "" ,
}

export const getTodos =createAsyncThunk("get/todos" ,async ( payload,{rejectWithValue})=>{
    try {
        const response =await axios.get("http://localhost:3000/todos")
        return response.data ;
    } catch (error) {
        return rejectWithValue(error)
    }
})

export const postTodo = createAsyncThunk("post/todos" ,async ( payload,{rejectWithValue})=>{
    try {
        const response =await axios.post("http://localhost:3000/todos" , payload)
        return response.data ;
    } catch (error) {
        return rejectWithValue(error)
    }
})

export const deleteTodo = createAsyncThunk("delete/todos" ,async ( payload,{rejectWithValue})=>{
    try {
        const response =await axios.delete(`http://localhost:3000/todos/${payload.id}`)
        return response.data ;
    } catch (error) {
        return rejectWithValue(error)
    }
})

export const updateTodo = createAsyncThunk("update/todos" ,async ( payload,{rejectWithValue})=>{
    try {
        const response =await axios.put(`http://localhost:3000/todos/${payload.id}` , payload)
        return response.data ;
    } catch (error) {
        return rejectWithValue(error)
    }
})



const todoSlice =createSlice({
    name : "todos" ,
    initialState ,
    extraReducers :(builder)=>{
        builder.addCase(getTodos.pending ,(state,action)=>{
            state.loading =true;
            state.todos =[] ;
            state.error ="" ;
        })
        .addCase(getTodos.fulfilled , (state , action)=>{
            state.loading =false ;
            state.todos =action.payload ;
            state.error ="" ;
        })
        .addCase(getTodos.rejected , (state , action)=>{
            state.loading =false ;
            state.todos =[] ;
            state.error =action.payload ;
        })
        .addCase(postTodo.fulfilled , (state , action)=>{
            state.todos.push(action.payload)
        })
        .addCase(deleteTodo.fulfilled , (state ,action)=>{
            state.todos =state.todos.filter((f)=>{
                return f.id!=action.payload.id ;
            })
        })
        .addCase(updateTodo.fulfilled , (state , action) =>{
            const todos = state.todos ;
            const findItem =todos.find((f)=>{
                return f.id == action.payload.id ;
            })
            findItem.isCompleted = action.payload.isCompleted ;
            state.todos =todos ;
        })
    }
})

export default todoSlice.reducer ;