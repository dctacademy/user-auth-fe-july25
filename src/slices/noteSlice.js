import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from '../config/axios';

export const fetchNotes = createAsyncThunk('notes/fetchNotes', async () => {
    try  {
        const response = await axios.get('/notes', { headers: { Authorization: localStorage.getItem('token')}}); 
        return response.data; 
    } catch(err) {
        console.log(err); 
    }
}); 

export const addNote = createAsyncThunk('notes/addNote', async ({formData, redirect}, {rejectWithValue}) => {
    try {
        const response = await axios.post('/notes', formData, { headers: { Authorization: localStorage.getItem('token')}}); 
        return response.data; 
    } catch(err){
        console.log(err); 
    }
}); 

export const deleteNote = createAsyncThunk('notes/deleteNote', async (noteId, {rejectWithValue}) => {
    try {
        await axios.delete(`/notes/${noteId}`, { headers: { Authorization: localStorage.getItem('token')}}); 
        return noteId; 
    } catch(err){
        console.log(err); 
        return rejectWithValue(err.response?.data || 'Failed to delete note');
    }
}); 

const noteSlice = createSlice({
    name: 'notes',
    initialState: {
        data: [],
        isLoading: false, 
        serverError: null
    },
    extraReducers : (builder) => {
        builder.addCase(fetchNotes.fulfilled, (state, action) => {
            state.data = action.payload; 
        }); 
        builder.addCase(addNote.fulfilled, (state, action) => {
            state.data.push(action.payload); 
        }); 
        builder.addCase(deleteNote.fulfilled, (state, action) => {
            state.data = state.data.filter(note => note._id !== action.payload); 
        }); 
    }
}); 

export default noteSlice.reducer; 