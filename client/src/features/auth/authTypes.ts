export interface User {
  _id: string
  username: string
  email: string
}

export interface AuthResponse {
  user: User
  token: string
}

export interface AuthState {
  user: User | null
  token: string | null
  isLoading: boolean
  isError: boolean
  isSuccess: boolean
  message: string
  isAuthenticated: boolean
}
