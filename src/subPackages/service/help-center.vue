<template>
  <view class="page-no-tabbar help-center-page">
    <view class="container">
      <view class="search-box">
        <input type="text" class="form-input" v-model="searchQuery" placeholder="搜索问题..." />
      </view>

      <view class="faq-section" v-for="category in filteredFaqs" :key="category.title">
        <text class="category-title">{{ category.title }}</text>
        <view class="faq-list">
          <view
            v-for="(faq, index) in category.items"
            :key="index"
            class="faq-item"
            @click="toggleFaq(category.title + index)"
          >
            <view class="faq-question">
              <text class="faq-icon">❓</text>
              <text class="faq-text">{{ faq.question }}</text>
              <text class="faq-toggle">{{
                expandedFaqs.includes(category.title + index) ? '−' : '+'
              }}</text>
            </view>
            <view v-if="expandedFaqs.includes(category.title + index)" class="faq-answer">
              <text>{{ faq.answer }}</text>
            </view>
          </view>
        </view>
      </view>

      <view v-if="filteredFaqs.length === 0" class="empty">
        <view class="empty-icon">🔍</view>
        <text class="empty-text">未找到相关问题</text>
      </view>

      <view class="contact-section">
        <text class="section-title">仍有疑问?</text>
        <text class="section-desc">联系我们的客服团队,我们将竭诚为您服务</text>
        <button class="btn btn-primary" @click="handleContact">联系客服</button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface FaqItem {
  question: string
  answer: string
}

interface FaqCategory {
  title: string
  items: FaqItem[]
}

const searchQuery = ref('')
const expandedFaqs = ref<string[]>([])

const faqs: FaqCategory[] = [
  {
    title: '入驻相关',
    items: [
      {
        question: '如何注册成为厨师/服务员?',
        answer:
          '点击"服务"Tab进入平台服务,选择"厨师入驻"或"服务员入驻",完成手机号登录、职业选择、实名认证和资料填写即可。'
      },
      {
        question: '实名认证需要多久?',
        answer: '提交实名认证资料后,平台将在1-2个工作日内完成审核,审核结果将通过消息通知您。'
      },
      {
        question: '试菜试岗是必须的吗?',
        answer: '试菜试岗不是必须的,但通过试菜试岗可以提升您的等级分值(最高40分),解锁更多优质订单。'
      }
    ]
  },
  {
    title: '接单相关',
    items: [
      {
        question: '如何接单?',
        answer:
          '在工作台或订单列表中查看待接订单,点击订单查看详情,确认无误后点击"确认接单"即可。注意订单有效期为30分钟。'
      },
      {
        question: '接单后可以取消吗?',
        answer: '接单后如需取消,请及时联系客服说明原因。频繁取消订单会影响您的信用评分和等级。'
      },
      {
        question: '食材由谁提供?',
        answer: '所有食材由平台统一采购配送,您无需垫付采购成本,专注于烹饪和服务即可。'
      }
    ]
  },
  {
    title: '收益相关',
    items: [
      {
        question: '报酬如何结算?',
        answer: '订单完成后,报酬将在T+1个工作日到账至您的钱包余额,可随时申请提现。'
      },
      {
        question: '如何提现?',
        answer:
          '进入"我的"-"我的钱包",点击"提现"按钮,输入提现金额(最低1元),确认后将提现至您的微信零钱。'
      },
      {
        question: '邀请奖励如何获得?',
        answer:
          '在"服务"-"邀请中心"生成您的专属邀请码,邀请同行入驻。被邀请人完成实名认证和入驻审核后,您将获得10元奖励。'
      }
    ]
  },
  {
    title: '等级相关',
    items: [
      {
        question: '等级如何计算?',
        answer:
          '等级分值由5部分组成:资料完善度(10分)+试菜评分(40分)+接单完成率(20分)+客户评价(20分)+邀请成功数(10分),总分100分。'
      },
      {
        question: '等级有什么用?',
        answer:
          '等级越高,可接单区域越大,每月接单上限越高,优先接单权限越高。V5等级可接同城全域订单且无上限。'
      },
      {
        question: '如何提升等级?',
        answer:
          '完善个人资料、参加试菜试岗、保持高完成率、获得好评、邀请同行入驻,都可以提升等级分值。'
      }
    ]
  }
]

