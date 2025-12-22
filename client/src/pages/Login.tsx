import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { reset } from '../features/auth/authSlice'
import { loginUser } from '../features/auth/authThunks'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const { isSuccess, isLoading, isError, message } =
    useAppSelector((s) => s.auth)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    if (isSuccess) navigate('/posts')
    return () => { dispatch(reset()) }
  }, [isSuccess])

  const submitHandler = (e: React.FormEvent) => {
    e.preventDefault()

    if (!email || !password) {
      setError('Email and password are required')
      return
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Invalid email format')
      return
    }

    setError('')
    dispatch(loginUser({ email, password }))
  }
  return (
    <form className="auth-form" onSubmit={submitHandler}>
      <h2>Login</h2>

      {error && <p className="error">{error}</p>}
      {isError && <p className="error">{message}</p>}

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button disabled={isLoading}>
        {isLoading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  )
}

export default Login
