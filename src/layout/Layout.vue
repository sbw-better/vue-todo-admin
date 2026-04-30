<template>
  <el-container style="height: 100vh; border: 1px solid #eee">
    <!-- 侧边栏 -->
    <el-aside width="200px" style="background-color: #2e3440">
      <el-menu
        :default-active="$route.path"
        class="el-menu-vertical-demo"
        background-color="#2e3440"
        text-color="#fff"
        active-text-color="#409EFF"
        router
      >
        <el-menu-item index="/home">
          <el-icon><house /></el-icon>
          <span>首页</span>
        </el-menu-item>
        <el-menu-item index="/todo">
          <el-icon><list /></el-icon>
          <span>待办管理</span>
        </el-menu-item>
        <el-menu-item index="/user">
  <el-icon><user /></el-icon>
  <span>用户管理</span>
</el-menu-item>
      </el-menu>
    </el-aside>

    <!-- 右侧主区域 -->
    <el-container>
      <!-- 顶部导航栏 -->
      <el-header style="text-align: right; font-size: 12px; background-color: #fff; border-bottom: 1px solid #eee">
        <div style="display: flex; justify-content: space-between; align-items: center; height: 100%">
          <span style="font-size: 16px; font-weight: bold">我的后台管理系统</span>
          <el-dropdown>
            <span class="el-dropdown-link">
              <el-icon><user /></el-icon>
              管理员
              <el-icon><arrow-down /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="handleLogout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>

      <!-- 页面内容区 -->
      <el-main style="background-color: #f5f7fa">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { House, List, User, ArrowDown } from '@element-plus/icons-vue'

const router = useRouter()

// 退出登录方法
const handleLogout = () => {
  localStorage.removeItem('isLogin')
  router.push('/login')
}
</script>

<style scoped>
.el-header {
  padding: 0 20px;
}
.el-aside {
  overflow: hidden;
}
</style>