import { defineStore } from 'pinia'

// 定义仓库
export const useTodoStore = defineStore('todo', {
  // 状态
  state: () => ({
    todoList: JSON.parse(localStorage.getItem('todoList')) || []
  }),

  // 计算属性
  getters: {
    // 总数
    totalCount: (state) => state.todoList.length,
    // 已完成
    doneCount: (state) => state.todoList.filter(item => item.done).length,
    // 未完成
    undoneCount: (state) => state.todoList.filter(item => !item.done).length
  },

  // 方法
  actions: {
    // 添加
    addTodo(item) {
      this.todoList.push(item)
      this.saveLocal()
    },

    // 删除
    delTodo(index) {
      this.todoList.splice(index, 1)
      this.saveLocal()
    },

    // 状态切换
    toggleDone(index) {
      this.todoList[index].done = !this.todoList[index].done
      this.saveLocal()
    },

    // 保存到本地
    saveLocal() {
      localStorage.setItem('todoList', JSON.stringify(this.todoList))
    }
  }
})