import { configureStore } from '@reduxjs/toolkit'
import pastesReducer from './redux/pasteSlice'
export default configureStore({
  reducer: {
    paste:pastesReducer
  },
})