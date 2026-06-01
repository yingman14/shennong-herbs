<template>
  <div
    class="herb-card group cursor-pointer"
    @click="$router.push(`/herb/${herb.id}`)"
  >
    <!-- 卡片主体 - 仿古籍书页 -->
    <div class="card-inner ancient-paper">
      <!-- 药材图片圆形剪影 -->
      <div class="card-image-wrapper">
        <div class="image-circle">
          <img :src="herb.image" :alt="herb.name" loading="lazy" />
        </div>
        <!-- 悬停浮现的性味标签 -->
        <div class="taste-tags">
          <span
            v-for="tag in herb.taste"
            :key="tag"
            class="taste-tag"
          >{{ tag }}</span>
        </div>
      </div>

      <!-- 药材信息 -->
      <div class="card-info">
        <h3 class="herb-name font-serif">{{ herb.name }}</h3>
        <p class="herb-latin text-xs">{{ herb.latinName }}</p>

        <div class="herb-meta">
          <el-tag
            :type="natureType(herb.nature)"
            size="small"
            effect="plain"
            round
          >
            {{ herb.nature }}性
          </el-tag>
          <span class="herb-category text-xs">{{ herb.category }}</span>
        </div>

        <p class="herb-desc text-xs line-clamp-2">{{ herb.description }}</p>
      </div>

      <!-- 底部经络标签 -->
      <div class="card-footer">
        <span
          v-for="m in herb.meridian.slice(0, 3)"
          :key="m"
          class="meridian-badge"
        >归{{ m }}经</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  herb: {
    type: Object,
    required: true
  }
})

// 根据药性返回标签类型
const natureType = (nature) => {
  if (nature.includes('寒') || nature.includes('凉')) return 'info'
  if (nature.includes('热') || nature.includes('温')) return 'danger'
  return 'success'
}
</script>

<style scoped>
.herb-card {
  transition: transform 0.3s ease;
}

.card-inner {
  padding: 20px;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.card-inner:hover {
  box-shadow: 0 16px 48px rgba(44, 36, 22, 0.15);
}

.card-image-wrapper {
  position: relative;
  margin-bottom: 16px;
}

.image-circle {
  width: 110px;
  height: 110px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid var(--color-gold-light);
  transition: all 0.4s ease;
}

.group:hover .image-circle {
  border-color: var(--color-gold);
  box-shadow: 0 0 24px rgba(184, 150, 62, 0.3);
}

.image-circle img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.group:hover .image-circle img {
  transform: scale(1.1);
}

/* 悬停浮现性味标签 */
.taste-tags {
  position: absolute;
  top: -6px;
  left: 50%;
  transform: translateX(-50%) translateY(8px);
  display: flex;
  gap: 6px;
  opacity: 0;
  transition: all 0.4s ease;
}

.group:hover .taste-tags {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

.taste-tag {
  background: var(--color-vermilion);
  color: white;
  font-size: 0.7rem;
  padding: 3px 10px;
  border-radius: 20px;
  font-family: 'Noto Serif SC', serif;
  font-weight: 700;
}

.card-info {
  text-align: center;
}

.herb-name {
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--color-ink);
  margin: 0 0 4px;
}

.herb-latin {
  color: var(--color-ink-light);
  font-style: italic;
  margin-bottom: 10px;
}

.herb-meta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-bottom: 10px;
}

.herb-category {
  color: var(--color-gold-dark);
  font-weight: 500;
}

.herb-desc {
  color: var(--color-ink-light);
  line-height: 1.6;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-footer {
  display: flex;
  gap: 6px;
  margin-top: auto;
  padding-top: 12px;
  flex-wrap: wrap;
  justify-content: center;
}

.meridian-badge {
  font-size: 0.65rem;
  color: var(--color-bamboo);
  background: rgba(91, 140, 90, 0.08);
  padding: 2px 8px;
  border-radius: 4px;
  font-family: 'Noto Serif SC', serif;
}
</style>
