import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { postsAPI, authAPI } from '../services/api'

function PostDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [likeCount, setLikeCount] = useState(0)
  const [isLiked, setIsLiked] = useState(false)
  const [liking, setLiking] = useState(false)
  const [comments, setComments] = useState([])
  const [commentText, setCommentText] = useState('')
  const [submittingComment, setSubmittingComment] = useState(false)

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true)
      try {
        const data = await postsAPI.getBySlug(slug)
        
        if (data) {
          setPost(data)
          setComments(data.comment || [])
          setLikeCount(data.like_count || 0)
          setIsLiked(data.is_like || false)
          setError(null)
        } else {
          setError('Post not found')
        }
      } catch (err) {
        setError('Failed to fetch post')
        console.error('Error fetching post:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchPost()
  }, [slug])

  const handleLike = async () => {
    if (!authAPI.isAuthenticated()) {
      navigate('/login')
      return
    }

    setLiking(true)
    try {
      await postsAPI.like(post.id)
      
      // Toggle like state
      if (isLiked) {
        setLikeCount(prev => prev - 1)
      } else {
        setLikeCount(prev => prev + 1)
      }
      setIsLiked(!isLiked)
    } catch (err) {
      console.error('Error liking post:', err)
      alert('Failed to update like')
    } finally {
      setLiking(false)
    }
  }

  const handleAddComment = async (e) => {
    e.preventDefault()
    
    if (!authAPI.isAuthenticated()) {
      navigate('/login')
      return
    }

    if (!commentText.trim()) {
      alert('Please enter a comment')
      return
    }

    setSubmittingComment(true)
    try {
      const response = await postsAPI.addComment(post.id, commentText)
      
      if (response.success) {
        // Add the new comment to the comments list
        setComments([response.data, ...comments])
        setCommentText('')
        alert('Comment added successfully!')
      } else {
        alert(response.message || 'Failed to add comment')
      }
    } catch (err) {
      console.error('Error adding comment:', err)
      alert('Failed to add comment')
    } finally {
      setSubmittingComment(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-2xl text-gray-600">Loading...</div>
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
          {error || 'Post not found'}
        </div>
        <button
          onClick={() => navigate('/posts')}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
        >
          Back to Posts
        </button>
      </div>
    )
  }

  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      {/* Back Button */}
      <button
        onClick={() => navigate('/posts')}
        className="mb-6 px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 transition-colors"
      >
        ← Back to Posts
      </button>

      {/* Post Image */}
      {post.image && (
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-96 object-cover rounded-lg mb-8"
        />
      )}

      {/* Post Header */}
      <header className="mb-8">
        {/* Category Badge */}
        <div className="mb-4">
          <Link
            to={`/category/${post.category}`}
            className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold px-4 py-2 rounded-full hover:bg-blue-200 transition-colors"
          >
            {post.category}
          </Link>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>

        {/* Meta Information */}
        <div className="flex flex-wrap gap-6 text-gray-600 text-sm border-b-2 border-gray-200 pb-4">
          <span className="flex items-center">
            <span className="font-semibold mr-2">By:</span>
            {post.author}
          </span>
          <span className="flex items-center">
            <span className="font-semibold mr-2">Published:</span>
            {post.created_at}
          </span>
          {post.updated_at && (
            <span className="flex items-center">
              <span className="font-semibold mr-2">Updated:</span>
              {post.updated_at}
            </span>
          )}
        </div>
      </header>

      {/* Post Content */}
      <div className="prose prose-lg max-w-none mb-8 text-gray-800 leading-relaxed whitespace-pre-wrap">
        {post.content}
      </div>

      {/* Like Button */}
      <div className="flex items-center gap-4 mb-8 pb-6 border-b-2 border-gray-200">
        <button
          onClick={handleLike}
          disabled={liking}
          className={`flex items-center gap-2 px-6 py-3 rounded font-medium transition-all ${
            isLiked
              ? 'bg-red-500 text-white hover:bg-red-600'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          } ${liking ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <span className="text-xl">{isLiked ? '❤️' : '🤍'}</span>
          <span>{isLiked ? 'Unlike' : 'Like'}</span>
        </button>
        <span className="text-gray-600 text-sm">
          {likeCount} {likeCount === 1 ? 'like' : 'likes'}
        </span>
      </div>

      {/* Comments Section */}
      <section className="mb-12 pt-6 border-t-2 border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Comments ({comments.length})
        </h2>

        {/* Add Comment Form */}
        {authAPI.isAuthenticated() ? (
          <form onSubmit={handleAddComment} className="mb-8 p-6 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Add a Comment</h3>
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Share your thoughts..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows="4"
              disabled={submittingComment}
            />
            <button
              type="submit"
              disabled={submittingComment}
              className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            >
              {submittingComment ? 'Posting...' : 'Post Comment'}
            </button>
          </form>
        ) : (
          <div className="mb-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-blue-800">
              <button
                onClick={() => navigate('/login')}
                className="font-semibold underline hover:text-blue-900"
              >
                Log in
              </button>
              {' '}to add a comment
            </p>
          </div>
        )}

        {/* Comments List */}
        <div className="space-y-4">
          {comments && comments.length > 0 ? (
            comments.map((comment) => (
              <div
                key={comment.id}
                className="p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-gray-900">{comment.user}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(comment.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 whitespace-pre-wrap">{comment.text}</p>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 py-8">
              No comments yet. Be the first to comment!
            </p>
          )}
        </div>
      </section>

      {/* Back to Posts Button */}
      <div className="mt-12 pt-6 border-t-2 border-gray-200">
        <Link
          to="/posts"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors font-medium"
        >
          Back to All Posts
        </Link>
      </div>
    </article>
  )
}

export default PostDetail