const filteredFaqs = computed(() => {
  if (!searchQuery.value) return faqs

  return faqs
    .map((category) => ({
      ...category,
      items: category.items.filter(
        (faq) => faq.question.includes(searchQuery.value) || faq.answer.includes(searchQuery.value)
      )
    }))
    .filter((category) => category.items.length > 0)
})

const toggleFaq = (id: string) => {
  const index = expandedFaqs.value.indexOf(id)
  if (index > -1) {
    expandedFaqs.value.splice(index, 1)
  } else {
    expandedFaqs.value.push(id)
  }
}

const handleContact = () => {
  uni.showToast({
    title: '客服电话: 400-123-4567\n服务时间: 9:00-21:00',
    icon: 'none',
    duration: 3000
  })
}
</script>

<style scoped>
.help-center-page {
  background-color: var(--bg-page);
}

.search-box {
  margin-top: calc(var(--spacing-sm));

  margin-bottom: var(--spacing-2xl);
}

.search-input {
  width: 100%;
  padding: var(--spacing-md) var(--spacing-lg);
  border: 2rpx solid var(--border-color);
  border-radius: var(--radius-full);
  font-size: var(--font-base);
  background-color: var(--bg-card);
  box-sizing: border-box;
}

.search-input:focus {
  outline: none;
  border-color: var(--primary-color);
}

.faq-section {
  margin-bottom: var(--spacing-2xl);
}

.category-title {
  font-size: var(--font-lg);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
  margin-bottom: var(--spacing-lg);
  padding-left: var(--spacing-sm);
  border-left: 8rpx solid var(--primary-color);
  display: block;
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.faq-item {
  background-color: var(--bg-card);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
}

.faq-question {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
}

.faq-icon {
  font-size: 40rpx;
  flex-shrink: 0;
}

.faq-text {
  flex: 1;
  font-size: var(--font-base);
  font-weight: var(--font-medium);
  color: var(--text-primary);
}

.faq-toggle {
  width: 48rpx;
  height: 48rpx;
  border-radius: var(--radius-full);
  background-color: var(--bg-hover);
  display: flex;
  justify-content: center;
  font-size: var(--font-xl);
  color: var(--text-secondary);
  flex-shrink: 0;
  text-align: center;
  line-height: 1;
}

.faq-answer {
  padding: 0 var(--spacing-lg) var(--spacing-lg);
  margin-left: calc(var(--spacing-lg) + 40rpx + var(--spacing-md));
  margin-right: var(--spacing-lg);
  border-top: 2rpx solid var(--border-light);
  padding-top: var(--spacing-md);
  margin-top: var(--spacing-md);
}

.faq-answer text {
  font-size: var(--font-base);
  color: var(--text-secondary);
  line-height: var(--line-height-relaxed);
}

.empty {
  text-align: center;
  padding: var(--spacing-3xl) 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.empty-icon {
  font-size: 128rpx;
  margin-bottom: var(--spacing-lg);
}

.empty-text {
  font-size: var(--font-base);
  color: var(--text-secondary);
}

.contact-section {
  background-color: var(--bg-card);
  border-radius: var(--radius-lg);
  padding: var(--spacing-2xl);
  text-align: center;
  margin-top: var(--spacing-3xl);
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.section-title {
  font-size: var(--font-xl);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
  margin-bottom: var(--spacing-md);
}

.section-desc {
  font-size: var(--font-base);
  color: var(--text-secondary);
  margin-bottom: var(--spacing-2xl);
  line-height: var(--line-height-relaxed);
}
</style>
