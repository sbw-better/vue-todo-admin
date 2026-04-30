<template>
  <div 
    class="todo-item" 
    v-for="(item, index) in list" 
    :key="index"
  >
    <input type="checkbox" v-model="item.done">
    <span :class="{ done: item.done }">{{ item.name }}</span>
    <button @click="$emit('del-todo', index)" class="del-btn">删除</button>
  </div>
</template>

<script setup>
// 接收父组件传的列表数据
const props = defineProps({
  list: {
    type: Array,
    required: true
  }
})
</script>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  margin: 8px 0;
  gap: 10px;
}
.done {
  text-decoration: line-through;
  color: #999;
}
.del-btn {
  margin-left: auto;
  color: red;
  border: none;
  background: transparent;
  cursor: pointer;
}
</style>