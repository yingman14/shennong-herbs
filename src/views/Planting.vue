<template>
  <div class="planting-page page-container">
    <h1 class="page-title">🌱 虚拟种植</h1>
    <p class="page-subtitle">从播种到采收，体验中药材的生命之旅</p>

    <!-- 药材选择 -->
    <div class="herb-selector ancient-paper mb-8">
      <h3 class="font-serif text-lg font-bold text-ink mb-4">
        <el-icon><Select /></el-icon>
        选择要种植的药材
      </h3>
      <div class="herb-options">
        <div
          v-for="herb in plantableHerbs"
          :key="herb.id"
          class="herb-option"
          :class="{ active: selectedHerb?.id === herb.id }"
          @click="selectHerb(herb)"
        >
          <div class="option-circle">
            <img :src="herb.image" :alt="herb.name" />
          </div>
          <span class="text-sm font-serif">{{ herb.name }}</span>
        </div>
      </div>
    </div>

    <!-- 种植阶段动画 -->
    <div v-if="selectedHerb" class="planting-area ancient-paper">
      <div class="planting-header">
        <h2 class="font-serif text-2xl font-bold text-ink text-center">
          正在种植：{{ selectedHerb.name }}
        </h2>
        <p class="text-sm text-ink-light text-center mt-1">
          共 {{ selectedHerb.plantingStages.length }} 个阶段
        </p>
      </div>

      <!-- 阶段组件 -->
      <PlantingStage
        :stages="selectedHerb.plantingStages"
        :save-key="'planting-' + selectedHerb.id"
        @stage-change="onStageChange"
        @complete="onComplete"
      />

      <!-- 完成提示 -->
      <div v-if="isComplete" class="complete-notice text-center mt-6">
        <el-alert
          title="🎉 恭喜！"
          type="success"
          :description="`你已经完成了${selectedHerb.name}的全部种植流程，了解了从${selectedHerb.plantingStages[0]}到${selectedHerb.plantingStages[selectedHerb.plantingStages.length - 1]}的全过程。`"
          show-icon
          :closable="false"
        />
        <div class="mt-4">
          <el-button type="primary" round @click="$router.push(`/herb/${selectedHerb.id}`)">
            查看 {{ selectedHerb.name }} 详情
          </el-button>
        </div>
      </div>
    </div>

    <!-- 未选择药材时的提示 -->
    <div v-else class="empty-select ancient-paper text-center py-16">
      <span class="text-6xl block mb-4">🌿</span>
      <p class="text-lg text-ink-light">请先选择一味药材开始种植</p>
    </div>

    <!-- 种植记录 -->
    <div v-if="plantingHistory.length > 0" class="planting-history mt-12">
      <h3 class="font-serif text-xl font-bold text-ink mb-4">📋 种植记录</h3>
      <div class="history-list">
        <div
          v-for="(record, i) in plantingHistory"
          :key="i"
          class="history-item ancient-paper"
        >
          <div class="flex items-center gap-3">
            <div class="history-img">
              <img :src="record.image" :alt="record.name" />
            </div>
            <div>
              <span class="font-serif font-bold text-ink">{{ record.name }}</span>
              <span class="text-xs text-ink-light ml-2">
                {{ record.progress }}/{{ record.totalStages }} 阶段
              </span>
            </div>
          </div>
          <el-progress
            :percentage="Math.round((record.progress / record.totalStages) * 100)"
            :stroke-width="8"
            :color="progressColor"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Select } from '@element-plus/icons-vue'
import PlantingStage from '@/components/PlantingStage.vue'
import herbsData from '@/data/herbs.js'

const selectedHerb = ref(null)
const isComplete = ref(false)
const plantingHistory = ref([])

// 可种植药材（有种植阶段的）
const plantableHerbs = computed(() => {
  return herbsData.filter(h => h.plantingStages && h.plantingStages.length >= 3).slice(0, 12)
})

const progressColor = computed(() => {
  return [
    { color: '#5B8C5A', percentage: 100 }
  ]
})

const selectHerb = (herb) => {
  selectedHerb.value = herb
  isComplete.value = false
}

const onStageChange = (stageIndex) => {
  isComplete.value = false
  updateHistory()
}

const onComplete = () => {
  isComplete.value = true
  updateHistory()
}

const updateHistory = () => {
  if (!selectedHerb.value) return

  const savedKey = 'planting-' + selectedHerb.value.id
  const saved = localStorage.getItem(savedKey)
  const progress = saved ? parseInt(saved) + 1 : 1

  const existing = plantingHistory.value.find(
    h => h.name === selectedHerb.value.name
  )
  if (existing) {
    existing.progress = Math.max(existing.progress, progress)
  } else {
    plantingHistory.value.unshift({
      name: selectedHerb.value.name,
      image: selectedHerb.value.image,
      progress,
      totalStages: selectedHerb.value.plantingStages.length
    })
  }

  // 最多保留10条
  if (plantingHistory.value.length > 10) {
    plantingHistory.value = plantingHistory.value.slice(0, 10)
  }

  localStorage.setItem('planting-history', JSON.stringify(plantingHistory.value))
}

// 加载历史
onMounted(() => {
  const saved = localStorage.getItem('planting-history')
  if (saved) {
    try {
      plantingHistory.value = JSON.parse(saved)
    } catch (e) {
      // ignore
    }
  }
})
</script>

<style scoped>
.herb-selector {
  padding: 24px;
}

.herb-options {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: center;
}

.herb-option {
  cursor: pointer;
  text-align: center;
  padding: 12px 16px;
  border-radius: 12px;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.herb-option:hover {
  background: rgba(91, 140, 90, 0.06);
}

.herb-option.active {
  border-color: var(--color-bamboo);
  background: rgba(91, 140, 90, 0.08);
}

.option-circle {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 auto 8px;
  border: 2px solid var(--color-gold-light);
}

.option-circle img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.planting-area {
  padding: 32px 24px;
}

.planting-header {
  margin-bottom: 24px;
}

.complete-notice {
  max-width: 500px;
  margin: 0 auto;
}

.empty-select {
  padding: 60px 20px;
}

/* 历史记录 */
.history-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.history-item {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 20px;
}

.history-img {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
}

.history-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
