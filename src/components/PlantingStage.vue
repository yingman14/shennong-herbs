<template>
  <div class="planting-stage-container">
    <!-- 阶段进度条 -->
    <div class="stage-progress">
      <div class="progress-track">
        <div
          class="progress-fill"
          :style="{ width: progressPercent + '%' }"
        ></div>
        <div
          v-for="(stage, index) in stages"
          :key="index"
          class="stage-dot"
          :class="{
            active: index <= currentStageIndex,
            current: index === currentStageIndex
          }"
          :style="{ left: (index / (stages.length - 1)) * 100 + '%' }"
        >
          <div class="dot-inner">
            <span v-if="index < currentStageIndex">✓</span>
            <span v-else-if="index === currentStageIndex" class="dot-leaf">🌱</span>
            <span v-else>{{ index + 1 }}</span>
          </div>
          <span class="dot-label">{{ stage }}</span>
        </div>
      </div>
    </div>

    <!-- 当前阶段动画展示 -->
    <div class="stage-display">
      <div class="stage-animation" :key="currentStageIndex">
        <!-- 播种 -->
        <div v-if="currentStageIndex === 0" class="anim-seed">
          <div class="soil"></div>
          <div class="seed">🌰</div>
        </div>
        <!-- 发芽/育苗 -->
        <div v-else-if="currentStageIndex === 1" class="anim-sprout">
          <div class="soil"></div>
          <div class="sprout-stem"></div>
          <div class="sprout-leaf">🌱</div>
        </div>
        <!-- 生长/田间管理 -->
        <div v-else-if="currentStageIndex < stages.length - 1" class="anim-growing">
          <div class="soil"></div>
          <div class="plant-stem"></div>
          <div class="plant-leaves">
            <span class="leaf l1">🍃</span>
            <span class="leaf l2">🍃</span>
            <span class="leaf l3">🌿</span>
          </div>
        </div>
        <!-- 采收 -->
        <div v-else class="anim-harvest">
          <div class="soil"></div>
          <div class="mature-plant">🌾</div>
          <div class="harvest-sparkle">✨</div>
        </div>
      </div>
    </div>

    <!-- 操作按钮 -->
    <div class="stage-actions">
      <el-button
        v-if="currentStageIndex < stages.length - 1"
        type="primary"
        size="large"
        @click="nextStage"
        :icon="CaretRight"
        :loading="isAnimating"
      >
        {{ isAnimating ? '生长中...' : '进入下一阶段' }}
      </el-button>
      <el-button
        v-else
        type="success"
        size="large"
        @click="resetPlanting"
        :icon="Refresh"
      >
        重新种植
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { CaretRight, Refresh } from '@element-plus/icons-vue'

const props = defineProps({
  stages: {
    type: Array,
    required: true,
    default: () => ['播种', '育苗', '移栽', '田间管理', '采收加工']
  },
  saveKey: {
    type: String,
    default: 'planting-progress'
  }
})

const emit = defineEmits(['stage-change', 'complete'])

const currentStageIndex = ref(0)
const isAnimating = ref(false)

const progressPercent = computed(() => {
  return (currentStageIndex.value / (props.stages.length - 1)) * 100
})

// 从 localStorage 加载进度
onMounted(() => {
  const saved = localStorage.getItem(props.saveKey)
  if (saved !== null) {
    const idx = parseInt(saved)
    if (idx >= 0 && idx < props.stages.length) {
      currentStageIndex.value = idx
    }
  }
})

const saveProgress = () => {
  localStorage.setItem(props.saveKey, currentStageIndex.value.toString())
}

const nextStage = () => {
  if (isAnimating.value) return
  isAnimating.value = true

  setTimeout(() => {
    currentStageIndex.value++
    isAnimating.value = false
    saveProgress()
    emit('stage-change', currentStageIndex.value)

    if (currentStageIndex.value === props.stages.length - 1) {
      emit('complete')
    }
  }, 1500)
}

const resetPlanting = () => {
  currentStageIndex.value = 0
  saveProgress()
  emit('stage-change', 0)
}
</script>

<style scoped>
.planting-stage-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

/* 进度条 */
.stage-progress {
  margin-bottom: 48px;
}

.progress-track {
  position: relative;
  height: 4px;
  background: #E8E0D0;
  border-radius: 2px;
  margin: 0 24px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(to right, var(--color-bamboo), var(--color-gold));
  border-radius: 2px;
  transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.stage-dot {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.dot-inner {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: white;
  border: 2px solid #D4C4A8;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  color: var(--color-ink-light);
  transition: all 0.4s ease;
}

.stage-dot.active .dot-inner {
  background: var(--color-bamboo);
  border-color: var(--color-bamboo);
  color: white;
}

.stage-dot.current .dot-inner {
  background: var(--color-gold);
  border-color: var(--color-gold);
  color: white;
  box-shadow: 0 0 16px rgba(184, 150, 62, 0.4);
  animation: pulse 1.5s ease-in-out infinite;
}

.dot-label {
  display: block;
  margin-top: 8px;
  font-size: 0.7rem;
  color: var(--color-ink-light);
  white-space: nowrap;
  font-family: 'Noto Serif SC', serif;
}

.dot-leaf {
  font-size: 1rem;
}

/* 阶段动画 */
.stage-display {
  height: 200px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  margin-bottom: 32px;
}

.stage-animation {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.soil {
  position: absolute;
  bottom: 0;
  width: 120px;
  height: 30px;
  background: linear-gradient(to bottom, #8B6914, #6B4F12);
  border-radius: 50%;
}

.anim-seed .seed {
  position: absolute;
  bottom: 20px;
  font-size: 2.5rem;
  animation: bounce 1s ease-in-out infinite;
}

.anim-sprout .sprout-stem {
  position: absolute;
  bottom: 25px;
  width: 3px;
  height: 0;
  background: var(--color-bamboo);
  animation: growUp 1s ease-out forwards;
}

.anim-sprout .sprout-leaf {
  position: absolute;
  bottom: 25px;
  font-size: 2rem;
  animation: sproutAppear 1s ease-out forwards;
}

.anim-growing .plant-stem {
  position: absolute;
  bottom: 25px;
  width: 3px;
  height: 80px;
  background: var(--color-bamboo);
}

.plant-leaves .leaf {
  position: absolute;
  font-size: 2rem;
  animation: leafRustle 3s ease-in-out infinite;
}
.leaf.l1 { left: calc(50% - 40px); bottom: 70px; animation-delay: 0s; }
.leaf.l2 { left: calc(50% + 15px); bottom: 50px; animation-delay: 0.5s; }
.leaf.l3 { left: calc(50% - 15px); bottom: 30px; animation-delay: 1s; font-size: 2.5rem; }

.anim-harvest .mature-plant {
  position: absolute;
  bottom: 20px;
  font-size: 3.5rem;
  animation: float 3s ease-in-out infinite;
}

.harvest-sparkle {
  position: absolute;
  top: 30px;
  font-size: 2rem;
  animation: sparkle 0.6s ease-in-out infinite;
}

/* 操作按钮 */
.stage-actions {
  text-align: center;
}

/* 关键帧 */
@keyframes pulse {
  0%, 100% { box-shadow: 0 0 8px rgba(184, 150, 62, 0.3); }
  50% { box-shadow: 0 0 20px rgba(184, 150, 62, 0.6); }
}

@keyframes growUp {
  from { height: 0; }
  to { height: 70px; }
}

@keyframes sproutAppear {
  0% { opacity: 0; transform: translateY(10px) scale(0); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

@keyframes sparkle {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(1.3); }
}
</style>
