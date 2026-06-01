<template>
  <div class="stats-page page-container">
    <h1 class="page-title">📊 图鉴统计</h1>
    <p class="page-subtitle">数据洞察，一览本草全貌</p>

    <!-- 统计概览卡片 -->
    <div class="stats-overview">
      <div class="stat-card ancient-paper">
        <span class="stat-icon">📖</span>
        <div class="stat-num">{{ herbs.length }}</div>
        <div class="stat-label">收录药材</div>
      </div>
      <div class="stat-card ancient-paper">
        <span class="stat-icon">📂</span>
        <div class="stat-num">{{ categoryCount }}</div>
        <div class="stat-label">功效分类</div>
      </div>
      <div class="stat-card ancient-paper">
        <span class="stat-icon">🌡️</span>
        <div class="stat-num">5</div>
        <div class="stat-label">药性类型</div>
      </div>
      <div class="stat-card ancient-paper">
        <span class="stat-icon">🍲</span>
        <div class="stat-num">{{ foodCount }}</div>
        <div class="stat-label">药食同源</div>
      </div>
    </div>

    <!-- 图表区 -->
    <div class="charts-grid">
      <!-- 四气分布 -->
      <div class="chart-card ancient-paper">
        <h3 class="chart-title font-serif">四气（药性）分布</h3>
        <div class="chart-container" ref="natureChartRef"></div>
      </div>

      <!-- 五味分布玫瑰图 -->
      <div class="chart-card ancient-paper">
        <h3 class="chart-title font-serif">五味分布玫瑰图</h3>
        <div class="chart-container" ref="tasteChartRef"></div>
      </div>

      <!-- 功效分类柱状图 -->
      <div class="chart-card ancient-paper chart-full">
        <h3 class="chart-title font-serif">功效分类统计</h3>
        <div class="chart-container-h" ref="categoryChartRef"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import herbsData from '@/data/herbs.js'

const herbs = ref(herbsData)
const natureChartRef = ref(null)
const tasteChartRef = ref(null)
const categoryChartRef = ref(null)

let natureChart = null
let tasteChart = null
let categoryChart = null

// 统计数据
const categoryCount = computed(() => new Set(herbsData.map(h => h.category)).size)
const foodCount = computed(() => herbsData.filter(h => h.foodTherapy?.length > 0).length)

// 统计四气分布
const natureStats = computed(() => {
  const map = {}
  herbsData.forEach(h => {
    const n = h.nature
    if (n.includes('寒')) map['寒'] = (map['寒'] || 0) + 1
    else if (n.includes('热')) map['热'] = (map['热'] || 0) + 1
    else if (n.includes('温')) map['温'] = (map['温'] || 0) + 1
    else if (n.includes('凉')) map['凉'] = (map['凉'] || 0) + 1
    else map['平'] = (map['平'] || 0) + 1
  })
  return map
})

// 统计五味
const tasteStats = computed(() => {
  const map = {}
  herbsData.forEach(h => {
    h.taste.forEach(t => {
      map[t] = (map[t] || 0) + 1
    })
  })
  return map
})

// 统计分类
const categoryStats = computed(() => {
  const map = {}
  herbsData.forEach(h => {
    map[h.category] = (map[h.category] || 0) + 1
  })
  return Object.entries(map).sort((a, b) => b[1] - a[1])
})

// 中国风配色
const herbColors = ['#C23531', '#D9544F', '#B8963E', '#D4B96A', '#5B8C5A', '#7BA87A', '#2C2416', '#5C5240']

