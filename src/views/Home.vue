<script setup lang="ts" name="Home">
import axios from 'axios'
import api from '@/api/api.ts'
import { ref, onMounted, reactive } from 'vue'
import * as echarts from 'echarts'
import type { CountDataItem, ChartData } from '@/interface/index.ts'
import { Reading } from '@element-plus/icons-vue'
const getImage = (user: string) => {
  return new URL(`../images/${user}.png`, import.meta.url).href
}
const countData = ref<CountDataItem[]>([])
const tableData = ref([])
const chartData = ref<ChartData>({} as ChartData)
const mychart = ref(null)
const userEchart = ref(null)
const videoEchart = ref(null)
//这个是折线图和柱状图 两个图表共用的公共配置
const xOptions = reactive({
  // 图例文字颜色
  textStyle: {
    color: '#333',
  },
  legend: {},
  grid: {
    left: '20%',
  },
  // 提示框
  tooltip: {
    trigger: 'axis',
  },
  xAxis: {
    type: 'category', // 类目轴
    data: [],
    axisLine: {
      lineStyle: {
        color: '#17b3a3',
      },
    },
    axisLabel: {
      interval: 0,
      color: '#333',
    },
  },
  yAxis: [
    {
      type: 'value',
      axisLine: {
        lineStyle: {
          color: '#17b3a3',
        },
      },
    },
  ],
  color: ['#2ec7c9', '#b6a2de', '#5ab1ef', '#ffb980', '#d87a80', '#8d98b3'],
  series: [],
})

const pieOptions = reactive({
  tooltip: {
    trigger: 'item',
  },
  legend: {},
  color: ['#0f78f4', '#dd536b', '#9462e5', '#a6a6a6', '#e1bb22', '#39c362', '#3ed1cf'],
  series: [],
})
const getTableData = async () => {
  const data = await api.getTableData()
  tableData.value = data.data.tableData
}
const getCountData = async () => {
  const data = await api.getCountData()
  countData.value = data.data
}
const getChartData = async () => {
  const data = await api.getChartData()
  const { orderData, videoData, userData } = data.data
  const firstchart = echarts.init(mychart.value)
  xOptions.xAxis.data = orderData.date
  xOptions.series = Object.keys(orderData.data[0]).map((val) => ({
    name: val,
    data: orderData.data.map((item: any) => item[val]),
    type: 'line',
  })) as any

  // 设置图表选项
  firstchart.setOption(xOptions)
  // 第二个图表
  if (userEchart.value) {
    const updatedXOptions = {
      ...xOptions,
      xAxis: {
        ...xOptions.xAxis,
        data: userData.map((item: any) => item.date),
      },
      series: [
        {
          name: '新增用户',
          data: userData.map((item: any) => item.new),
          type: 'bar',
        },
        {
          name: '活跃用户',
          data: userData.map((item: any) => item.active),
          type: 'bar',
        },
      ] as echarts.SeriesOption[],
    }

    const twoEcharts = echarts.init(userEchart.value)
    twoEcharts.setOption(updatedXOptions)
  }

  // 第三个图表
  if (videoEchart.value) {
    const updatedPieOptions = {
      ...pieOptions,
      series: [
        {
          data: videoData,
          type: 'pie',
        },
      ] as echarts.SeriesOption[],
    }

    const threeEcharts = echarts.init(videoEchart.value)
    threeEcharts.setOption(updatedPieOptions)
  }
}

onMounted(() => {
  // 组件挂载时调用
  getTableData()
  getCountData() // 组件挂载时调用
  getChartData() // 组件挂载时调用
})
</script>

<template>
  <div class="main">
    <div class="main-left">
      <el-card style="max-width: 400px" shadow="hover">
        <div class="card-header">
          <img :src="getImage('user')" alt="" />
          <div class="card-right">
            <p>管理员</p>
            <p>超级管理员</p>
          </div>
        </div>
        <div class="card-bottom">
          <p>上次登录时间是：2022-01-01 12:00:00</p>
          <p>欢迎使用vue-test</p>
        </div>
      </el-card>
      <div class="buytable">
        <el-card style="max-width: 400px" shadow="hover">
          <el-table :data="tableData" style="width: 100%">
            <el-table-column prop="name" label="课程" width="80" />
            <el-table-column prop="todayBuy" label="今日购买" width="100" />
            <el-table-column prop="monthBuy" label="本月购买" />
            <el-table-column prop="totalBuy" label="总购买" />
          </el-table>
        </el-card>
      </div>
    </div>
    <div class="main-right">
      <div class="flex flex-wrap gap-4">
        <el-card class="stat-card" shadow="always" v-for="card in countData">
          <el-icon :size="40" color=" #12cb62" vertical-align: middle>
            <component :is="card.icon" />
          </el-icon>
          <span class="main-rigth-text">
            <h3 style="font-weight: 700">{{ card.name }}</h3>
            <p style="color: red; font-size: 20px; font-weight: bold">￥{{ card.value }}</p>
          </span></el-card
        >
      </div>
      <el-card class="first-echart">
        <div ref="mychart" style="height: 300px; width: 1000px"></div>
      </el-card>
      <div class="right-buttom">
        <el-card class="second-echart">
          <div ref="userEchart" style="height: 300px; width: 500px"></div>
        </el-card>
        <el-card class="third-echart">
          <div ref="videoEchart" style="height: 300px; width: 500px"></div>
        </el-card>
      </div>
    </div>
  </div>
</template>

<style scoped>
body {
  box-sizing: border-box;
}
.main {
  display: flex;
}
.main-left {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.main-right {
  margin-left: 40px;
  overflow: hidden;
  width: 72%;
}
.card-header img {
  width: 100px;
  height: 100px;
  margin-left: 5px;
}
.card-right {
  margin-right: 100px;
}
.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 2px solid #eee;
  padding-bottom: 20px;
}
.card-bottom {
  padding: auto;
}
.buytable {
  margin-top: 20px;
}

.main-right-text {
  font-size: 16px;
  font-weight: bold;
}

.flex,
.flex-wrap,
.gap-4 {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3列等宽 */
  gap: 20px;
  height: 24%;
  align-items: flex-start;
  row-gap: 5px;
  width: 100%;
}
.main-rigth-text {
  margin-left: 30px;
}
.first-echart,
.second-echart,
.third-echart {
  height: 38%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
.third-echart {
  margin-left: 40px;
}
.right-buttom {
  width: 100%;
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
}
</style>
<style>
.stat-card .el-card__body {
  display: flex !important;
  align-items: center !important;
  gap: 12px !important;
  height: 80px !important;
  width: 300px !important;
  padding: 0 20px !important;
}
</style>
