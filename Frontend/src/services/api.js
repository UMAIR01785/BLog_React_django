const API_BASE = 'http://localhost:8000/api/v1'

// Auth Service
export const authAPI = {
  register: async (username, email, password) => {
    const response = await fetch(`${API_BASE}/register/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password }),
    })
    return response.json()
  },

  login: async (username, password) => {
    const response = await fetch(`${API_BASE}/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
    const data = await response.json()
    if (data.access) {
      localStorage.setItem('access_token', data.access)
      localStorage.setItem('refresh_token', data.refresh)
    }
    return data
  },

  logout: () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
  },

  refreshToken: async () => {
    const refresh = localStorage.getItem('refresh_token')
    if (!refresh) return null

    const response = await fetch(`${API_BASE}/refresh/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh }),
    })
    const data = await response.json()
    if (data.access) {
      localStorage.setItem('access_token', data.access)
    }
    return data
  },

  getAccessToken: () => localStorage.getItem('access_token'),
  getRefreshToken: () => localStorage.getItem('refresh_token'),
  isAuthenticated: () => !!localStorage.getItem('access_token'),
}

// Posts API
export const postsAPI = {
  getAll: async () => {
    const response = await fetch(`${API_BASE}/post/`)
    const result = await response.json()
    return result.data || []
  },

  getCategories: async () => {
    const response = await fetch(`${API_BASE}/category/`)
    const result = await response.json()
    return result.data || []
  },

  getByCategory: async (slug) => {
    const response = await fetch(`${API_BASE}/category/${slug}/`)
    const result = await response.json()
    return result.data?.posts || []
  },

  getBySlug: async (slug) => {
    const response = await fetch(`${API_BASE}/post/${slug}/`)
    const result = await response.json()
    return result.data || null
  },

  create: async (postData) => {
    const token = authAPI.getAccessToken()
    const response = await fetch(`${API_BASE}/post_create/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(postData),
    })
    return response.json()
  },

  update: async (id, postData) => {
    const token = authAPI.getAccessToken()
    const response = await fetch(`${API_BASE}/post_create/${id}/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(postData),
    })
    return response.json()
  },

  delete: async (id) => {
    const token = authAPI.getAccessToken()
    const response = await fetch(`${API_BASE}/post/${id}/`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
    return response
  },

  like: async (id) => {
    const token = authAPI.getAccessToken()
    const response = await fetch(`${API_BASE}/like/${id}/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    })
    return response.json()
  },

  addComment: async (postId, text) => {
    const token = authAPI.getAccessToken()
    const response = await fetch(`${API_BASE}/comment/${postId}/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ text }),
    })
    return response.json()
  },
}
