import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Home from '../views/Home.vue'
import Todo from '../views/Todo.vue'
import Layout from '../layout/Layout.vue'
import User from '../views/User.vue'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/',
    component: Layout, // 布局组件作为父路由
    redirect: '/home',
    children: [
      {
        path: '/home',
        name: 'Home',
        component: Home
      },
      {
        path: '/todo',
        name: 'Todo',
        component: Todo
      },
      {
  path: '/user',
  name: 'User',
  component: User
}
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫：没登录强制跳登录页
router.beforeEach((to, from, next) => {
  const isLogin = localStorage.getItem('isLogin')
  if (to.path === '/login') {
    if (isLogin) {
      next('/home')
    } else {
      next()
    }
  } else {
    if (!isLogin) {
      next('/login')
    } else {
      next()
    }
  }
})

export default router