<template>
  <main class="page-container">
    <div class="section-card">
      <div class="flex-between">
        <div>
          <p class="eyebrow">个人中心</p>
          <h2>我的活动与资料</h2>
        </div>
        <el-tag type="success" effect="plain">登录已模拟</el-tag>
      </div>
      <el-row :gutter="16">
        <el-col :md="8" :sm="24">
          <div class="profile">
            <el-avatar :size="90" :src="user.avatar" />
            <h3>{{ user.name }}</h3>
            <p class="muted">{{ user.major }}</p>
            <p class="muted">{{ user.email }}</p>
            <el-input
              v-model="user.bio"
              type="textarea"
              :rows="3"
              placeholder="更新个人简介"
              @change="ElMessage.success('个人简介已更新')"
            />
            <el-tag v-for="interest in user.interests" :key="interest" effect="plain" class="interest">
              {{ interest }}
            </el-tag>
          </div>
        </el-col>
        <el-col :md="16" :sm="24">
          <el-tabs>
            <el-tab-pane label="已报名">
              <el-empty description="暂未报名活动" v-if="!registeredList.length" />
              <activity-card
                v-for="item in registeredList"
                :key="item.id"
                :activity="item"
                :show-actions="false"
              />
            </el-tab-pane>
            <el-tab-pane label="收藏">
              <el-empty description="暂未收藏活动" v-if="!favoriteList.length" />
              <activity-card
                v-for="item in favoriteList"
                :key="item.id"
                :activity="item"
                :show-actions="false"
              />
            </el-tab-pane>
            <el-tab-pane label="历史记录">
              <el-empty description="暂无历史记录" v-if="!historyList.length" />
              <activity-card v-for="item in historyList" :key="item.id" :activity="item" :show-actions="false" />
            </el-tab-pane>
          </el-tabs>
        </el-col>
      </el-row>
    </div>
  </main>
</template>

<script setup>
import ActivityCard from '../components/ActivityCard.vue';
import { useActivityStore } from '../stores/activityStore';
import { computed } from 'vue';

const store = useActivityStore();
const user = store.state.user;

const registeredList = computed(() => store.state.registrations.map((id) => store.getActivityById(id)).filter(Boolean));
const favoriteList = computed(() => store.state.favorites.map((id) => store.getActivityById(id)).filter(Boolean));
const historyList = computed(() => store.state.history.map((id) => store.getActivityById(id)).filter(Boolean));
</script>

<style scoped>
.eyebrow {
  color: #6b7280;
  margin: 0;
}

.profile {
  background: #f8fafc;
  padding: 16px;
  border-radius: 12px;
  text-align: center;
}

.muted {
  margin: 4px 0;
  color: #6b7280;
}

.interest {
  margin: 6px 4px 0 0;
}
</style>
