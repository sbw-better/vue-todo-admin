<template>
  <div class="upload-page">
    <el-card shadow="hover" style="width: 600px; margin: 0 auto">
      <h2 style="text-align: center; margin-bottom: 30px;">文件上传</h2>
      <el-upload
        action="/api/upload" // 实际项目替换为后端上传接口
        :headers="headers"
        :on-success="handleSuccess"
        :on-error="handleError"
        drag
      >
        <el-icon class="el-icon--upload"><upload-filled /></el-icon>
        <div class="el-upload__text">
          将文件拖到此处，或<em>点击上传</em>
        </div>
        <template #tip>
          <div class="el-upload__tip">
            支持 jpg/png 格式，文件大小不超过 2MB
          </div>
        </template>
      </el-upload>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { UploadFilled } from '@element-plus/icons-vue'

const headers = ref({
  // 实际项目中添加 token 等请求头
  Authorization: `Bearer ${localStorage.getItem('token') || ''}`
})

const handleSuccess = (response) => {
  ElMessage.success('上传成功')
}

const handleError = (error) => {
  ElMessage.error('上传失败')
}
</script>

<style scoped>
.upload-page {
  padding: 30px;
}
</style>