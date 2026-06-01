<template>
  <div v-if="herb" class="herb-detail-page page-container">
    <!-- 返回按钮 -->
    <el-button text @click="$router.back()" class="mb-6">
      <el-icon><ArrowLeft /></el-icon>
      返回图鉴
    </el-button>

    <!-- 药材详情主体 -->
    <div class="detail-main ancient-paper">
      <!-- 顶部：图片 + 基本信息 -->
      <div class="detail-header">
        <div class="detail-image">
          <div class="detail-image-circle">
            <img :src="herb.image" :alt="herb.name" />
          </div>
          <!-- 印章 -->
          <div class="stamp-seal detail-stamp">{{ herb.name[0] }}</div>
        </div>

        <div class="detail-intro">
          <h1 class="font-serif text-4xl font-bold text-ink mb-1">{{ herb.name }}</h1>
          <p class="text-sm text-ink-light italic mb-4">{{ herb.latinName }}</p>

          <div class="detail-tags mb-4">
            <el-tag
              v-for="a in herb.alias"
              :key="a"
              size="small"
              effect="plain"
              round
              class="mr-2 mb-2"
            >{{ a }}</el-tag>
          </div>

          <p class="text-ink-light leading-relaxed mb-6">{{ herb.description }}</p>

          <!-- 核心信息卡 -->
          <div class="info-cards">
            <div class="info-card">
              <span class="info-label">四气</span>
              <span class="info-value" :class="natureColor">{{ herb.nature }}</span>
            </div>
            <div class="info-card">
              <span class="info-label">五味</span>
              <span class="info-value">{{ herb.taste.join('、') }}</span>
            </div>
            <div class="info-card">
              <span class="info-label">归经</span>
              <span class="info-value">{{ herb.meridian.map(m => m + '经').join('、') }}</span>
            </div>
            <div class="info-card">
              <span class="info-label">分类</span>
              <span class="info-value">{{ herb.category }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 分隔线 -->
      <div class="divider-herb">
        <span class="icon">◆</span>
      </div>

      <!-- 详细内容 -->
      <div class="detail-body">
        <div class="detail-grid">
          <!-- 功效 -->
          <div class="detail-section">
            <h3 class="section-title font-serif">
              <el-icon><MagicStick /></el-icon>
              功效主治
            </h3>
            <p class="text-ink-light leading-relaxed">{{ herb.efficacy }}</p>
          </div>

          <!-- 详细信息 -->
          <div class="detail-section">
            <h3 class="section-title font-serif">
              <el-icon><Document /></el-icon>
              药材信息
            </h3>
            <div class="info-list">
              <div class="info-item">
                <span class="label">入药部位</span>
                <span>{{ herb.parts }}</span>
              </div>
              <div class="info-item">
                <span class="label">产地分布</span>
                <span>{{ herb.region }}</span>
              </div>
              <div class="info-item">
                <span class="label">采收季节</span>
                <span>{{ herb.harvestSeason }}</span>
              </div>
              <div class="info-item">
                <span class="label">用法用量</span>
                <span>{{ herb.usage }}</span>
              </div>
            </div>
          </div>

          <!-- 禁忌 -->
          <div class="detail-section warning-section">
            <h3 class="section-title font-serif">
              <el-icon><WarningFilled /></el-icon>
              使用禁忌
            </h3>
            <p class="text-ink-light leading-relaxed">{{ herb.taboo }}</p>
          </div>

          <!-- 种植流程 -->
          <div class="detail-section">
            <h3 class="section-title font-serif">
              <el-icon><Sunny /></el-icon>
              种植流程
            </h3>
            <el-timeline>
              <el-timeline-item
                v-for="(stage, i) in herb.plantingStages"
                :key="i"
                :timestamp="`第 ${i + 1} 步`"
                placement="top"
              >
                {{ stage }}
              </el-timeline-item>
            </el-timeline>
          </div>
        </div>

        <!-- 药食同源推荐 -->
        <div v-if="herb.foodTherapy.length" class="food-section mt-10">
          <h3 class="section-title font-serif text-center">
            <el-icon><DishDot /></el-icon>
            药膳食疗推荐
          </h3>
          <div class="food-list">
            <div
              v-for="(food, i) in herb.foodTherapy"
              :key="i"
              class="food-item ancient-paper"
            >
              <span class="food-icon">🍲</span>
              <span>{{ food }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 底部操作 -->
      <div class="detail-footer text-center mt-12">
        <el-button type="primary" size="large" round @click="$router.push('/planting')">
          <el-icon><Sunny /></el-icon>
          去种植 {{ herb.name }}
        </el-button>
        <el-button size="large" round @click="$router.push('/herbarium')">
          返回图鉴
        </el-button>
      </div>
    </div>
  </div>

  <!-- 未找到 -->
  <div v-else class="page-container text-center py-20">
    <el-empty description="未找到该药材信息" :image-size="160">
      <el-button type="primary" @click="$router.push('/herbarium')">返回图鉴</el-button>
    </el-empty>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import {
  ArrowLeft, MagicStick, Document, WarningFilled, Sunny, DishDot
} from '@element-plus/icons-vue'
import herbsData from '@/data/herbs.js'

const route = useRoute()

const herb = computed(() => {
  const id = parseInt(route.params.id)
  return herbsData.find(h => h.id === id) || null
})

// 药性颜色
const natureColor = computed(() => {
  if (!herb.value) return ''
  const n = herb.value.nature
  if (n.includes('寒') || n.includes('凉')) return 'text-blue-600'
  if (n.includes('热') || n.includes('温')) return 'text-red-600'
  return 'text-green-600'
})
</script>

<style scoped>
.detail-main {
  padding: 40px;
}

/* 顶部 */
.detail-header {
  display: flex;
  gap: 48px;
  align-items: flex-start;
}

.detail-image {
  flex-shrink: 0;
  position: relative;
}

.detail-image-circle {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid var(--color-gold-light);
  box-shadow: 0 8px 32px rgba(44, 36, 22, 0.12);
}

.detail-image-circle img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.detail-stamp {
  position: absolute;
  bottom: -10px;
  right: -10px;
  width: 54px;
  height: 54px;
  font-size: 1.1rem;
}

.detail-intro {
  flex: 1;
}

/* 信息卡 */
.info-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.info-card {
  background: var(--color-rice);
  border-radius: 10px;
  padding: 14px 12px;
  text-align: center;
}

.info-label {
  display: block;
  font-size: 0.75rem;
  color: var(--color-ink-light);
  margin-bottom: 4px;
}

.info-value {
  font-size: 1.1rem;
  font-weight: 700;
  font-family: 'Noto Serif SC', serif;
  color: var(--color-ink);
}

/* 详情主体 */
.detail-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
}

.detail-section {
  padding: 8px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--color-ink);
  margin-bottom: 14px;
  padding-bottom: 10px;
  border-bottom: 2px solid rgba(184, 150, 62, 0.2);
}

.warning-section .section-title {
  color: var(--color-vermilion);
  border-bottom-color: rgba(194, 53, 49, 0.2);
}

.info-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.info-item {
  display: flex;
  gap: 16px;
  font-size: 0.95rem;
}

.info-item .label {
  color: var(--color-ink-light);
  min-width: 70px;
  flex-shrink: 0;
}

/* 食疗 */
.food-list {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 16px;
}

.food-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 24px;
  font-size: 0.95rem;
  color: var(--color-ink);
  transition: transform 0.3s ease;
}

.food-item:hover {
  transform: translateY(-3px);
}

.food-icon {
  font-size: 1.5rem;
}

@media (max-width: 768px) {
  .detail-main {
    padding: 24px 16px;
  }

  .detail-header {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .detail-image-circle {
    width: 150px;
    height: 150px;
  }

  .info-cards {
    grid-template-columns: repeat(2, 1fr);
  }

  .detail-grid {
    grid-template-columns: 1fr;
  }
}
</style>
