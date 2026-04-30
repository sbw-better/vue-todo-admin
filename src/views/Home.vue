<template>
  <div class="home-page">
    <!-- 统计卡片 -->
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

    <!-- 图表区域 -->
    <el-row :gutter="20" style="margin-top: 20px">
      <el-col :span="12">
        <el-card shadow="hover">
          <div id="pieChart" style="width:100%;height:350px;"></div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card shadow="hover">
          <div id="barChart" style="width:100%;height:350px;"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import * as echarts from 'echarts'
import { Document, Finished, CircleClose } from '@element-plus/icons-vue'
import { useTodoStore } from '../store/todoStore'

const todoStore = useTodoStore()

let pieChart = null
let barChart = null

// 初始化饼图
const initPieChart = () => {
  pieChart = echarts.init(document.getElementById('pieChart'))
  const option = {
    title: { text: '待办完成比例' },
    tooltip: { trigger: 'item' },
    series: [
      {
        type: 'pie',
        radius: '70%',
        data: [
          { name: '已完成', value: todoStore.doneCount },
          { name: '未完成', value: todoStore.undoneCount }
        ]
      }
    ]
  }
  pieChart.setOption(option)
}

// 初始化柱状图
const initBarChart = () => {
  barChart = echarts.init(document.getElementById('barChart'))
  const option = {
    title: { text: '待办数量统计' },
    xAxis: { type: 'category', data: ['总数','已完成','未完成'] },
    yAxis: { type: 'value' },
    series: [
      {
        type: 'bar',
        data: [todoStore.totalCount, todoStore.doneCount, todoStore.undoneCount],
        itemStyle: { color: '#409eff' }
      }
    ]
  }
  barChart.setOption(option)
}

onMounted(() => {
  initPieChart()
  initBarChart()
})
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