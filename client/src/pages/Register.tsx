import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { reset } from '../features/auth/authSlice'
import { registerUser } from '../features/auth/authThunks'

const Register = () => {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
  })

  const [error, setError] = useState('')

  const { isSuccess, isError, message, isLoading } =
    useAppSelector((s) => s.auth)

  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    if (isSuccess) navigate('/posts')
    return () => {
      dispatch(reset())
    }
  }, [isSuccess])

  // ✅ ADD THIS FUNCTION
  const validate = () => {
    if (!form.username || !form.email || !form.password) {
      return 'All fields are required'
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      return 'Invalid email format'
    }

    if (form.password.length < 6) {
      return 'Password must be at least 6 characters'
    }

    return ''
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()

        const validationError = validate()
        if (validationError) {
          setError(validationError)
          return
        }

        setError('')
        dispatch(registerUser(form))
      }}
    >
      <h2>Register</h2>

      {error && <p className="error">{error}</p>}

      {isError && <p className="error">{message}</p>}

      <input
        placeholder="Username"
        onChange={(e) =>
          setForm({ ...form, username: e.target.value })
        }
      />

      <input
        placeholder="Email"
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />

      <button disabled={isLoading}>
        {isLoading ? 'Registering...' : 'Register'}
      </button>
    </form>
  )
}

export default Register
