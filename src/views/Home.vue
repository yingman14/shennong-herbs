<template>
  <div class="home-page">
    <!-- 英雄区：水墨风全屏背景 -->
    <section class="hero-section">
      <div class="hero-bg">
        <div class="ink-wash"></div>
        <div class="mist-layer"></div>
        <div class="mountain-silhouette"></div>
      </div>

      <div class="hero-content">
        <div class="hero-text animate-fade-in">
          <div class="stamp-seal mb-4">神农</div>
          <h1 class="hero-title font-serif">神农百草</h1>
          <p class="hero-subtitle">数字中药园</p>
          <p class="hero-desc">
            以神农尝百草为文化内核<br />
            传承千年中医药智慧，探索本草纲目的奥秘
          </p>
          <div class="hero-actions">
            <el-button type="primary" size="large" round @click="$router.push('/herbarium')">
              探索图鉴
              <el-icon class="ml-1"><ArrowRight /></el-icon>
            </el-button>
            <el-button size="large" round @click="$router.push('/planting')" class="btn-outline">
              开始种植
              <el-icon class="ml-1"><Sunny /></el-icon>
            </el-button>
          </div>
        </div>

        <!-- 神农像占位 -->
        <div class="hero-figure animate-float">
          <div class="figure-circle">
            <span class="figure-icon">🧑‍🌾</span>
          </div>
        </div>
      </div>

      <!-- 向下滚动指示 -->
      <div class="scroll-indicator">
        <span>向下探索</span>
        <el-icon class="scroll-arrow"><ArrowDown /></el-icon>
      </div>
    </section>

    <!-- 特色介绍区 -->
    <section class="features-section page-container">
      <h2 class="page-title">三大核心体验</h2>
      <p class="page-subtitle">从认知到实践，全方位感受中医药文化魅力</p>

      <div class="features-grid">
        <div
          v-for="(feat, i) in features"
          :key="i"
          class="feature-card ancient-paper"
          :style="{ animationDelay: i * 0.15 + 's' }"
        >
          <div class="feature-icon">{{ feat.icon }}</div>
          <h3 class="font-serif text-xl font-bold text-ink mb-2">{{ feat.title }}</h3>
          <p class="text-sm text-ink-light leading-relaxed">{{ feat.desc }}</p>
        </div>
      </div>
    </section>

    <!-- 精选药材预览 -->
    <section class="featured-herbs page-container">
      <div class="divider-herb">
        <span class="icon">✦</span>
      </div>
      <h2 class="page-title">精选本草</h2>
      <p class="page-subtitle">一花一世界，一叶一菩提</p>

      <div class="featured-grid">
        <HerbCard v-for="herb in featuredHerbs" :key="herb.id" :herb="herb" />
      </div>

      <div class="text-center mt-10">
        <el-button size="large" round @click="$router.push('/herbarium')" class="btn-herb">
          查看全部 35 味药材
          <el-icon class="ml-1"><DArrowRight /></el-icon>
        </el-button>
      </div>
    </section>

    <!-- 文化引言 -->
    <section class="quote-section">
      <div class="quote-content ancient-paper max-w-3xl mx-auto text-center">
        <p class="font-serif text-2xl text-ink leading-relaxed">
          「神农尝百草，一日而遇七十毒，<br />由是医方兴焉。」
        </p>
        <p class="text-sm text-ink-light mt-4">——《淮南子·修务训》</p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ArrowRight, Sunny, ArrowDown, DArrowRight } from '@element-plus/icons-vue'
import HerbCard from '@/components/HerbCard.vue'
import herbsData from '@/data/herbs.js'

const features = [
  {
    icon: '📖',
    title: '本草图鉴',
    desc: '收录35味常见药用植物，从当归到人参，每味药材均有详细的性味归经、功效禁忌与高清图片，仿古籍书页设计，呈现古典之美。'
  },
  {
    icon: '🌱',
    title: '虚拟种植',
    desc: '从播种到采收，完整模拟中药材的生长全过程。通过交互式阶段动画，让你亲身体验"道地药材"的来之不易。'
  },
  {
    icon: '🍲',
    title: '药食同源',
    desc: '精选药膳食谱，展示中医药"药补不如食补"的养生理念。每味药材搭配经典食疗方案，让健康融入日常饮食。'
  }
]

