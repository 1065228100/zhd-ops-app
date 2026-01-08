<template>
  <text class="status-badge" :class="`badge-${badgeType}`">
    {{ statusText }}
  </text>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { getOrderStatusText, getOrderStatusColor } from '@/utils/order-helpers'
import type { OrderStatus } from '@/types/order'

interface Props {
  status: OrderStatus
}

const props = defineProps<Props>()

const statusText = computed(() => getOrderStatusText(props.status))
const badgeType = computed(() => getOrderStatusColor(props.status))
</script>

<style scoped lang="scss">
.status-badge {
  display: inline-flex;
  align-items: center;
  padding: 8rpx 24rpx;
  font-size: 24rpx;
  font-weight: 500;
  line-height: 1;
  border-radius: 48rpx;
  white-space: nowrap;
}

.badge-primary {
  background-color: rgba(58, 54, 48, 0.1);
  color: #3a3630;
}

.badge-success {
  background-color: rgba(115, 139, 112, 0.15);
  color: #738b70;
}

.badge-warning {
  background-color: rgba(212, 185, 140, 0.15);
  color: #d4b98c;
}

.badge-danger {
  background-color: rgba(148, 106, 106, 0.15);
  color: #946a6a;
}

.badge-info {
  background-color: rgba(139, 125, 107, 0.15);
  color: #8b7d6b;
}
</style>
