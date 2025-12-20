<template>
  <div class="section-card">
    <div class="flex-between">
      <div>
        <p class="eyebrow">活动日历与提醒</p>
        <h3>一览近期安排</h3>
      </div>
      <el-tag type="primary" effect="plain">提醒数量：{{ reminders.length }}</el-tag>
    </div>
    <el-calendar v-model="currentDate">
      <template #date-cell="{ data }">
        <div class="cell">
          <span class="day">{{ data.day.split('-').slice(1).join('/') }}</span>
          <span v-if="getEventsByDate(data.day).length" class="dot"></span>
        </div>
      </template>
    </el-calendar>
    <div class="reminder-list">
      <div class="flex-between">
        <h4>已设置提醒</h4>
        <el-tag v-if="!reminderActivities.length" type="info">暂无提醒</el-tag>
      </div>
      <el-timeline v-if="reminderActivities.length">
        <el-timeline-item
          v-for="item in reminderActivities"
          :key="item.id"
          :timestamp="formatDate(item.start)"
          type="primary"
        >
          <div class="flex-between">
            <div>
              <div class="title">{{ item.title }}</div>
              <p class="desc">{{ item.location }}</p>
            </div>
            <el-button size="small" text type="danger" @click="store.toggleReminder(item.id)">取消提醒</el-button>
          </div>
        </el-timeline-item>
      </el-timeline>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import dayjs from 'dayjs';
import { useActivityStore } from '../stores/activityStore';

const store = useActivityStore();
const currentDate = ref(new Date());

<<<<<<< HEAD
const reminders = computed(() => store.currentUser.value?.reminders || []);
=======
const reminders = computed(() => store.state.reminders);
>>>>>>> codex/design-campus-activity-management-platform
const reminderActivities = computed(() =>
  reminders.value
    .map((id) => store.getActivityById(id))
    .filter(Boolean)
    .sort((a, b) => dayjs(a.start).valueOf() - dayjs(b.start).valueOf())
);

const getEventsByDate = (dateString) =>
  store.state.activities.filter((item) => dayjs(item.start).format('YYYY-MM-DD') === dateString);

const formatDate = (val) => dayjs(val).format('MM月DD日 HH:mm');
</script>

<style scoped>
.eyebrow {
  margin: 0;
  font-size: 13px;
  color: #6b7280;
}

.reminder-list {
  margin-top: 12px;
}

.title {
  font-weight: 600;
}

.desc {
  margin: 4px 0 0;
  color: #6b7280;
}

.cell {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.dot {
  width: 8px;
  height: 8px;
  background: #409eff;
  border-radius: 50%;
}
</style>
