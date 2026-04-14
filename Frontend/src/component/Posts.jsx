import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { postsAPI } from '../services/api'

function Posts() {
  const [posts, setPosts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { categorySlug } = useParams()

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await postsAPI.getCategories()
        setCategories(data)
      } catch (err) {
        console.error('Error fetching categories:', err)
      }
    }
    fetchCategories()
  }, [])

  // Fetch posts based on category or all posts
  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true)
      try {
        let data
        
        if (categorySlug) {
          data = await postsAPI.getByCategory(categorySlug)
          setSelectedCategory(categorySlug)
        } else if (selectedCategory) {
          data = await postsAPI.getByCategory(selectedCategory)
        } else {
          data = await postsAPI.getAll()
        }

        // Sort posts by created_at in descending order (latest first)
        let sortedPosts = Array.isArray(data) ? data : []
        sortedPosts = sortedPosts.sort((a, b) => {
          const dateA = new Date(a.created_at)
          const dateB = new Date(b.created_at)
          return dateB - dateA // Latest first
        })
        
        setPosts(sortedPosts)
        setError(null)
      } catch (err) {
        setError('Failed to fetch posts')
        console.error('Error fetching posts:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [selectedCategory, categorySlug])

  const handleCategoryClick = (categorSlug) => {
    setSelectedCategory(categorSlug === selectedCategory ? null : categorSlug)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-2xl text-gray-600">Loading...</div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Page Title */}
      <h1 className="text-4xl font-bold mb-8 text-gray-900">All Posts</h1>

      {/* Category Filter */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">Filter by Category</h3>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-full font-medium transition-colors ${
              selectedCategory === null
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
          >
            All Posts
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category.slug)}
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === category.slug
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Error message */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      {/* Posts Grid */}
      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden"
            >
              {/* Post Image */}
              {post.image && (
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
              )}

              {/* Post Content */}
              <div className="p-5">
                {/* Category Badge */}
                <div className="mb-3">
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-xl font-bold mb-2 text-gray-900 line-clamp-2">
                  <Link to={`/post/${post.slug}`} className="hover:text-blue-600 transition-colors">
                    {post.title}
                  </Link>
                </h2>

                {/* Excerpt */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {post.short_content}
                </p>

                {/* Meta Information */}
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>{post.author}</span>
                  <span>{post.created_at}</span>
                </div>

                {/* Read More Button */}
                <Link
                  to={`/post/${post.slug}`}
                  className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors font-medium"
                >
                  Read More
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600">No posts found in this category.</p>
        </div>
      )}
    </div>
  )
}

export default Posts
