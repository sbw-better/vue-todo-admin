<template>
  <div class="home-page">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="card-item">
            <el-icon><Document /></el-icon>
            <div>
              <p class="title">待办总数</p>
              <p class="num">{{ todoStore.totalCount }}</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="card-item">
            <el-icon><Finished /></el-icon>
            <div>
              <p class="title">已完成</p>
              <p class="num">{{ todoStore.doneCount }}</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <div class="card-item">
            <el-icon><CircleClose /></el-icon>
            <div>
              <p class="title">未完成</p>
              <p class="num">{{ todoStore.undoneCount }}</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { Document, Finished, CircleClose } from '@element-plus/icons-vue'
import { useTodoStore } from '@/store/todoStore'

const todoStore = useTodoStore()
</script>

<style scoped>
.home-page {
  padding: 20px;
}
.card-item {
  display: flex;
  align-items: center;
  gap: 15px;
}
.card-item .el-icon {
  font-size: 36px;
  color: #409eff;
}
.title {
  margin: 0;
  font-size: 14px;
  color: #666;
}
.num {
  margin: 5px 0 0;
  font-size: 24px;
  font-weight: bold;
}
</style>