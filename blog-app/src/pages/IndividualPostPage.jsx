import { useState, useEffect, useContext } from 'react'
import { useParams, Link } from 'react-router'
import CommentForm from '../components/CommentForm.jsx'
import { AuthContext } from '../AuthContext.jsx'

function IndividualPostPage() {
  const { postId } = useParams()
  const { user: currentUser } = useContext(AuthContext)
  const [post, setPost] = useState(null)
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')
  const [comments, setComments] = useState([])
  const [commentsLoading, setCommentsLoading] = useState(true)
  const [commentsError, setCommentsError] = useState('')

  useEffect(() => {
    setPost(null)
    setUser(null)
    setError('')
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
      .then((response) => {
        if (!response.ok) throw new Error('Failed to load post')
        return response.json()
      })
      .then((data) => {
        setPost(data)
        return fetch(`https://jsonplaceholder.typicode.com/users/${data.userId}`)
      })
      .then((response) => {
        if (!response.ok) throw new Error('Failed to load user')
        return response.json()
      })
      .then((data) => setUser(data))
      .catch(() => setError('Could not load this post. Please try again later.'))
  }, [postId])

  useEffect(() => {
    setComments([])
    setCommentsLoading(true)
    setCommentsError('')
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
      .then((response) => {
        if (!response.ok) throw new Error('Failed to load comments')
        return response.json()
      })
      .then((data) => {
        setComments(data)
        setCommentsLoading(false)
      })
      .catch(() => {
        setCommentsError('Could not load the comments. Please try again later.')
        setCommentsLoading(false)
      })
  }, [postId])

  function addComment(comment) {
    setComments([...comments, comment])
  }

  if (error) {
    return <p className="error">{error}</p>
  }

  if (!post) {
    return <p>Loading post...</p>
  }

  return (
    <div>
      <h1>{post.title}</h1>
      {user && <p>By {user.name} ({user.email})</p>}
      <p>{post.body}</p>

      <h2>Comments</h2>
      {commentsLoading && <p>Loading comments...</p>}
      {commentsError && <p className="error">{commentsError}</p>}
      {!commentsLoading && !commentsError && comments.length === 0 && (
        <p>No comments yet. Be the first to comment!</p>
      )}
      {comments.map((c, index) => (
        <div className="card" key={index}>
          <strong>{c.name}</strong>
          <p>{c.body}</p>
        </div>
      ))}

      {currentUser ? (
        <CommentForm postId={postId} addComment={addComment} />
      ) : (
        <p className="notice">
          You must be logged in to leave a comment.{' '}
          <Link to="/login" state={{ from: `/posts/${postId}` }}>Log in</Link>
        </p>
      )}
    </div>
  )
}

export default IndividualPostPage