// 精选6味展示
const featuredHerbs = ref(
  herbsData.filter(h => [1, 13, 2, 3, 19, 4].includes(h.id))
)
</script>

<style scoped>
/* ===== 英雄区 ===== */
.hero-section {
  position: relative;
  height: 100vh;
  min-height: 600px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.ink-wash {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 30% 50%, rgba(91, 140, 90, 0.15) 0%, transparent 60%),
    radial-gradient(ellipse at 70% 40%, rgba(184, 150, 62, 0.1) 0%, transparent 50%),
    radial-gradient(ellipse at 50% 80%, rgba(194, 53, 49, 0.06) 0%, transparent 50%);
  animation: inkSpread 2s ease-out forwards;
}

.mist-layer {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 20% 60%, rgba(245, 240, 232, 0.6) 0%, transparent 40%),
    radial-gradient(ellipse at 80% 30%, rgba(245, 240, 232, 0.5) 0%, transparent 35%);
}

.mountain-silhouette {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 200px;
  background: linear-gradient(to top,
    rgba(91, 140, 90, 0.12) 0%,
    rgba(91, 140, 90, 0.06) 40%,
    transparent 100%
  );
  clip-path: polygon(0% 80%, 15% 50%, 30% 70%, 45% 30%, 60% 60%, 75% 35%, 90% 55%, 100% 40%, 100% 100%, 0% 100%);
}

.hero-content {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 60px;
  padding: 20px;
}

.hero-text {
  text-align: center;
  animation: fadeIn 1.2s ease-out;
}

.hero-title {
  font-size: 4rem;
  font-weight: 900;
  color: var(--color-ink);
  letter-spacing: 8px;
  margin: 0;
  line-height: 1.2;
}

.hero-subtitle {
  font-size: 1.4rem;
  color: var(--color-ink-light);
  letter-spacing: 12px;
  margin: 8px 0 20px;
  font-family: 'Noto Serif SC', serif;
}

.hero-desc {
  font-size: 1.05rem;
  color: var(--color-ink-light);
  line-height: 2;
  margin-bottom: 32px;
}

.hero-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-outline {
  border: 2px solid var(--color-bamboo) !important;
  color: var(--color-bamboo) !important;
  background: transparent !important;
}
.btn-outline:hover {
  background: rgba(91, 140, 90, 0.08) !important;
}

.hero-figure {
  flex-shrink: 0;
}

.figure-circle {
  width: 180px;
  height: 180px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(184, 150, 62, 0.15), rgba(91, 140, 90, 0.15));
  border: 3px solid rgba(184, 150, 62, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
}

.figure-icon {
  font-size: 5rem;
  filter: drop-shadow(0 4px 8px rgba(0,0,0,0.1));
}

/* 向下滚动 */
.scroll-indicator {
  position: absolute;
  bottom: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: var(--color-ink-light);
  font-size: 0.8rem;
  animation: float 3s ease-in-out infinite;
  z-index: 1;
}

.scroll-arrow {
  font-size: 1.2rem;
}

/* ===== 特色区 ===== */
.features-section {
  padding-top: 80px;
  padding-bottom: 60px;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-top: 40px;
}

.feature-card {
  padding: 36px 28px;
  text-align: center;
  animation: fadeIn 0.6s ease-out both;
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 16px;
}

/* ===== 精选药材 ===== */
.featured-herbs {
  padding-bottom: 60px;
}

.featured-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

/* ===== 引言区 ===== */
.quote-section {
  padding: 80px 20px;
  background: linear-gradient(to bottom, var(--color-rice), #EDE5D5);
}

.quote-content {
  padding: 48px 32px;
}

/* ===== 响应式 ===== */
@media (max-width: 768px) {
  .hero-content {
    flex-direction: column-reverse;
    gap: 30px;
  }

  .hero-title {
    font-size: 2.5rem;
    letter-spacing: 4px;
  }

  .hero-subtitle {
    font-size: 1.1rem;
    letter-spacing: 6px;
  }

  .figure-circle {
    width: 120px;
    height: 120px;
  }

  .figure-icon {
    font-size: 3.5rem;
  }

  .features-grid,
  .featured-grid {
    grid-template-columns: 1fr;
  }
}
</style>
