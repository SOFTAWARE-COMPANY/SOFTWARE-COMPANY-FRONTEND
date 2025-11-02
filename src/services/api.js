import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  }
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api

// Auth API
export const authAPI = {
  register: (data) => api.post('/register', data),
  login: (data) => api.post('/login', data),
  logout: () => api.post('/logout'),
  me: () => api.get('/me'),
  adminLogin: (data) => api.post('/admin/login', data),
}

// Products API
export const productsAPI = {
  getAll: (params) => api.get('/products', { params }),
  getOne: (slug) => api.get(`/products/${slug}`),
  getAllAuthenticated: () => api.get('/products-authenticated'),
}

// Admin API
export const adminAPI = {
  dashboard: () => api.get('/admin/dashboard'),
  getUsers: (params) => api.get('/admin/users', { params }),
  updateUserType: (userId, data) => api.put(`/admin/users/${userId}/type`, data),
  toggleUserStatus: (userId) => api.put(`/admin/users/${userId}/toggle-status`),
  deleteUser: (userId) => api.delete(`/admin/users/${userId}`),
  createAdminUser: (data) => api.post('/admin/users/admin', data),
  
  // Product management - use ID for admin operations
  getProduct: (productId) => api.get(`/admin/products/${productId}`),
  
  createProduct: (data) => {
    const formData = new FormData()
    
    // Add simple fields
    formData.append('name', data.name || '')
    formData.append('description', data.description || '')
    formData.append('short_description', data.short_description || '')
    formData.append('price', data.price || '')
    formData.append('status', data.status || 'active')
    formData.append('is_featured', data.is_featured ? '1' : '0')
    
    // Add arrays as JSON strings
    if (data.features && data.features.length > 0) {
      formData.append('features', JSON.stringify(data.features))
    }
    if (data.technologies && data.technologies.length > 0) {
      formData.append('technologies', JSON.stringify(data.technologies))
    }
    
    // Add images
    if (data.images && data.images.length > 0) {
      data.images.forEach(file => {
        formData.append('images[]', file)
      })
    }
    
    // Add documents
    if (data.documents && data.documents.length > 0) {
      data.documents.forEach(file => {
        formData.append('documents[]', file)
      })
    }
    
    return api.post('/admin/products', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  },
  
  updateProduct: (productId, data) => {
    const formData = new FormData()
    
    // Add simple fields
    if (data.name) formData.append('name', data.name)
    if (data.description) formData.append('description', data.description)
    if (data.short_description) formData.append('short_description', data.short_description)
    if (data.price) formData.append('price', data.price)
    if (data.status) formData.append('status', data.status)
    formData.append('is_featured', data.is_featured ? '1' : '0')
    
    // Add arrays as JSON strings
    if (data.features && data.features.length > 0) {
      formData.append('features', JSON.stringify(data.features))
    }
    if (data.technologies && data.technologies.length > 0) {
      formData.append('technologies', JSON.stringify(data.technologies))
    }
    
    // Add new images
    if (data.images && data.images.length > 0) {
      data.images.forEach(file => {
        formData.append('images[]', file)
      })
    }
    
    // Add new documents
    if (data.documents && data.documents.length > 0) {
      data.documents.forEach(file => {
        formData.append('documents[]', file)
      })
    }
    
    return api.post(`/admin/products/${productId}?_method=PUT`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  },
  
  deleteProduct: (productId) => api.delete(`/admin/products/${productId}`),
  deleteProductImage: (imageId) => api.delete(`/admin/products/images/${imageId}`),
  deleteProductDocument: (docId) => api.delete(`/admin/products/documents/${docId}`),
}