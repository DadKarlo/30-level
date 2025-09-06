import { createSlice } from '@reduxjs/toolkit'

const initialState = ''

const erroeSlice = createSlice({
	name: 'error',
	initialState,
	reducers: {
		setError: (state, action) => {
			return action.payload
		},
		clearError: () => {
			return initialState
		},
	},
})

export const { setError, clearError } = erroeSlice.actions

export const selectErrorMsg = (state) => state.error //name: 'error'

export default erroeSlice.reducer
