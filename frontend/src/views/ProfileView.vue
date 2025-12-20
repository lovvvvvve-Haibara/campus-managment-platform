<template>
  <main class="page-container">
    <div class="section-card" v-if="user">
      <div class="flex-between">
        <div>
          <p class="eyebrow">个人中心</p>
          <h2>我的活动与资料</h2>
        </div>
        <el-tag type="success" effect="plain">已登录</el-tag>
      </div>
      <el-row :gutter="16">
        <el-col :md="8" :sm="24">
          <div class="profile">
            <el-avatar :size="90" :src="user.avatar" />
            <h3>{{ user.name }}</h3>
            <p class="muted">{{ user.major }}</p>
            <p class="muted">{{ user.email }}</p>
            <el-input v-model="bio" type="textarea" :rows="3" placeholder="更新个人简介" @change="saveProfile" />
            <el-input v-model="major" placeholder="更新专业/部门" @change="saveProfile" />
            <div class="interests">
              <el-tag
                v-for="interest in interestInput"
                :key="interest"
                effect="plain"
                closable
                @close="removeInterest(interest)"
                class="interest"
              >
                {{ interest }}
              </el-tag>
              <el-input
                v-model="newInterest"
                size="small"
                placeholder="添加兴趣标签"
                @keyup.enter="addInterest"
              />
            </div>
          </div>
        </el-col>
        <el-col :md="16" :sm="24">
          <el-tabs>
            <el-tab-pane label="已报名">
              <el-empty description="暂未报名活动" v-if="!registeredList.length" />
              <activity-card v-for="item in registeredList" :key="item.id" :activity="item" :show-actions="false" />
            </el-tab-pane>
            <el-tab-pane label="收藏">
              <el-empty description="暂未收藏活动" v-if="!favoriteList.length" />
              <activity-card v-for="item in favoriteList" :key="item.id" :activity="item" :show-actions="false" />
            </el-tab-pane>
            <el-tab-pane label="历史记录">
              <el-empty description="暂无历史记录" v-if="!historyList.length" />
              <activity-card v-for="item in historyList" :key="item.id" :activity="item" :show-actions="false" />
            </el-tab-pane>
          </el-tabs>
        </el-col>
      </el-row>
    </div>
    <el-empty v-else description="请先登录后查看个人中心">
      <el-button type="primary" @click="$router.push('/login')">去登录</el-button>
    </el-empty>
  </main>
</template>

<script setup>
import ActivityCard from '../components/ActivityCard.vue';
import { useActivityStore } from '../stores/activityStore';
import { computed, ref, watch } from 'vue';

const store = useActivityStore();
const user = computed(() => store.currentUser.value);
const bio = ref(user.value?.bio || '');
const major = ref(user.value?.major || '');
const newInterest = ref('');
const interestInput = ref([...(user.value?.interests || [])]);

const registeredList = computed(() =>
  user.value ? user.value.registrations.map((id) => store.getActivityById(id)).filter(Boolean) : []
);
const favoriteList = computed(() =>
  user.value ? user.value.favorites.map((id) => store.getActivityById(id)).filter(Boolean) : []
);
const historyList = computed(() =>
  user.value ? user.value.history.map((id) => store.getActivityById(id)).filter(Boolean) : []
);

watch(
  () => store.currentUser.value,
  (val) => {
    if (val) {
      bio.value = val.bio || '';
      major.value = val.major || '';
      interestInput.value = [...(val.interests || [])];
    }
  },
  { immediate: true }
);

const saveProfile = () => {
  if (!user.value) return;
  store.updateProfile({ bio: bio.value, major: major.value, interests: interestInput.value });
};

const addInterest = () => {
  if (!newInterest.value.trim()) return;
  interestInput.value.push(newInterest.value.trim());
  newInterest.value = '';
  saveProfile();
};

const removeInterest = (interest) => {
  interestInput.value = interestInput.value.filter((i) => i !== interest);
  saveProfile();
};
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
