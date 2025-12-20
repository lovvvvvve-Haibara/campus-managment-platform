<template>
  <el-card class="activity-card" shadow="hover" :body-style="{ padding: compact ? '12px' : '16px' }">
    <div class="card-grid">
      <img :src="activity.cover" alt="" class="cover" />
      <div class="content">
        <div class="flex-between">
          <div>
            <el-tag size="small" type="info">{{ activity.category }}</el-tag>
            <h3 class="title">{{ activity.title }}</h3>
            <div class="meta">
              <el-icon><Calendar /></el-icon>
              <span>{{ formatRange(activity.start, activity.end) }}</span>
            </div>
            <div class="meta">
              <el-icon><Location /></el-icon>
              <span>{{ activity.location }}</span>
            </div>
          </div>
          <el-statistic
            :value="activity.capacity - activity.registered"
            title="剩余名额"
            suffix="/"
            :value-style="{ color: remainingSeats > 0 ? '#1677ff' : '#f56c6c' }"
          >
            <template #suffix>
              <span class="capacity"> {{ activity.capacity }} </span>
            </template>
          </el-statistic>
        </div>

        <div class="tags">
          <el-tag v-for="tag in activity.tags" :key="tag" size="small" effect="plain">{{ tag }}</el-tag>
        </div>

        <div class="actions" v-if="showActions">
          <div class="left">
            <el-button size="small" :type="isRegistered ? 'success' : 'primary'" plain @click="toggleRegistration">
              <el-icon><CircleCheck /></el-icon>
              {{ isRegistered ? '已报名' : '报名参加' }}
            </el-button>
            <el-button size="small" plain :type="isFavorite ? 'warning' : 'info'" @click="toggleFavorite">
              <el-icon><Star /></el-icon>
              {{ isFavorite ? '已收藏' : '收藏' }}
            </el-button>
            <el-button size="small" text type="primary" @click="like">
              <el-icon><Pointer /></el-icon>
              点赞 {{ activity.likes }}
            </el-button>
          </div>
          <div class="right">
            <el-button size="small" type="primary" link :href="`/activity/${activity.id}`">查看详情</el-button>
          </div>
        </div>
      </div>
    </div>
  </el-card>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import dayjs from 'dayjs';
import { Calendar, CircleCheck, Location, Star, Pointer } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';
import { useActivityStore } from '../stores/activityStore';

const props = defineProps({
  activity: { type: Object, required: true },
  showActions: { type: Boolean, default: true },
  compact: { type: Boolean, default: false },
});

const store = useActivityStore();
const router = useRouter();

const isFavorite = computed(() =>
  store.currentUser.value ? store.currentUser.value.favorites.includes(props.activity.id) : false
);
const isRegistered = computed(() =>
  store.currentUser.value ? store.currentUser.value.registrations.includes(props.activity.id) : false
);
const remainingSeats = computed(() => props.activity.capacity - props.activity.registered);

const formatRange = (start, end) => `${dayjs(start).format('MM月DD日 HH:mm')} - ${dayjs(end).format('HH:mm')}`;

const ensureLogin = () => {
  if (!store.currentUser.value) {
    ElMessage.warning('请先登录后再操作');
    router.push({ path: '/login', query: { redirect: `/activity/${props.activity.id}` } });
    return false;
  }
  return true;
};

const toggleFavorite = () => {
  if (!ensureLogin()) return;
  store.toggleFavorite(props.activity.id);
};
const toggleRegistration = () => {
  if (!ensureLogin()) return;
  store.toggleRegistration(props.activity.id);
};
const like = () => store.addLike(props.activity.id);
</script>

<style scoped>
.activity-card {
  border: none;
}

.card-grid {
  display: grid;
  grid-template-columns: 210px 1fr;
  gap: 12px;
}

.cover {
  width: 100%;
  height: 160px;
  object-fit: cover;
  border-radius: 12px;
}

.title {
  margin: 6px 0 2px;
}

.meta {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #6b7280;
  font-size: 14px;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 8px 0 4px;
}

.actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.left {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.right a {
  font-weight: 600;
}

.capacity {
  color: #a0aec0;
  margin-left: 4px;
}

@media (max-width: 900px) {
  .card-grid {
    grid-template-columns: 1fr;
  }
}
</style>
