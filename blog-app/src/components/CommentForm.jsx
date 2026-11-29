import { useState, useContext } from 'react'
import { AuthContext } from '../AuthContext.jsx'

function CommentForm({ postId, addComment }) {
  const { user } = useContext(AuthContext)
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (text.trim() === '') {
      setError('Please write a comment.')
      return
    }
    setError('')
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: user.username, body: text, postId: Number(postId) })
    })
      .then((response) => {
        if (!response.ok) throw new Error('Failed to post comment')
        return response.json()
      })
      .then((data) => {
        addComment(data)
        setText('')
      })
      .catch(() => setError('Could not post your comment. Please try again.'))
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && <p className="error">{error}</p>}
      <p>Commenting as <strong>{user.username}</strong></p>
      <label htmlFor="comment">Comment</label>
      <textarea id="comment" value={text} onChange={(e) => setText(e.target.value)} />
      <button type="submit">Submit</button>
    </form>
  )
}

export default CommentForm
