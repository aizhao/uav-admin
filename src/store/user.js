import { defineStore } from 'pinia'
import { authApi } from '../utils/api'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: localStorage.getItem('admin_token') || '',
    userInfo: JSON.parse(localStorage.getItem('admin_info') || '{}')
  }),
  
  getters: {
    isLogin: (state) => !!state.token
  },
  
  actions: {
    async login(loginData) {
      const res = await authApi.login(loginData)
      this.token = res.data.token
      this.userInfo = res.data.userInfo
      localStorage.setItem('admin_token', this.token)
      localStorage.setItem('admin_info', JSON.stringify(this.userInfo))
    },
    
    logout() {
      this.token = ''
      this.userInfo = {}
      localStorage.removeItem('admin_token')
      localStorage.removeItem('admin_info')
    }
  }
})
