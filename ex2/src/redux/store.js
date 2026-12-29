import { configureStore } from '@reduxjs/toolkit'
import formationReducer from './formationSlice'

const store = configureStore({
  reducer: {
    formation: formationReducer,
  },
})

export default store
