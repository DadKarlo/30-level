import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const initialState = []

const booksSlice = createSlice({
	name: 'books',
	initialState,
	reducers: {},
})

export const {} = booksSlice.actions

export const selectBooksMsg = (state) => state.books //name: 'books'

export default booksSlice.reducer
