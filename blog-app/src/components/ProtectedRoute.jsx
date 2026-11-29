import { useContext } from 'react'
import { Navigate, useLocation } from 'react-router'
import { AuthContext } from '../AuthContext.jsx'

function ProtectedRoute({ children }) {
  const { user } = useContext(AuthContext)
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return children
}

export default ProtectedRoute
