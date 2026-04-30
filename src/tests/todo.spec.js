import { mount } from '@vue/test-utils'
import Todo from '../src/views/Todo.vue'
import { createPinia } from 'pinia'

describe('Todo.vue', () => {
  const pinia = createPinia()
  const wrapper = mount(Todo, {
    global: {
      plugins: [pinia]
    }
  })

  it('renders todo list', () => {
    expect(wrapper.find('h2').text()).toContain('待办管理')
  })

  it('adds a new todo', async () => {
    const input = wrapper.find('input[placeholder="输入待办内容"]')
    const button = wrapper.find('button[type="primary"]')
    await input.setValue('测试待办')
    await button.trigger('click')
    expect(wrapper.findAll('.todo-item').length).toBeGreaterThan(0)
  })
})