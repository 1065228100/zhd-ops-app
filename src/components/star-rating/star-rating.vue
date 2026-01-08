<template>
  <view class="star-rating">
    <text
      v-for="star in 5"
      :key="star"
      class="star"
      :class="{ active: star <= modelValue, interactive: interactive }"
      @click="handleClick(star)"
    >
      {{ star <= modelValue ? '★' : '☆' }}
    </text>
    <text v-if="showScore" class="score">{{ modelValue.toFixed(1) }}</text>
  </view>
</template>

<script setup lang="ts">
interface Props {
  modelValue?: number
  interactive?: boolean
  showScore?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: 0,
  interactive: false,
  showScore: false
})

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

const handleClick = (star: number) => {
  if (props.interactive) {
    emit('update:modelValue', star)
  }
}
</script>

<style scoped lang="scss">
.star-rating {
  display: inline-flex;
  align-items: center;
  gap: 4rpx;
}

.star {
  font-size: 36rpx;
  color: #ddd;
  transition: all 0.2s;
}

.star.active {
  color: #ffb800;
}

.star.interactive {
  cursor: pointer;
}

.star.interactive:active {
  transform: scale(1.2);
}

.score {
  margin-left: 16rpx;
  font-size: 28rpx;
  color: #999;
}
</style>
