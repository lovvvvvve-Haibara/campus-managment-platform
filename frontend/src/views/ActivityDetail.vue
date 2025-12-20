<template>
  <main class="page-container">
    <el-breadcrumb separator=">">
      <el-breadcrumb-item to="/">首页</el-breadcrumb-item>
      <el-breadcrumb-item>{{ activity?.category }}</el-breadcrumb-item>
      <el-breadcrumb-item>{{ activity?.title }}</el-breadcrumb-item>
    </el-breadcrumb>

    <el-empty v-if="!activity" description="未找到该活动" />
    <template v-else>
      <div class="hero section-card">
        <img :src="activity.cover" class="banner" alt="" />
        <div class="hero-content">
          <div>
            <el-tag type="info">{{ activity.category }}</el-tag>
            <h1>{{ activity.title }}</h1>
            <p class="desc">{{ activity.description }}</p>
            <div class="meta-row">
              <el-tag type="success" effect="plain">地点：{{ activity.location }}</el-tag>
              <el-tag type="warning" effect="plain">开始时间：{{ formatDate(activity.start) }}</el-tag>
              <el-tag effect="plain">组织者：{{ activity.organizer }}</el-tag>
            </div>
            <div class="counter">
              <div>
                <div class="label">倒计时</div>
                <div class="value">{{ countdown }}</div>
              </div>
              <div>
                <div class="label">剩余名额</div>
                <div class="value">{{ remaining }}</div>
              </div>
            </div>
          </div>
          <div class="cta">
            <el-space>
<<<<<<< HEAD
              <el-button type="primary" :disabled="remaining <= 0" @click="handleRegister">
                {{ isRegistered ? '取消报名' : '立即报名' }}
              </el-button>
              <el-button type="warning" plain @click="handleFavorite">
                {{ isFavorite ? '已收藏' : '收藏' }}
              </el-button>
              <el-button plain @click="share">分享</el-button>
              <el-button :type="isReminder ? 'success' : 'info'" plain @click="handleReminder">
=======
              <el-button type="primary" :disabled="remaining <= 0" @click="store.toggleRegistration(activity.id)">
                {{ isRegistered ? '取消报名' : '立即报名' }}
              </el-button>
              <el-button type="warning" plain @click="store.toggleFavorite(activity.id)">
                {{ isFavorite ? '已收藏' : '收藏' }}
              </el-button>
              <el-button plain @click="share">分享</el-button>
              <el-button
                :type="isReminder ? 'success' : 'info'"
                plain
                @click="store.toggleReminder(activity.id)"
              >
>>>>>>> codex/design-campus-activity-management-platform
                {{ isReminder ? '已提醒' : '设置提醒' }}
              </el-button>
            </el-space>
          </div>
        </div>
      </div>

      <section class="detail-grid">
        <div class="section-card">
          <div class="flex-between">
            <h3>活动亮点</h3>
            <el-tag type="danger" effect="plain">互动与反馈</el-tag>
          </div>
          <ul class="bullets">
            <li>支持在线报名与收藏，便于管理个人参与记录。</li>
            <li>提供评论区与点赞功能，鼓励同学们分享心得与建议。</li>
            <li>可设置提醒，并展示活动倒计时，避免错过重要安排。</li>
            <li>配合统计图和推荐算法，帮助发现热门与个性化活动。</li>
          </ul>
          <div class="stats">
            <el-statistic title="点赞" :value="activity.likes" />
            <el-statistic title="已报名" :value="activity.registered" />
            <el-statistic title="容量" :value="activity.capacity" />
          </div>
        </div>
        <comment-list :activity-id="activity.id" />
      </section>
    </template>
  </main>
</template>