const initNatureChart = () => {
  if (!natureChartRef.value) return
  natureChart = echarts.init(natureChartRef.value)

  const data = natureStats.value
  const option = {
    tooltip: { trigger: 'item' },
    legend: { bottom: '0%', textStyle: { color: '#5C5240' } },
    series: [{
      name: '四气分布',
      type: 'pie',
      radius: ['45%', '75%'],
      center: ['50%', '45%'],
      roseType: 'area',
      itemStyle: { borderRadius: 6, borderColor: '#F5F0E8', borderWidth: 3 },
      label: { color: '#5C5240', fontFamily: 'Noto Serif SC' },
      data: [
        { value: data['寒'] || 0, name: '寒', itemStyle: { color: '#4A90D9' } },
        { value: data['凉'] || 0, name: '凉', itemStyle: { color: '#7BB3E0' } },
        { value: data['平'] || 0, name: '平', itemStyle: { color: '#5B8C5A' } },
        { value: data['温'] || 0, name: '温', itemStyle: { color: '#E8A87C' } },
        { value: data['热'] || 0, name: '热', itemStyle: { color: '#C23531' } }
      ].filter(d => d.value > 0)
    }]
  }
  natureChart.setOption(option)
}

const initTasteChart = () => {
  if (!tasteChartRef.value) return
  tasteChart = echarts.init(tasteChartRef.value)

  const data = tasteStats.value
  const tasteNames = ['酸', '苦', '甘', '辛', '咸', '淡', '涩']
  const seriesData = tasteNames.map(name => ({
    name,
    value: data[name] || 0
  }))

  const option = {
    tooltip: { trigger: 'item' },
    legend: { bottom: '0%', textStyle: { color: '#5C5240' } },
    angleAxis: {
      type: 'category',
      data: tasteNames.filter(n => (data[n] || 0) > 0),
      axisLabel: { color: '#5C5240', fontFamily: 'Noto Serif SC', fontSize: 13 }
    },
    radiusAxis: {},
    polar: {},
    series: [{
      type: 'bar',
      data: seriesData.filter(d => d.value > 0).map((d, i) => ({
        ...d,
        itemStyle: { color: herbColors[i % herbColors.length] }
      })),
      coordinateSystem: 'polar',
      barWidth: 30,
      itemStyle: { borderRadius: 4 }
    }]
  }
  tasteChart.setOption(option)
}

const initCategoryChart = () => {
  if (!categoryChartRef.value) return
  categoryChart = echarts.init(categoryChartRef.value)

  const data = categoryStats.value
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
    },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: {
      type: 'value',
      axisLabel: { color: '#5C5240' }
    },
    yAxis: {
      type: 'category',
      data: data.map(d => d[0]),
      axisLabel: { color: '#5C5240', fontFamily: 'Noto Serif SC', fontSize: 12 }
    },
    series: [{
      type: 'bar',
      data: data.map((d, i) => ({
        value: d[1],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
            { offset: 0, color: herbColors[i % herbColors.length] },
            { offset: 1, color: herbColors[(i + 1) % herbColors.length] }
          ]),
          borderRadius: [0, 6, 6, 0]
        }
      })),
      barWidth: 22
    }]
  }
  categoryChart.setOption(option)
}

const handleResize = () => {
  natureChart?.resize()
  tasteChart?.resize()
  categoryChart?.resize()
}

onMounted(() => {
  setTimeout(() => {
    initNatureChart()
    initTasteChart()
    initCategoryChart()
  }, 300)
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  natureChart?.dispose()
  tasteChart?.dispose()
  categoryChart?.dispose()
})
</script>

<style scoped>
.stats-overview {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 40px;
}

.stat-card {
  padding: 28px 20px;
  text-align: center;
}

.stat-icon {
  font-size: 2.2rem;
  display: block;
  margin-bottom: 8px;
}

.stat-num {
  font-size: 2.5rem;
  font-weight: 900;
  color: var(--color-ink);
  font-family: 'Noto Serif SC', serif;
}

.stat-label {
  font-size: 0.9rem;
  color: var(--color-ink-light);
  margin-top: 4px;
}

.charts-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.chart-full {
  grid-column: 1 / -1;
}

.chart-card {
  padding: 24px;
}

.chart-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-ink);
  text-align: center;
  margin-bottom: 16px;
}

.chart-container {
  height: 320px;
}

.chart-container-h {
  height: 400px;
}

@media (max-width: 768px) {
  .stats-overview {
    grid-template-columns: repeat(2, 1fr);
  }

  .charts-grid {
    grid-template-columns: 1fr;
  }

  .chart-full {
    grid-column: 1;
  }
}
</style>
