<template>
  <footer class="footer-wrapper">
    <div class="max-w-7xl mx-auto px-4">
      <!-- 顶部装饰线 -->
      <div class="divider-herb mb-8">
        <span class="icon">◆</span>
      </div>

      <div class="footer-grid">
        <!-- 左侧 -->
        <div class="footer-brand">
          <div class="flex items-center gap-3 mb-4">
            <span class="text-3xl">🌿</span>
            <div>
              <h3 class="font-serif text-xl font-bold text-ink m-0">神农百草</h3>
              <p class="text-xs text-ink-light m-0 tracking-wider">Shennong Herbal</p>
            </div>
          </div>
          <p class="text-sm text-ink-light leading-relaxed">
            以神农尝百草为文化内核<br />
            打造集科普、互动、文化传承于一体的数字中药园
          </p>
        </div>

        <!-- 中间导航 -->
        <div class="footer-nav">
          <h4 class="font-serif text-base font-bold text-ink mb-4">探索</h4>
          <router-link to="/herbarium">本草图鉴</router-link>
          <router-link to="/planting">虚拟种植</router-link>
          <router-link to="/food-therapy">药食同源</router-link>
          <router-link to="/stats">图鉴统计</router-link>
        </div>

        <!-- 右侧 -->
        <div class="footer-about">
          <h4 class="font-serif text-base font-bold text-ink mb-4">关于</h4>
          <router-link to="/about">项目简介</router-link>
          <a href="#" @click.prevent>中医药文化</a>
          <a href="#" @click.prevent>数据来源</a>
          <a href="#" @click.prevent>联系我们</a>
        </div>
      </div>

      <!-- 底部版权 -->
      <div class="footer-bottom mt-10 pt-6 border-t border-gold/20">
        <p class="text-xs text-ink-light text-center">
          © 2026 神农百草 · Shennong Herbal | 传承千年智慧，弘扬中医药文化
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>

<style scoped>
.footer-wrapper {
  background: linear-gradient(to bottom, var(--color-rice-light), #EDE5D5);
  border-top: 1px solid rgba(184, 150, 62, 0.15);
  padding: 40px 0 24px;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr;
  gap: 40px;
}

.footer-nav,
.footer-about {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-nav a,
.footer-about a {
  color: var(--color-ink-light);
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.3s ease, transform 0.3s ease;
}

.footer-nav a:hover,
.footer-about a:hover {
  color: var(--color-vermilion);
  transform: translateX(4px);
}

@media (max-width: 768px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 28px;
    text-align: center;
  }

  .footer-brand {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .footer-nav a:hover,
  .footer-about a:hover {
    transform: none;
  }
}
</style>