<script setup>
<<<<<<< HEAD
import { computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
=======
import { computed } from 'vue';
import { useRoute } from 'vue-router';
>>>>>>> codex/design-campus-activity-management-platform
import dayjs from 'dayjs';
import { ElMessage } from 'element-plus';
import { useActivityStore } from '../stores/activityStore';
import CommentList from '../components/CommentList.vue';

const store = useActivityStore();
const route = useRoute();
<<<<<<< HEAD
const router = useRouter();
=======
>>>>>>> codex/design-campus-activity-management-platform
const activity = computed(() => store.getActivityById(route.params.id));

const remaining = computed(() =>
  activity.value ? activity.value.capacity - activity.value.registered : 0
);
<<<<<<< HEAD
const isFavorite = computed(() =>
  activity.value && store.currentUser.value
    ? store.currentUser.value.favorites.includes(activity.value.id)
    : false
);
const isRegistered = computed(() =>
  activity.value && store.currentUser.value
    ? store.currentUser.value.registrations.includes(activity.value.id)
    : false
);
const isReminder = computed(() =>
  activity.value && store.currentUser.value
    ? store.currentUser.value.reminders.includes(activity.value.id)
    : false
=======
const isFavorite = computed(() => (activity.value ? store.state.favorites.includes(activity.value.id) : false));
const isRegistered = computed(() =>
  activity.value ? store.state.registrations.includes(activity.value.id) : false
);
const isReminder = computed(() =>
  activity.value ? store.state.reminders.includes(activity.value.id) : false
>>>>>>> codex/design-campus-activity-management-platform
);

const countdown = computed(() => {
  if (!activity.value) return '--';
  const diff = dayjs(activity.value.start).diff(dayjs(), 'hour');
  if (diff <= 0) return '进行中或已结束';
  const days = Math.floor(diff / 24);
  const hours = diff % 24;
  return `${days}天 ${hours}小时`;
});

const formatDate = (val) => dayjs(val).format('MM月DD日 HH:mm');

<<<<<<< HEAD
watch(
  () => [store.currentUser.value, activity.value],
  ([user, act]) => {
    if (user && act && !user.history.includes(act.id)) {
      user.history.push(act.id);
      store.updateProfile({ history: user.history });
    }
  },
  { immediate: true, deep: true }
);

const ensureLogin = () => {
  if (!store.currentUser.value) {
    ElMessage.warning('请先登录后再操作');
    router.push({ path: '/login', query: { redirect: route.fullPath } });
    return false;
  }
  return true;
};

const handleRegister = () => {
  if (!ensureLogin()) return;
  store.toggleRegistration(activity.value.id);
};

const handleFavorite = () => {
  if (!ensureLogin()) return;
  store.toggleFavorite(activity.value.id);
};

const handleReminder = () => {
  if (!ensureLogin()) return;
  store.toggleReminder(activity.value.id);
  ElMessage.success(isReminder.value ? '提醒已取消' : '已设置提醒');
};

const share = async () => {
  if (!ensureLogin()) return;
=======
const share = async () => {
>>>>>>> codex/design-campus-activity-management-platform
  const url = window.location.href;
  await navigator.clipboard?.writeText(url);
  ElMessage.success('活动链接已复制，可以分享给同学啦！');
};
</script>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 16px;
  align-items: center;
}

.banner {
  width: 100%;
  border-radius: 16px;
  height: 280px;
  object-fit: cover;
}

.hero-content h1 {
  margin: 10px 0 4px;
}

.desc {
  color: #4b5563;
}

.meta-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin: 10px 0;
}

.counter {
  display: grid;
  grid-template-columns: repeat(2, minmax(160px, 1fr));
  gap: 12px;
}

.label {
  color: #6b7280;
}

.value {
  font-size: 26px;
  font-weight: 700;
  color: #0f172a;
}

.cta {
  margin-top: 6px;
}

.detail-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
}

.bullets {
  line-height: 1.6;
}

.stats {
  display: flex;
  gap: 16px;
  margin-top: 8px;
}

@media (max-width: 1024px) {
  .hero {
    grid-template-columns: 1fr;
  }
  .banner {
    height: 220px;
  }
}
</style>
