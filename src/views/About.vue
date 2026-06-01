<template>
  <div class="about-page page-container">
    <h1 class="page-title">📜 关于神农百草</h1>
    <p class="page-subtitle">传承千年智慧，弘扬中医药文化</p>

    <!-- 项目介绍 -->
    <div class="about-section ancient-paper">
      <div class="about-header">
        <div class="stamp-seal">神农</div>
        <h2 class="font-serif text-2xl font-bold text-ink mt-3">项目简介</h2>
      </div>
      <p class="text-ink-light leading-relaxed text-lg">
        <strong class="text-ink">神农百草 · 数字中药园</strong>是一个以中医药文化为核心的互动式科普平台。
        我们以<strong>神农尝百草</strong>为文化内核，打造了一个集<strong>科普、互动、文化传承</strong>于一体的数字中药园。
      </p>
      <p class="text-ink-light leading-relaxed mt-4">
        项目收录了<strong>35味常见药用植物</strong>，涵盖了补虚、清热、解表、理气等多个功效分类。
        每味药材都配有详细的性味归经、功效主治、使用禁忌等信息，并提供药膳食疗推荐。
        虚拟种植功能让用户亲手体验中药材从播种到采收的全过程，理解"道地药材"的来之不易。
      </p>
    </div>

    <!-- 文化内涵 -->
    <div class="about-section ancient-paper mt-8">
      <h2 class="font-serif text-2xl font-bold text-ink mb-6">🏛️ 文化内涵</h2>

      <div class="culture-grid">
        <div class="culture-item">
          <span class="culture-icon">🌿</span>
          <h3 class="font-serif text-lg font-bold text-ink">神农尝百草</h3>
          <p class="text-sm text-ink-light">
            神农氏是中华民族的祖先之一，传说他亲尝百草以辨别药性，
            一日而遇七十毒，由此开创了中医药的先河。本项目的命名正是对这一伟大精神的致敬。
          </p>
        </div>
        <div class="culture-item">
          <span class="culture-icon">📖</span>
          <h3 class="font-serif text-lg font-bold text-ink">本草纲目</h3>
          <p class="text-sm text-ink-light">
            明代李时珍历时27年编撰的《本草纲目》，收录药物1892种，
            是世界医药学的经典巨著。我们的本草图鉴继承其精神，用数字化方式呈现中药文化。
          </p>
        </div>
        <div class="culture-item">
          <span class="culture-icon">🍲</span>
          <h3 class="font-serif text-lg font-bold text-ink">药食同源</h3>
          <p class="text-sm text-ink-light">
            "五谷为养、五果为助、五畜为益、五菜为充"——《黄帝内经》。
            药食同源理念贯穿整个项目，强调预防重于治疗、食疗优于药疗的养生智慧。
          </p>
        </div>
      </div>
    </div>

    <!-- 技术栈 -->
    <div class="about-section ancient-paper mt-8">
      <h2 class="font-serif text-2xl font-bold text-ink mb-6">🛠️ 技术栈</h2>
      <div class="tech-grid">
        <el-tag v-for="tech in techStack" :key="tech" size="large" effect="plain" round>
          {{ tech }}
        </el-tag>
      </div>
    </div>

    <!-- 团队信息 -->
    <div class="about-section ancient-paper mt-8 text-center">
      <h2 class="font-serif text-2xl font-bold text-ink mb-4">👥 神农组</h2>
      <p class="text-ink-light leading-relaxed">
        我们以神农尝百草为文化内核<br />
        打造了一个集科普、互动、文化传承于一体的数字中药园
      </p>
      <div class="mt-6">
        <el-button type="primary" size="large" round @click="$router.push('/herbarium')">
          开始探索本草世界
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
const techStack = [
  'Vue 3', 'Vite', 'Vue Router',
  'Element Plus', 'Tailwind CSS',
  'ECharts', 'CSS Animation',
  'LocalStorage', 'Vercel 部署'
]
</script>

<style scoped>
.about-section {
  padding: 36px;
}

.about-header {
  text-align: center;
  margin-bottom: 24px;
}

.about-header .stamp-seal {
  margin: 0 auto;
  display: flex;
}

.culture-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.culture-item {
  text-align: center;
  padding: 20px;
}

.culture-icon {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 12px;
}

.tech-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
}

@media (max-width: 768px) {
  .culture-grid {
    grid-template-columns: 1fr;
  }

  .about-section {
    padding: 24px 16px;
  }
}
</style>
