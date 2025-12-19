<template>
  <main class="page-container">
    <search-section @search="handleSearch" @quick-search="handleQuickSearch" />
    <section class="grid">
      <div class="left">
        <div class="section-card">
          <div class="flex-between">
            <h3>推荐活动</h3>
            <el-tag type="success" effect="plain">个性化推荐</el-tag>
          </div>
          <el-row :gutter="16">
            <el-col :md="12" :sm="24" v-for="item in recommended" :key="item.id">
              <activity-card :activity="item" />
            </el-col>
          </el-row>
        </div>

        <div class="section-card">
          <div class="flex-between">
            <h3>搜索结果</h3>
            <el-tag v-if="!filteredActivities.length" type="info" effect="plain">未找到相关活动</el-tag>
          </div>
          <el-space direction="vertical" style="width: 100%">
            <activity-card
              v-for="item in filteredActivities"
              :key="item.id"
              :activity="item"
              :show-actions="true"
            />
          </el-space>
        </div>
      </div>
      <div class="right">
        <div class="section-card">
          <div class="flex-between">
            <h3>近期安排</h3>
            <el-tag effect="plain">报名剩余 {{ upcoming.length }}</el-tag>
          </div>
          <el-timeline>
            <el-timeline-item
              v-for="item in upcoming"
              :key="item.id"
              :timestamp="formatDate(item.start)"
              type="primary"
            >
              <div class="flex-between">
                <div>
                  <strong>{{ item.title }}</strong>
                  <p class="meta">{{ item.location }}</p>
                </div>
                <el-button size="small" text type="primary" :href="`/activity/${item.id}`">详情</el-button>
              </div>
            </el-timeline-item>
          </el-timeline>
        </div>
        <stats-panel />
        <calendar-panel />
      </div>
    </section>
  </main>
</template>

<script setup>
import dayjs from 'dayjs';
import ActivityCard from '../components/ActivityCard.vue';
import SearchSection from '../components/SearchSection.vue';
import StatsPanel from '../components/StatsPanel.vue';
import CalendarPanel from '../components/CalendarPanel.vue';
import { useActivityStore } from '../stores/activityStore';
import { computed, ref, watch } from 'vue';

const props = defineProps({
  globalKeyword: { type: String, default: '' },
});

const store = useActivityStore();
const filters = ref({ keyword: '', category: '' });

const recommended = computed(() => store.recommendedActivities.value);
const upcoming = computed(() => store.upcomingActivities.value.slice(0, 4));
const filteredActivities = computed(() =>
  store.searchActivities(filters.value.keyword, filters.value.category)
);

const handleSearch = (payload) => {
  filters.value = payload;
};

const handleQuickSearch = (keyword) => {
  filters.value = { keyword, category: '' };
};

watch(
  () => props.globalKeyword,
  (val) => {
    if (val) {
      filters.value = { keyword: val, category: '' };
    }
  },
  { immediate: true }
);

const formatDate = (val) => dayjs(val).format('MM月DD日 HH:mm');
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 16px;
  margin-top: 16px;
}

.meta {
  color: #6b7280;
  margin: 4px 0 0;
}

@media (max-width: 1100px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
