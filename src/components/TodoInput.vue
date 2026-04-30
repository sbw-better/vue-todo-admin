<template>
  <div class="input-box">
    <input 
      v-model="todoText" 
      @keyup.enter="handleAdd"
      placeholder="输入待办，回车添加"
      class="inp"
    >
    <button @click="handleAdd" class="btn">添加</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const todoText = ref('')

// 定义自定义事件，通知父组件添加
const emit = defineEmits(['add-todo'])

const handleAdd = () => {
  if (!todoText.value.trim()) return
  // 触发事件，把文本传给父组件
  emit('add-todo', todoText.value)
  // 清空输入框
  todoText.value = ''
}
</script>

<style scoped>
.input-box {
  margin-bottom: 15px;
}
.inp {
  width: 350px;
  padding: 6px;
  margin-right: 10px;
}
.btn {
  padding: 6px 12px;
  background: #409eff;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>