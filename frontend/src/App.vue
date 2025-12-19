<template>
  <el-container class="app-shell">
    <el-header height="64px" class="app-header">
      <div class="brand">
        <span class="dot"></span>
        校园活动管理平台
      </div>
      <el-menu mode="horizontal" :default-active="activeMenu" router>
        <el-menu-item index="/">首页</el-menu-item>
        <el-menu-item index="/publish">发布活动</el-menu-item>
        <el-menu-item index="/profile">个人中心</el-menu-item>
      </el-menu>
      <div class="user-box">
        <el-avatar :size="36" :src="store.state.user.avatar" />
        <span class="user-name">{{ store.state.user.name }}</span>
      </div>
    </el-header>
    <router-view />
  </el-container>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useActivityStore } from './stores/activityStore';

const route = useRoute();
const store = useActivityStore();
const activeMenu = computed(() => (route.path.startsWith('/activity') ? '/' : route.path));
</script>

<style scoped>
.app-shell {
  min-height: 100vh;
  background: #f5f7fb;
}

.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  background: #0f1f3f;
  color: #fff;
  box-shadow: 0 8px 20px rgba(10, 34, 80, 0.35);
}

.brand {
  display: flex;
  align-items: center;
  font-weight: 700;
  font-size: 18px;
  letter-spacing: 0.3px;
}

.brand .dot {
  width: 12px;
  height: 12px;
  background: linear-gradient(135deg, #66b3ff, #a0c5ff);
  border-radius: 50%;
  margin-right: 10px;
  box-shadow: 0 0 0 6px rgba(102, 179, 255, 0.2);
}

.el-menu {
  background: transparent;
  border: none;
  flex: 1;
  margin-left: 32px;
}

.el-menu-item {
  color: #c8d7ff;
}

.el-menu-item.is-active {
  color: #fff;
  background: linear-gradient(135deg, #4b8bff, #78c7ff);
  border-radius: 10px;
}

.user-box {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #c8d7ff;
}

.user-name {
  font-weight: 600;
}
</style>
