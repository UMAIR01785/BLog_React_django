import React from 'react'
import { Link } from 'react-router-dom'

function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">About MyBlog</h1>
          <p className="text-xl text-blue-100">
            Sharing knowledge, stories, and insights with the world
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-700 mb-4">
              MyBlog is dedicated to providing quality content that informs, educates, and inspires our readers. We believe that sharing knowledge is the best way to grow as a community.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              Our team of passionate writers and contributors bring diverse perspectives and expertise to create engaging content across various topics including technology, lifestyle, business, and more.
            </p>
            <p className="text-lg text-gray-700">
              Whether you're here to learn something new or share your own insights with our community, we're glad you're part of our journey.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg p-8">
            <div className="text-6xl mb-4">🎯</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Quality Content</h3>
            <p className="text-gray-700">
              Every article is carefully crafted to provide valuable insights and practical knowledge to our readers.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Value 1 */}
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <div className="text-5xl mb-4">💡</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Innovation</h3>
              <p className="text-gray-700">
                We stay at the forefront of industry trends and bring fresh, innovative perspectives to our content.
              </p>
            </div>

            {/* Value 2 */}
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Community</h3>
              <p className="text-gray-700">
                We believe in building a supportive community where readers and writers come together to learn and grow.
              </p>
            </div>

            {/* Value 3 */}
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Excellence</h3>
              <p className="text-gray-700">
                We maintain high standards in everything we do, from content quality to user experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Meet Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Team Member 1 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden text-center hover:shadow-lg transition-shadow">
            <div className="bg-gradient-to-br from-blue-400 to-blue-600 h-40 flex items-center justify-center text-5xl">
              👨‍💻
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">John Doe</h3>
              <p className="text-gray-600 mb-2">Founder & Editor</p>
              <p className="text-sm text-gray-500">10+ years of experience in tech and blogging</p>
            </div>
          </div>

          {/* Team Member 2 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden text-center hover:shadow-lg transition-shadow">
            <div className="bg-gradient-to-br from-purple-400 to-purple-600 h-40 flex items-center justify-center text-5xl">
              👩‍💼
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Sarah Smith</h3>
              <p className="text-gray-600 mb-2">Content Manager</p>
              <p className="text-sm text-gray-500">Expert in content strategy and curation</p>
            </div>
          </div>

          {/* Team Member 3 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden text-center hover:shadow-lg transition-shadow">
            <div className="bg-gradient-to-br from-pink-400 to-pink-600 h-40 flex items-center justify-center text-5xl">
              👨‍🎨
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Mike Johnson</h3>
              <p className="text-gray-600 mb-2">Design Lead</p>
              <p className="text-sm text-gray-500">Creating beautiful and intuitive experiences</p>
            </div>
          </div>

          {/* Team Member 4 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden text-center hover:shadow-lg transition-shadow">
            <div className="bg-gradient-to-br from-green-400 to-green-600 h-40 flex items-center justify-center text-5xl">
              👩‍🔬
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Emily Chen</h3>
              <p className="text-gray-600 mb-2">Research Lead</p>
              <p className="text-sm text-gray-500">Ensuring accuracy and depth in all content</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Join Our Community</h2>
          <p className="text-xl text-blue-100 mb-8">
            Explore our latest posts and become part of our growing community of readers and writers.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/posts"
              className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-colors"
            >
              Read Latest Posts
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3 bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-400 transition-colors border-2 border-white"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
