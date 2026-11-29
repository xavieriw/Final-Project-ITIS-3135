import { useContext } from 'react'
import { Link } from 'react-router'
import { AuthContext } from '../AuthContext.jsx'

function HomePage() {
  const { user } = useContext(AuthContext)

  return (
    <div>
      <section className="hero">
        <h1>Welcome to Blog App</h1>
        {user && <p>Good to see you again, {user.name}.</p>}
        <p>A simple place to read blog posts and join the conversation.</p>
        <div className="actions">
          <Link to="/posts" className="button">Explore Blog</Link>
          {!user && <Link to="/login" className="button secondary">Login</Link>}
        </div>
      </section>

      <section className="features">
        <div className="card">
          <h2>Read</h2>
          <p>Log in to browse the full list of blog posts and open any story.</p>
        </div>
        <div className="card">
          <h2>Comment</h2>
          <p>Share your thoughts on a post once you have signed in.</p>
        </div>
        <div className="card">
          <h2>Connect</h2>
          <p>Have a question? Send a message from the <Link to="/contact">contact page</Link>.</p>
        </div>
      </section>
    </div>
  )
}

export default HomePage
