<template>
  <view class="page page-no-tabbar platform-intro-page">
    <view class="hero-section">
      <view class="hero-icon">🏮</view>
      <text class="hero-title">掌灯私宴</text>
      <text class="hero-subtitle">为失业厨师和服务员提供上门私宴服务平台</text>
    </view>

    <view class="container">
      <view class="section">
        <text class="section-title">平台简介</text>
        <text class="section-text">
          掌灯私宴是一个专注于上门私宴服务的平台,致力于为失业厨师和服务员提供灵活的就业机会,同时为客户提供高品质的私宴服务体验。
        </text>
      </view>

      <view class="section">
        <text class="section-title">核心优势</text>
        <view class="advantage-grid">
          <view class="advantage-card">
            <view class="advantage-icon">💼</view>
            <text class="advantage-title">灵活就业</text>
            <text class="advantage-desc">自主选择接单时间,工作生活两不误</text>
          </view>
          <view class="advantage-card">
            <view class="advantage-icon">💰</view>
            <text class="advantage-title">收入稳定</text>
            <text class="advantage-desc">平台稳定派单,按单结算,多劳多得</text>
          </view>
          <view class="advantage-card">
            <view class="advantage-icon">🛡️</view>
            <text class="advantage-title">平台保障</text>
            <text class="advantage-desc">食材全包,保险齐全,权益有保障</text>
          </view>
          <view class="advantage-card">
            <view class="advantage-icon">📈</view>
            <text class="advantage-title">成长体系</text>
            <text class="advantage-desc">等级制度,邀请奖励,持续成长</text>
          </view>
        </view>
      </view>

      <view class="section">
        <text class="section-title">服务流程</text>
        <view class="flow-steps">
          <view class="flow-step">
            <view class="step-number">1</view>
            <view class="step-content">
              <text class="step-title">注册入驻</text>
              <text class="step-desc">完成实名认证和资料填写</text>
            </view>
          </view>
          <view class="flow-step">
            <view class="step-number">2</view>
            <view class="step-content">
              <text class="step-title">接单服务</text>
              <text class="step-desc">选择订单,上门提供服务</text>
            </view>
          </view>
          <view class="flow-step">
            <view class="step-number">3</view>
            <view class="step-content">
              <text class="step-title">获得收益</text>
              <text class="step-desc">完成服务,获得报酬</text>
            </view>
          </view>
          <view class="flow-step">
            <view class="step-number">4</view>
            <view class="step-content">
              <text class="step-title">提升等级</text>
              <text class="step-desc">积累评价,提升等级,解锁更多订单</text>
            </view>
          </view>
        </view>
      </view>

      <view class="section">
        <text class="section-title">联系我们</text>
        <view class="contact-card">
          <view class="contact-item">
            <text class="contact-icon">📞</text>
            <text class="contact-label">客服电话:</text>
            <text class="contact-value">400-123-4567</text>
          </view>
          <view class="contact-item">
            <text class="contact-icon">📧</text>
            <text class="contact-label">客服邮箱:</text>
            <text class="contact-value">service@zdsy.com</text>
          </view>
          <view class="contact-item">
            <text class="contact-icon">⏰</text>
            <text class="contact-label">服务时间:</text>
            <text class="contact-value">9:00-21:00</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts"></script>

<style scoped>
.platform-intro-page {
  background-color: var(--bg-page);
}

.hero-section {
  background: linear-gradient(135deg, var(--primary-color), var(--primary-light));
  padding: var(--spacing-3xl) var(--spacing-lg);
  text-align: center;
  color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hero-icon {
  font-size: 128rpx;
  margin-bottom: var(--spacing-lg);
}

.hero-title {
  font-size: var(--font-3xl);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-md);
}

.hero-subtitle {
  font-size: var(--font-lg);
  opacity: 0.95;
}

.section {
  margin-bottom: var(--spacing-3xl);
}

.section-title {
  font-size: var(--font-xl);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
  margin-bottom: var(--spacing-lg);
  display: block;
}

.section-text {
  font-size: var(--font-base);
  color: var(--text-secondary);
  line-height: var(--line-height-relaxed);
  display: block;
}

.advantage-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-lg);
}

.advantage-card {
  background-color: var(--bg-card);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  text-align: center;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.advantage-icon {
  font-size: 80rpx;
  margin-bottom: var(--spacing-md);
}

.advantage-title {
  font-size: var(--font-lg);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
  margin-bottom: var(--spacing-sm);
}

.advantage-desc {
  font-size: var(--font-sm);
  color: var(--text-secondary);
  line-height: var(--line-height-relaxed);
}

.flow-steps {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.flow-step {
  display: flex;
  gap: var(--spacing-lg);
  background-color: var(--bg-card);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  box-shadow: var(--shadow-sm);
}

.step-number {
  width: 80rpx;
  height: 80rpx;
  border-radius: var(--radius-full);
  background-color: var(--primary-color);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-xl);
  font-weight: var(--font-bold);
  flex-shrink: 0;
}

.step-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.step-title {
  font-size: var(--font-lg);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
  margin-bottom: var(--spacing-xs);
}

.step-desc {
  font-size: var(--font-base);
  color: var(--text-secondary);
  line-height: var(--line-height-relaxed);
}

.contact-card {
  background-color: var(--bg-card);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  box-shadow: var(--shadow-sm);
}

.contact-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-md) 0;
  border-bottom: 2rpx solid var(--border-light);
}

.contact-item:last-child {
  border-bottom: none;
}

.contact-icon {
  font-size: 40rpx;
}

.contact-label {
  font-size: var(--font-base);
  color: var(--text-secondary);
  min-width: 160rpx;
}

.contact-value {
  font-size: var(--font-base);
  color: var(--text-primary);
  font-weight: var(--font-medium);
}
</style>
