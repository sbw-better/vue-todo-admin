import request from '../utils/request'

// 获取待办列表
export function getTodoList() {
  return request({
    url: '/todo/list',
    method: 'get'
  })
}

// 添加待办
export function addTodo(data) {
  return request({
    url: '/todo/add',
    method: 'post',
    data
  })
}

// 删除待办
export function delTodo(id) {
  return request({
    url: `/todo/delete/${id}`,
    method: 'delete'
  })
}