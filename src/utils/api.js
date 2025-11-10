import request from './request'

// 认证接口
export const authApi = {
  login: (data) => request.post('/auth/login', data),
  getUserInfo: () => request.get('/user/info')
}

// 统计数据接口
export const statisticsApi = {
  getDashboardStats: () => request.get('/admin/statistics/dashboard'),
  getSalesChart: (params) => request.get('/admin/statistics/sales', { params }),
  getCategoryChart: () => request.get('/admin/statistics/category')
}

// 用户管理接口
export const userApi = {
  getUserList: (params) => request.get('/admin/users', { params }),
  createUser: (data) => request.post('/admin/users', data),
  updateUser: (id, data) => request.put(`/admin/users/${id}`, data),
  deleteUser: (id) => request.delete(`/admin/users/${id}`),
  updateUserStatus: (id, status) => request.put(`/admin/users/${id}/status`, { status })
}

// 商品管理接口
export const productApi = {
  getProductList: (params) => request.get('/admin/products', { params }),
  createProduct: (data) => request.post('/admin/products', data),
  updateProduct: (id, data) => request.put(`/admin/products/${id}`, data),
  deleteProduct: (id) => request.delete(`/admin/products/${id}`),
  updateProductStatus: (id, status) => request.put(`/admin/products/${id}/status`, { status })
}

// 订单管理接口
export const orderApi = {
  getOrderList: (params) => request.get('/admin/orders', { params }),
  getOrderDetail: (id) => request.get(`/admin/orders/${id}`),
  updateOrderStatus: (id, status) => request.put(`/admin/orders/${id}/status`, { status }),
  deleteOrder: (id) => request.delete(`/admin/orders/${id}`)
}

// 社区管理接口
export const communityApi = {
  getPostList: (params) => request.get('/admin/community/posts', { params }),
  getPostDetail: (id) => request.get(`/admin/community/posts/${id}`),
  deletePost: (id) => request.delete(`/admin/community/posts/${id}`),
  updatePostStatus: (id, status) => request.put(`/admin/community/posts/${id}/status`, { status })
}

// 热点资讯接口
export const hotspotApi = {
  getHotspotList: (params) => request.get('/admin/hotspots', { params }),
  createHotspot: (data) => request.post('/admin/hotspots', data),
  updateHotspot: (id, data) => request.put(`/admin/hotspots/${id}`, data),
  deleteHotspot: (id) => request.delete(`/admin/hotspots/${id}`),
  updateHotspotStatus: (id, status) => request.put(`/admin/hotspots/${id}/status`, { status })
}

// 图片上传接口
export const uploadApi = {
  uploadImage: (file) => {
    const formData = new FormData()
    formData.append('file', file)
    return request.post('/upload/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  },
  deleteImage: (url) => request.post('/upload/delete', { url })
}
