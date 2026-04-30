<template>
  <div class="login-wrap">
    <el-card class="login-card">
      <h2>后台管理系统登录</h2>
      <el-form ref="loginRef" :model="form" label-width="70px">
        <el-form-item label="用户名">
          <el-input v-model="form.username" placeholder="admin"></el-input>
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.password" type="password" placeholder="123456"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" class="login-btn" @click="login">登 录</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()
const form = ref({
  username: '',
  password: ''
})

const login = () => {
  // 固定账号密码：admin / 123456
  if (form.value.username === 'admin' && form.value.password === '123456') {
    // 存登录标识到本地
    localStorage.setItem('isLogin', '1')
    ElMessage.success('登录成功')
    router.push('/')
  } else {
    ElMessage.error('用户名或密码错误')
  }
}
</script>

<style scoped>
.login-wrap {
  height: 100vh;
  background: #f5f7fa;
  display: flex;
  align-items: center;
  justify-content: center;
}
.login-card {
  width: 380px;
  padding: 20px 10px;
}
h2 {
  text-align: center;
  margin-bottom: 30px;
}
.login-btn {
  width: 100%;
}
</style>