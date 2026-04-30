<template>
  <div class="user-page">
    <el-card shadow="hover" style="width: 1000px; margin: 0 auto">
      <div style="display: flex; justify-content: space-between; margin-bottom: 20px">
        <h2>用户管理</h2>
        <el-button type="primary" @click="openAddDialog">+ 新增用户</el-button>
      </div>

      <!-- 搜索 -->
      <div style="margin-bottom: 20px">
        <el-input
          v-model="searchText"
          placeholder="搜索用户名"
          style="width: 300px"
          clearable
        />
      </div>

      <!-- 表格 -->
      <el-table :data="tableData" border style="width: 100%">
        <el-table-column label="ID" prop="id" width="80" />
        <el-table-column label="用户名" prop="username" />
        <el-table-column label="年龄" prop="age" width="100" />
        <el-table-column label="性别" prop="gender" width="100" />
        <el-table-column label="操作" width="180">
          <template #default="scope">
            <el-button size="small" type="primary" @click="openEditDialog(scope.row)">
              编辑
            </el-button>
            <el-button size="small" type="danger" @click="handleDelete(scope.row.id)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :total="total"
        layout="total, prev, pager, next"
        style="margin-top: 20px; text-align: right"
      />
    </el-card>

    <!-- 新增/编辑弹窗 -->
    <el-dialog v-model="dialogVisible" title="用户信息" width="500px">
      <el-form 
  ref="formRef"
  :model="form" 
  :rules="rules"
  label-width="80px" 
  style="margin-top: 20px"
>
        <el-form-item label="用户名" prop="username">
  <el-input v-model="form.username" placeholder="请输入用户名" />
</el-form-item>

<el-form-item label="年龄" prop="age">
  <el-input v-model="form.age" type="number" placeholder="18-60" />
</el-form-item>

<el-form-item label="性别" prop="gender">
  <el-select v-model="form.gender" placeholder="请选择性别">
    <el-option label="男" value="男" />
    <el-option label="女" value="女" />
  </el-select>
</el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'

// 模拟数据
const userList = ref([
  { id: 1, username: '张三', age: 22, gender: '男' },
  { id: 2, username: '李四', age: 25, gender: '女' },
  { id: 3, username: '王五', age: 30, gender: '男' },
])

// 搜索
const searchText = ref('')
const filteredList = computed(() => {
  if (!searchText.value) return userList.value
  return userList.value.filter(item =>
    item.username.includes(searchText.value)
  )
})

// 分页
const currentPage = ref(1)
const pageSize = ref(10)
const total = computed(() => filteredList.value.length)
const tableData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredList.value.slice(start, start + pageSize.value)
})

// 弹窗
const dialogVisible = ref(false)
const form = ref({ id: null, username: '', age: '', gender: '' })
const isEdit = ref(false)

const openAddDialog = () => {
  isEdit.value = false
  form.value = { id: null, username: '', age: '', gender: '' }
  // 清空校验提示
  formRef.value?.clearValidate()
  dialogVisible.value = true
}

const openEditDialog = row => {
  isEdit.value = true
  form.value = { ...row }
  formRef.value?.clearValidate()
  dialogVisible.value = true
}

// 保存
const handleSave = () => {
  // 先校验整个表单
  formRef.value.validate(valid => {
    if (!valid) return

    // 校验通过再执行新增/编辑逻辑
    if (isEdit.value) {
      const index = userList.value.findIndex(x => x.id === form.value.id)
      userList.value[index] = { ...form.value }
      ElMessage.success('编辑成功')
    } else {
      const newId = userList.value.length ? Math.max(...userList.value.map(x => x.id)) + 1 : 1
      userList.value.push({ ...form.value, id: newId })
      ElMessage.success('新增成功')
    }
    dialogVisible.value = false
  })
}


// 删除
const handleDelete = id => {
  userList.value = userList.value.filter(x => x.id !== id)
  ElMessage.success('删除成功')
}


// 表单实例
const formRef = ref(null)

// 校验规则
const rules = ref({
  username: [
    { required: true, message: '用户名不能为空', trigger: 'blur' },
    { min: 2, max: 10, message: '长度2-10个字符', trigger: 'blur' }
  ],
  age: [
    { required: true, message: '年龄不能为空', trigger: 'blur' },
    { validator: (rule, value, callback) => {
        const num = Number(value)
        if (num < 18 || num > 60) {
          callback(new Error('年龄必须18-60之间'))
        } else {
          callback()
        }
      }, trigger: 'blur'
    }
  ],
  gender: [
    { required: true, message: '请选择性别', trigger: 'change' }
  ]
})
</script>

<style scoped>
.user-page {
  padding: 30px;
}
</style>