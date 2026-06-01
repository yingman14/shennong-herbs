<template>
  <div class="food-therapy-page page-container">
    <h1 class="page-title">🍲 药食同源</h1>
    <p class="page-subtitle">药补不如食补，让养生融入日常饮食</p>

    <!-- 引言 -->
    <div class="intro-card ancient-paper mb-10">
      <div class="flex items-start gap-6 flex-wrap">
        <div class="intro-icon text-5xl">🥢</div>
        <div>
          <h3 class="font-serif text-xl font-bold text-ink mb-2">什么是"药食同源"？</h3>
          <p class="text-ink-light leading-relaxed">
            "药食同源"是中医药学的重要理念，指许多食物即药物，二者之间没有绝对的分界线。
            早在《黄帝内经》中就有"五谷为养、五果为助、五畜为益、五菜为充"的记载。
            合理运用药食同源食材，可以在日常饮食中达到养生保健的效果。
          </p>
        </div>
      </div>
    </div>

    <!-- 食疗列表 -->
    <div class="food-grid">
      <div
        v-for="herb in foodHerbs"
        :key="herb.id"
        class="food-card ancient-paper"
      >
        <div class="food-card-header">
          <div class="food-herb-img">
            <img :src="herb.image" :alt="herb.name" loading="lazy" />
          </div>
          <div>
            <h3 class="font-serif text-lg font-bold text-ink">{{ herb.name }}</h3>
            <p class="text-xs text-ink-light italic">{{ herb.latinName }}</p>
            <div class="flex gap-2 mt-2">
              <el-tag size="small" effect="plain" round>{{ herb.nature }}性</el-tag>
              <el-tag size="small" effect="plain" round type="info">{{ herb.category }}</el-tag>
            </div>
          </div>
        </div>

        <div class="food-card-body">
          <h4 class="font-serif text-sm font-bold text-ink mb-2">
            <el-icon><DishDot /></el-icon>
            食疗推荐
          </h4>
          <div class="food-recipes">
            <div
              v-for="(recipe, i) in herb.foodTherapy"
              :key="i"
              class="recipe-item"
            >
              <span class="recipe-number">{{ i + 1 }}</span>
              <span class="recipe-name">{{ recipe }}</span>
            </div>
          </div>
        </div>

        <div class="food-card-footer">
          <el-button
            text
            size="small"
            @click="$router.push(`/herb/${herb.id}`)"
          >
            查看详情 →
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { DishDot } from '@element-plus/icons-vue'
import herbsData from '@/data/herbs.js'

// 筛选有食疗方案的药材
const foodHerbs = computed(() => {
  return herbsData.filter(h => h.foodTherapy && h.foodTherapy.length > 0)
})
</script>

<style scoped>
.intro-card {
  padding: 32px;
}

.food-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 24px;
}

.food-card {
  padding: 24px;
  display: flex;
  flex-direction: column;
  transition: all 0.4s ease;
}

.food-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(44, 36, 22, 0.12);
}

.food-card-header {
  display: flex;
  gap: 16px;
  align-items: center;
  margin-bottom: 16px;
}

.food-herb-img {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  border: 2px solid var(--color-gold-light);
}

.food-herb-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.food-card-body {
  flex: 1;
}

.food-recipes {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.recipe-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  background: var(--color-rice);
  border-radius: 8px;
  font-size: 0.9rem;
}

.recipe-number {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--color-bamboo);
  color: white;
  font-size: 0.7rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.recipe-name {
  color: var(--color-ink);
}

.food-card-footer {
  margin-top: 14px;
  text-align: right;
}

@media (max-width: 768px) {
  .food-grid {
    grid-template-columns: 1fr;
  }
}
</style>
