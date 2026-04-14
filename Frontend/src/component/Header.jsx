import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex justify-between items-center h-20 gap-4">
          {/* Left: Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-3xl font-bold hover:text-blue-200 transition-colors">
              📝 MyBlog
            </Link>
          </div>

          {/* Middle: Search and Navigation (hidden on mobile) */}
          <div className="hidden md:flex items-center space-x-6 flex-1">
            {/* Search bar */}
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search posts..."
                className="w-full px-4 py-2 rounded-lg text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            {/* Navigation Links */}
            <Link to="/" className="hover:text-blue-200 transition-colors font-medium whitespace-nowrap">
              Home
            </Link>
            <Link to="/posts" className="hover:text-blue-200 transition-colors font-medium whitespace-nowrap">
              All Posts
            </Link>
            <Link to="/about" className="hover:text-blue-200 transition-colors font-medium whitespace-nowrap">
              About
            </Link>
            <Link to="/contact" className="hover:text-blue-200 transition-colors font-medium whitespace-nowrap">
              Contact
            </Link>
          </div>

          {/* Right: Auth Buttons */}
          <div className="hidden md:flex space-x-4 items-center flex-shrink-0">
            {isAuthenticated ? (
              <>
                <Link
                  to="/create-post"
                  className="px-4 py-2 bg-white text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition-colors"
                >
                  + New Post
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-500 text-white font-medium rounded-lg hover:bg-red-600 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-white hover:bg-blue-700 rounded-lg transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-white text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition-colors"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            >
              <svg
                className={`${isOpen ? 'hidden' : 'block'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg
                className={`${isOpen ? 'block' : 'hidden'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </nav>
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3">
            {/* Mobile Search bar - at the top */}
            <div className="px-3 py-2">
              <input
                type="text"
                placeholder="Search posts..."
                className="w-full px-4 py-2 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300 bg-white"
              />
            </div>

            <Link to="/" className="block px-3 py-2 rounded-md hover:bg-blue-700 transition-colors">
              Home
            </Link>
            <Link to="/posts" className="block px-3 py-2 rounded-md hover:bg-blue-700 transition-colors">
              All Posts
            </Link>
            <Link to="/about" className="block px-3 py-2 rounded-md hover:bg-blue-700 transition-colors">
              About
            </Link>
            <Link to="/contact" className="block px-3 py-2 rounded-md hover:bg-blue-700 transition-colors">
              Contact
            </Link>

            {/* Mobile Auth Buttons */}
            {isAuthenticated ? (
              <div className="border-t border-blue-500 pt-4 mt-4 space-y-2">
                <Link
                  to="/create-post"
                  className="block px-3 py-2 bg-white text-blue-600 font-medium rounded-md hover:bg-blue-50 transition-colors text-center"
                >
                  + New Post
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full px-3 py-2 bg-red-500 text-white font-medium rounded-md hover:bg-red-600 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="border-t border-blue-500 pt-4 mt-4 space-y-2">
                <Link
                  to="/login"
                  className="block px-3 py-2 rounded-md hover:bg-blue-700 transition-colors text-center"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block px-3 py-2 bg-white text-blue-600 font-medium rounded-md hover:bg-blue-50 transition-colors text-center"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
