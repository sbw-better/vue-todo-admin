<template>
  <div class="todo-page">
    <el-card shadow="hover" style="width: 900px; margin: 0 auto">
      <h2 style="text-align: center">📋 待办管理（Pinia 全局状态）</h2>

      <!-- 搜索 + 筛选 -->
      <div style="display: flex; gap: 10px; margin-bottom: 20px; align-items: center">
        <el-input
          v-model="searchText"
          placeholder="搜索待办内容"
          style="width: 250px"
          clearable
        />
        <!-- 修复radio的警告：label改成label-value格式 -->
        <el-radio-group v-model="filterType">
          <el-radio-button label="all">全部</el-radio-button>
          <el-radio-button label="done">已完成</el-radio-button>
          <el-radio-button label="undone">未完成</el-radio-button>
        </el-radio-group>
      </div>

      <!-- 添加区域 -->
      <div style="display: flex; gap: 10px; margin-bottom: 20px">
        <el-input
          v-model="todoText"
          placeholder="输入待办内容"
          @keyup.enter="handleAdd"
        />
        <el-button type="primary" @click="handleAdd">添加</el-button>
      </div>

      <!-- 列表（修复复选框：不直接绑定v-model，用@change调用Pinia方法） -->
      <div
        v-for="(item, index) in filteredList"
        :key="index"
        class="todo-item"
      >
        <el-checkbox 
          :model-value="item.done" 
          @change="(val) => handleToggle(index, val)"
        />
        <span :class="{ done: item.done }">{{ item.name }}</span>
        <el-button type="danger" size="small" @click="handleDel(index)">
          删除
        </el-button>
      </div>

      <div v-if="filteredList.length === 0" style="text-align: center; color: #999">
        暂无数据
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTodoStore } from '../store/todoStore'

const todoStore = useTodoStore()

const todoText = ref('')
const searchText = ref('')
const filterType = ref('all')

// 搜索 + 筛选逻辑
const filteredList = computed(() => {
  let arr = [...todoStore.todoList]
  if (searchText.value) {
    arr = arr.filter(item => item.name.includes(searchText.value))
  }
  if (filterType.value === 'done') {
    arr = arr.filter(item => item.done)
  } else if (filterType.value === 'undone') {
    arr = arr.filter(item => !item.done)
  }
  return arr
})

// 添加待办
const handleAdd = () => {
  if (!todoText.value.trim()) return
  todoStore.addTodo({
    name: todoText.value,
    done: false
  })
  todoText.value = ''
}

// 切换完成状态（调用Pinia的方法，确保状态同步）
const handleToggle = (index, value) => {
  todoStore.toggleDone(index, value)
}

// 删除待办
const handleDel = (index) => {
  todoStore.delTodo(index)
}
</script>

<style scoped>
.todo-page {
  padding: 30px;
}
.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 15px;
  border: 1px solid #eee;
  margin-bottom: 8px;
  border-radius: 4px;
}
.done {
  text-decoration: line-through;
  color: #999;
}
</style>