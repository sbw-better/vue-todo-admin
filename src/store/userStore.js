import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    userInfo: JSON.parse(localStorage.getItem('userInfo')) || null
  }),
  getters: {
    isLogin: (state) => !!state.userInfo
  },
  actions: {
    setUserInfo(info) {
      this.userInfo = info
      localStorage.setItem('userInfo', JSON.stringify(info))
    },
    logout() {
      this.userInfo = null
      localStorage.removeItem('userInfo')
    }
  }
})