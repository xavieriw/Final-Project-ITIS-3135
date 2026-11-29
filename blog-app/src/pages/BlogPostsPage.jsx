import { useState, useEffect } from 'react'
import { Link } from 'react-router'

function BlogPostsPage() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        if (!response.ok) throw new Error('Failed to load posts')
        return response.json()
      })
      .then((data) => {
        setPosts(data)
        setLoading(false)
      })
      .catch(() => {
        setError('Could not load the blog posts. Please try again later.')
        setLoading(false)
      })
  }, [])

  return (
    <div>
      <h1>Blog Posts</h1>
      {loading && <p>Loading posts...</p>}
      {error && <p className="error">{error}</p>}
      {posts.map((post) => (
        <div className="card" key={post.id}>
          <h2><Link to={`/posts/${post.id}`}>{post.title}</Link></h2>
          <p>{post.body.slice(0, 100)}...</p>
          <Link to={`/posts/${post.id}`}>Read more</Link>
        </div>
      ))}
    </div>
  )
}

export default BlogPostsPage
