import { createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'
import api from '../../services/api'
import { AuthResponse } from './authTypes'
import { User } from './authTypes'

export const fetchMe = createAsyncThunk<
  User,
  void,
  { rejectValue: string }
>("auth/fetchMe", async (_, { rejectWithValue }) => {
  try {
    const res = await axios.get("/api/auth/me", {
      withCredentials: true
    })
    return res.data
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Failed")
  }
})

export const registerUser = createAsyncThunk<
  AuthResponse,
  { username: string; email: string; password: string },
  { rejectValue: string }
>('auth/register', async (data, thunkAPI) => {
  try {
    
    const res = await api.post<AuthResponse>('/auth/register', data)
    return res.data
  } catch (err: any) {
    return thunkAPI.rejectWithValue(err.response?.data?.message)
  }
})

export const loginUser = createAsyncThunk<
AuthResponse,
{ email: string; password: string },
{ rejectValue: string }
>('auth/login', async (data, thunkAPI) => {
  console.log(data,"dada");
  try {
    const res = await api.post<AuthResponse>('/auth/login', data)
    return res.data
  } catch (err: any) {
    return thunkAPI.rejectWithValue(err.response?.data?.message)
  }
})
