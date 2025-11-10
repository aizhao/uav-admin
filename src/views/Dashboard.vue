<template>
  <div class="dashboard">
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6" v-for="stat in stats" :key="stat.title">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-icon" :style="{ background: stat.color }">
            <el-icon :size="28"><component :is="stat.icon" /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stat.value }}</div>
            <div class="stat-title">{{ stat.title }}</div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-row :gutter="20">
      <el-col :span="16">
        <el-card>
          <template #header>
            <span>销售趋势</span>
          </template>
          <div id="salesChart" style="height: 300px;"></div>
        </el-card>
      </el-col>
      
      <el-col :span="8">
        <el-card>
          <template #header>
            <span>商品分类占比</span>
          </template>
          <div id="categoryChart" style="height: 300px;"></div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>最新订单</span>
          </template>
          <el-table :data="recentOrders" style="width: 100%">
            <el-table-column prop="orderNo" label="订单号" width="160" />
            <el-table-column prop="username" label="用户" />
            <el-table-column prop="amount" label="金额" />
            <el-table-column prop="status" label="状态" width="100">
              <template #default="{ row }">
                <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
      
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>热门商品</span>
          </template>
          <el-table :data="popularProducts" style="width: 100%">
            <el-table-column prop="name" label="商品名称" />
            <el-table-column prop="sales" label="销量" width="100" />
            <el-table-column prop="price" label="价格" width="120" />
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
import { statisticsApi } from '../utils/api'

const stats = ref([
  { title: '用户总数', value: '0', icon: 'User', color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { title: '商品总数', value: '0', icon: 'Goods', color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { title: '订单总数', value: '0', icon: 'List', color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  { title: '今日销售', value: '¥0', icon: 'TrendCharts', color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }
])

const recentOrders = ref([])
const popularProducts = ref([])

const getStatusType = (status) => {
  const map = {
    '待支付': 'warning',
    '已支付': 'success',
    '已取消': 'info'
  }
  return map[status] || 'info'
}

const initCharts = () => {
  // 销售趋势图
  const salesChart = echarts.init(document.getElementById('salesChart'))
  salesChart.setOption({
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
    },
    yAxis: { type: 'value' },
    series: [{
      data: [120, 200, 150, 80, 70, 110, 130],
      type: 'line',
      smooth: true,
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
          offset: 0,
          color: 'rgba(64, 158, 255, 0.5)'
        }, {
          offset: 1,
          color: 'rgba(64, 158, 255, 0.05)'
        }])
      }
    }]
  })
  
  // 分类占比图
  const categoryChart = echarts.init(document.getElementById('categoryChart'))
  categoryChart.setOption({
    tooltip: { trigger: 'item' },
    series: [{
      type: 'pie',
      radius: '70%',
      data: [
        { value: 335, name: '消费级无人机' },
        { value: 234, name: '工业无人机' },
        { value: 154, name: '竞速无人机' },
        { value: 135, name: '配件' }
      ],
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      }
    }]
  })
}

const loadData = async () => {
  // 模拟数据加载
  stats.value[0].value = '1,234'
  stats.value[1].value = '256'
  stats.value[2].value = '3,456'
  stats.value[3].value = '¥12,345'
  
  recentOrders.value = [
    { orderNo: 'ORD20250101001', username: '张三', amount: '¥1,299', status: '已支付' },
    { orderNo: 'ORD20250101002', username: '李四', amount: '¥2,599', status: '待支付' },
    { orderNo: 'ORD20250101003', username: '王五', amount: '¥999', status: '已支付' }
  ]
  
  popularProducts.value = [
    { name: 'DJI Mini 3 Pro', sales: 256, price: '¥4,788' },
    { name: 'DJI Air 2S', sales: 189, price: '¥6,499' },
    { name: 'DJI Mavic 3', sales: 145, price: '¥12,888' }
  ]
}

onMounted(() => {
  loadData()
  setTimeout(() => {
    initCharts()
  }, 300)
})
</script>

<style scoped lang="scss">
.dashboard {
  .stats-row {
    margin-bottom: 20px;
  }
  
  .stat-card {
    display: flex;
    align-items: center;
    gap: 16px;
    
    :deep(.el-card__body) {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 24px;
    }
    
    .stat-icon {
      width: 64px;
      height: 64px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
    }
    
    .stat-content {
      flex: 1;
      
      .stat-value {
        font-size: 28px;
        font-weight: bold;
        color: #333;
        margin-bottom: 4px;
      }
      
      .stat-title {
        font-size: 14px;
        color: #999;
      }
    }
  }
}
</style>
