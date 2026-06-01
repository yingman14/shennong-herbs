<template>
  <div class="herbarium-page page-container">
    <h1 class="page-title">本草图鉴</h1>
    <p class="page-subtitle">共收录 {{ herbs.length }} 味常见药用植物</p>

    <!-- 搜索与筛选 -->
    <div class="filter-bar ancient-paper">
      <div class="filter-row">
        <!-- 搜索 -->
        <el-input
          v-model="searchQuery"
          placeholder="搜索药材名称、功效、性味..."
          :prefix-icon="Search"
          clearable
          size="large"
          class="search-input"
        />

        <!-- 分类筛选 -->
        <el-select
          v-model="filterCategory"
          placeholder="按功效分类"
          clearable
          size="large"
          class="filter-select"
        >
          <el-option
            v-for="cat in categories"
            :key="cat"
            :label="cat"
            :value="cat"
          />
        </el-select>

        <!-- 性味筛选 -->
        <el-select
          v-model="filterNature"
          placeholder="按药性筛选"
          clearable
          size="large"
          class="filter-select"
        >
          <el-option label="寒性" value="寒" />
          <el-option label="凉性" value="凉" />
          <el-option label="平性" value="平" />
          <el-option label="温性" value="温" />
          <el-option label="热性" value="热" />
        </el-select>
      </div>

      <!-- 结果统计 -->
      <div class="filter-stats text-sm text-ink-light mt-3">
        找到 <strong class="text-vermilion">{{ filteredHerbs.length }}</strong> 味药材
        <template v-if="searchQuery || filterCategory || filterNature">
          （共 {{ herbs.length }} 味）
        </template>
      </div>
    </div>

    <!-- 药材网格 -->
    <div v-if="filteredHerbs.length > 0" class="herbs-grid">
      <div
        v-for="herb in filteredHerbs"
        :key="herb.id"
        class="herb-item animate-fade-in"
      >
        <HerbCard :herb="herb" />
      </div>
    </div>

    <!-- 空状态 -->
    <el-empty
      v-else
      description="未找到匹配的药材，请调整筛选条件"
      :image-size="120"
      class="mt-20"
    >
      <el-button type="primary" @click="resetFilters">重置筛选</el-button>
    </el-empty>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Search } from '@element-plus/icons-vue'
import HerbCard from '@/components/HerbCard.vue'
import herbsData from '@/data/herbs.js'

const herbs = ref(herbsData)
const searchQuery = ref('')
const filterCategory = ref('')
const filterNature = ref('')

// 获取所有分类
const categories = computed(() => {
  return [...new Set(herbsData.map(h => h.category))]
})

// 过滤后的药材列表
const filteredHerbs = computed(() => {
  let result = herbsData

  // 搜索过滤
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(h =>
      h.name.includes(q) ||
      h.alias.some(a => a.includes(q)) ||
      h.efficacy.includes(q) ||
      h.taste.some(t => t.includes(q)) ||
      h.meridian.some(m => m.includes(q)) ||
      h.nature.includes(q)
    )
  }

  // 分类筛选
  if (filterCategory.value) {
    result = result.filter(h => h.category === filterCategory.value)
  }

  // 药性筛选
  if (filterNature.value) {
    result = result.filter(h => h.nature.includes(filterNature.value))
  }

  return result
})

const resetFilters = () => {
  searchQuery.value = ''
  filterCategory.value = ''
  filterNature.value = ''
}
</script>

<style scoped>
.herbarium-page {
  padding-top: 40px;
}

.filter-bar {
  padding: 24px;
  margin-bottom: 32px;
}

.filter-row {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.search-input {
  flex: 1;
  min-width: 220px;
}

.filter-select {
  width: 180px;
}

.herbs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 24px;
}

.herb-item {
  animation: fadeIn 0.5s ease-out both;
}

@media (max-width: 768px) {
  .filter-row {
    flex-direction: column;
  }

  .filter-select {
    width: 100%;
  }

  .herbs-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 16px;
  }
}
</style>
