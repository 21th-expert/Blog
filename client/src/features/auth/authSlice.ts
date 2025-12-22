import { createSlice } from '@reduxjs/toolkit'
import { AuthState } from './authTypes'
import { loginUser, registerUser } from './authThunks'

const initialState: AuthState = {
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  token: localStorage.getItem('token'),
  isLoading: false,
  isError: false,
  isSuccess: false,
  message: '',
  isAuthenticated: false
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user = null
      state.token = null
      localStorage.clear()
    },
    reset(state) {
      state.isLoading = false
      state.isError = false
      state.isSuccess = false
      state.message = ''
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (s) => { s.isLoading = true })
      .addCase(registerUser.fulfilled, (s, a) => {
        s.isLoading = false
        s.isSuccess = true
        s.user = a.payload.user
        s.token = a.payload.token
        localStorage.setItem('user', JSON.stringify(a.payload.user))
        localStorage.setItem('token', a.payload.token)
      })
      .addCase(registerUser.rejected, (s, a) => {
        s.isLoading = false
        s.isError = true
        s.message = a.payload || ''
      })

      .addCase(loginUser.pending, (s) => { s.isLoading = true })
      .addCase(loginUser.fulfilled, (s, a) => {
        s.isLoading = false
        s.isSuccess = true
        s.user = a.payload.user
        s.token = a.payload.token
        localStorage.setItem('user', JSON.stringify(a.payload.user))
        localStorage.setItem('token', a.payload.token)
      })
      .addCase(loginUser.rejected, (s, a) => {
        s.isLoading = false
        s.isError = true
        s.message = a.payload || ''
      })
  },
})

export const { logout, reset } = authSlice.actions
export default authSlice.reducer
