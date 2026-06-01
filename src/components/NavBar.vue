<template>
  <header class="navbar-wrapper">
    <div class="navbar-inner max-w-7xl mx-auto px-4">
      <!-- Logo -->
      <router-link to="/" class="logo-link flex items-center gap-3 no-underline">
        <div class="logo-icon">
          <span class="text-2xl">🌿</span>
        </div>
        <div class="logo-text hidden sm:block">
          <h1 class="font-serif text-xl font-bold text-ink m-0 leading-tight">神农百草</h1>
          <p class="text-xs text-ink-light m-0 tracking-widest">SHENNONG HERBAL</p>
        </div>
      </router-link>

      <!-- 桌面端导航 -->
      <nav class="desktop-nav hidden md:flex items-center gap-1">
        <el-menu
          mode="horizontal"
          :default-active="activeMenu"
          router
          class="herb-menu"
          background-color="transparent"
          text-color="#5C5240"
          active-text-color="#C23531"
        >
          <el-menu-item index="/">
            <el-icon><HomeFilled /></el-icon>
            <span>首页</span>
          </el-menu-item>
          <el-menu-item index="/herbarium">
            <el-icon><Collection /></el-icon>
            <span>本草图鉴</span>
          </el-menu-item>
          <el-menu-item index="/planting">
            <el-icon><Sunny /></el-icon>
            <span>虚拟种植</span>
          </el-menu-item>
          <el-menu-item index="/food-therapy">
            <el-icon><DishDot /></el-icon>
            <span>药食同源</span>
          </el-menu-item>
          <el-menu-item index="/stats">
            <el-icon><DataAnalysis /></el-icon>
            <span>图鉴统计</span>
          </el-menu-item>
          <el-menu-item index="/about">
            <el-icon><InfoFilled /></el-icon>
            <span>关于</span>
          </el-menu-item>
        </el-menu>
      </nav>

      <!-- 移动端汉堡菜单 -->
      <div class="mobile-menu-btn md:hidden">
        <el-button @click="drawerVisible = true" text>
          <el-icon :size="24"><Menu /></el-icon>
        </el-button>
      </div>
    </div>

    <!-- 移动端抽屉菜单 -->
    <el-drawer
      v-model="drawerVisible"
      direction="rtl"
      size="70%"
      :with-header="false"
      class="mobile-drawer"
    >
      <div class="drawer-content py-8 px-6">
        <div class="drawer-logo text-center mb-8">
          <span class="text-4xl">🌿</span>
          <h2 class="font-serif text-2xl font-bold text-ink mt-2">神农百草</h2>
        </div>
        <div class="drawer-menu flex flex-col gap-2">
          <router-link
            v-for="item in menuItems"
            :key="item.path"
            :to="item.path"
            class="drawer-menu-item"
            @click="drawerVisible = false"
          >
            <el-icon><component :is="item.icon" /></el-icon>
            <span>{{ item.label }}</span>
          </router-link>
        </div>
      </div>
    </el-drawer>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import {
  HomeFilled, Collection, Sunny, DishDot, DataAnalysis, InfoFilled, Menu
} from '@element-plus/icons-vue'

const route = useRoute()
const drawerVisible = ref(false)

const activeMenu = computed(() => {
  const path = route.path
  if (path.startsWith('/herb/')) return '/herbarium'
  return path
})

const menuItems = [
  { path: '/', label: '首页', icon: HomeFilled },
  { path: '/herbarium', label: '本草图鉴', icon: Collection },
  { path: '/planting', label: '虚拟种植', icon: Sunny },
  { path: '/food-therapy', label: '药食同源', icon: DishDot },
  { path: '/stats', label: '图鉴统计', icon: DataAnalysis },
  { path: '/about', label: '关于', icon: InfoFilled },
]
</script>

<style scoped>
.navbar-wrapper {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(245, 240, 232, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(184, 150, 62, 0.15);
}

.navbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}

.logo-link {
  text-decoration: none;
  flex-shrink: 0;
}

.logo-icon {
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, rgba(91, 140, 90, 0.15), rgba(184, 150, 62, 0.15));
  border-radius: 50%;
}

.herb-menu {
  border-bottom: none !important;
}

.herb-menu .el-menu-item {
  font-family: 'Noto Serif SC', serif;
  letter-spacing: 1px;
  font-size: 0.95rem;
}

.drawer-menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px;
  border-radius: 10px;
  color: var(--color-ink);
  text-decoration: none;
  font-size: 1.05rem;
  transition: all 0.3s ease;
  background: var(--color-rice);
}

.drawer-menu-item:hover,
.drawer-menu-item.router-link-active {
  background: linear-gradient(135deg, rgba(91, 140, 90, 0.12), rgba(184, 150, 62, 0.12));
  color: var(--color-vermilion);
  transform: translateX(4px);
}
</style>
