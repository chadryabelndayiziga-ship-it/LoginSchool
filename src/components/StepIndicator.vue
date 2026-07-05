<template>
  <div class="step-indicator">
    <div v-for="i in total" :key="i" class="step" :class="{ active: i <= current, completed: i < current }">
      <span v-if="i < current" class="check">✓</span>
      <span v-else>{{ i }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  current: { type: Number, required: true },
  total: { type: Number, required: true }
})
</script>

<style scoped>
.step-indicator {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-bottom: 30px;
}

.step {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #e0e0e0;
  color: #666;
  font-weight: bold;
  transition: all 0.3s ease;
}

.step.active {
  background: #1a2b4c;
  color: white;
}

.step.completed {
  background: #4caf50;
  color: white;
}

.check {
  font-size: 18px;
}
</style>
