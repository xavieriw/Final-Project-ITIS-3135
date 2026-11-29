import { useContext, useState } from 'react'
import { Navigate, useLocation } from 'react-router'
import { AuthContext } from '../AuthContext.jsx'

function LoginPage() {
  const { user, login } = useContext(AuthContext)
  const location = useLocation()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})

  if (user) {
    return <Navigate to={location.state?.from || '/posts'} replace />
  }

  function validate() {
    const found = {}
    if (username.trim() === '') {
      found.username = 'Please enter your username.'
    }
    if (password === '') {
      found.password = 'Please enter your password.'
    } else if (password.length < 6) {
      found.password = 'Password must be at least 6 characters.'
    }
    return found
  }

  function handleSubmit(e) {
    e.preventDefault()
    const found = validate()
    if (Object.keys(found).length > 0) {
      setErrors(found)
      return
    }
    if (!login(username.trim(), password)) {
      setErrors({ form: 'Incorrect username or password.' })
    }
  }

  return (
    <div className="login">
      <h1>Log In</h1>
      <form onSubmit={handleSubmit} noValidate>
        {errors.form && <p className="error" role="alert">{errors.form}</p>}

        <label htmlFor="username">Username</label>
        <input
          id="username"
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          aria-invalid={Boolean(errors.username)}
        />
        {errors.username && <p className="error" role="alert">{errors.username}</p>}

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          aria-invalid={Boolean(errors.password)}
        />
        {errors.password && <p className="error" role="alert">{errors.password}</p>}

        <button type="submit" className="button">Log In</button>
      </form>
      <p className="hint">
        Demo account: <strong>xavier</strong> / <strong>goniners</strong>
      </p>
    </div>
  )
}

export default LoginPage
