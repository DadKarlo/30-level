import { configureStore } from '@reduxjs/toolkit'
import bookReduser from './books/reducer'
import filterReducer from './slices/filterSlice' //.js
import errorReduser from './slices/errorSlice' //.js

const store = configureStore({
	reducer: {
		books: bookReduser,
		filter: filterReducer,
		error: errorReduser,
	},
})

export default store
