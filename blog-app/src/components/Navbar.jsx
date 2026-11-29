import { useContext } from 'react'
import { Link, NavLink } from 'react-router'
import { ThemeContext } from '../ThemeContext.jsx'
import { AuthContext } from '../AuthContext.jsx'

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext)
  const { user, logout } = useContext(AuthContext)

  return (
    <nav>
      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/posts" end>Blog Posts</NavLink>
        {[1, 2, 3].map((id) => (
          <NavLink key={id} to={`/posts/${id}`}>Post {id}</NavLink>
        ))}
        <NavLink to="/contact">Contact</NavLink>
      </div>
      <div className="nav-account">
        <button onClick={toggleTheme}>
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </button>
        {user ? (
          <>
            <span>Signed in as <strong>{user.username}</strong></span>
            <button onClick={logout}>Log Out</button>
          </>
        ) : (
          <Link to="/login" className="button">Login</Link>
        )}
      </div>
    </nav>
  )
}

export default Navbar
