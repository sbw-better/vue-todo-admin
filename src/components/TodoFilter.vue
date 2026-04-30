<template>
  <div class="filter">
    <button 
      @click="$emit('update:modelValue', 'all')" 
      :class="{ active: modelValue === 'all' }"
    >
      全部
    </button>
    <button 
      @click="$emit('update:modelValue', 'active')" 
      :class="{ active: modelValue === 'active' }"
    >
      未完成
    </button>
  </div>
</template>

<script setup>
// 接收父组件传的v-model值
const props = defineProps({
  modelValue: {
    type: String,
    default: 'all'
  }
})
</script>

<style scoped>
.filter {
  margin: 15px 0;
}
.filter button {
  margin-right: 8px;
  padding: 4px 10px;
  cursor: pointer;
}
.filter button.active {
  background: #409eff;
  color: #fff;
  border: none;
}
</style>