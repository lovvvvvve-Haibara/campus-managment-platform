<template>
  <main class="page-container">
    <div class="section-card">
      <div class="flex-between">
        <div>
          <p class="eyebrow">全局概览</p>
          <h2>数据看板</h2>
        </div>
        <el-tag type="success" effect="plain">实时统计</el-tag>
      </div>
      <el-row :gutter="12" class="metric-row">
        <el-col :md="6" :sm="12">
          <el-card shadow="hover" class="metric">
            <div class="label">正在进行</div>
            <div class="value">{{ ongoing.length }}</div>
            <p class="desc">当前进行中的活动</p>
          </el-card>
        </el-col>
        <el-col :md="6" :sm="12">
          <el-card shadow="hover" class="metric">
            <div class="label">即将开始</div>
            <div class="value">{{ upcoming.length }}</div>
            <p class="desc">未来7日内的活动</p>
          </el-card>
        </el-col>
        <el-col :md="6" :sm="12">
          <el-card shadow="hover" class="metric">
            <div class="label">累计用户</div>
            <div class="value">{{ users }}</div>
            <p class="desc">平台注册用户数</p>
          </el-card>
        </el-col>
        <el-col :md="6" :sm="12">
          <el-card shadow="hover" class="metric">
            <div class="label">总报名</div>
            <div class="value">{{ totalRegistrations }}</div>
            <p class="desc">全站报名次数</p>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <div class="grid">
      <stats-panel />
      <div class="section-card">
        <div class="flex-between">
          <h3>正在进行的活动</h3>
          <el-tag type="warning" effect="plain">{{ ongoing.length }} 场</el-tag>
        </div>
        <el-table :data="ongoing" v-if="ongoing.length">
          <el-table-column prop="title" label="活动" />
          <el-table-column prop="category" label="类别" width="120" />
          <el-table-column prop="location" label="地点" />
          <el-table-column label="时间" width="200">
            <template #default="{ row }">{{ formatRange(row.start, row.end) }}</template>
          </el-table-column>
          <el-table-column label="人数" width="120">
            <template #default="{ row }">{{ row.registered }} / {{ row.capacity }}</template>
          </el-table-column>
        </el-table>
        <el-empty v-else description="暂时没有进行中的活动" />
      </div>
    </div>
  </main>
</template>

<script setup>
import dayjs from 'dayjs';
import StatsPanel from '../components/StatsPanel.vue';
import { useActivityStore } from '../stores/activityStore';
import { computed } from 'vue';

const store = useActivityStore();
const ongoing = computed(() => store.ongoingActivities.value);
const upcoming = computed(() =>
  store.upcomingActivities.value.filter((item) =>
    dayjs(item.start).isBefore(dayjs().add(7, 'day'))
  )
);
const users = computed(() => store.state.users.length);
const totalRegistrations = computed(() =>
  store.state.users.reduce((sum, u) => sum + u.registrations.length, 0)
);

const formatRange = (start, end) =>
  `${dayjs(start).format('MM-DD HH:mm')} - ${dayjs(end).format('HH:mm')}`;
</script>

<style scoped>
.eyebrow {
  margin: 0;
  color: var(--subtext);
}

.metric-row {
  margin-top: 12px;
}

.metric {
  text-align: left;
}

.label {
  color: var(--subtext);
}

.value {
  font-size: 28px;
  font-weight: 700;
}

.desc {
  margin: 4px 0 0;
  color: var(--subtext);
}

.grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 14px;
}

@media (max-width: 1100px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
