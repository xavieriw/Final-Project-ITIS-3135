import { createContext, useState } from 'react'

export const AuthContext = createContext()

const demoAccount = {
  username: 'xavier',
  password: 'goniners',
  name: 'Xavier',
}

const demoUser = { username: demoAccount.username, name: demoAccount.name }

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() =>
    localStorage.getItem('username') === demoAccount.username ? demoUser : null
  )

  function login(username, password) {
    if (username !== demoAccount.username || password !== demoAccount.password) {
      return false
    }
    localStorage.setItem('username', username)
    setUser(demoUser)
    return true
  }

  function logout() {
    localStorage.removeItem('username')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
