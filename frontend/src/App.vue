<template>
  <el-container class="layout">
    <el-aside width="230px" class="aside">
      <div class="brand">
        <span class="dot"></span>
        <div>
          <div class="title">校园活动管理</div>
          <div class="subtitle">Campus Life Hub</div>
        </div>
      </div>
      <el-menu :default-active="activeMenu" class="menu" router>
        <el-menu-item index="/">
          <el-icon><HomeFilled /></el-icon>
          <span>活动大厅</span>
        </el-menu-item>
        <el-menu-item index="/dashboard">
          <el-icon><DataAnalysis /></el-icon>
          <span>数据看板</span>
        </el-menu-item>
        <el-menu-item index="/publish">
          <el-icon><Plus /></el-icon>
          <span>发布活动</span>
        </el-menu-item>
        <el-menu-item index="/profile">
          <el-icon><User /></el-icon>
          <span>个人中心</span>
        </el-menu-item>
      </el-menu>
      <div class="sidebar-footer">
        <div class="theme-toggle">
          <el-icon><Sunny v-if="theme.theme === 'light'" /><Moon v-else /></el-icon>
          <el-switch
            v-model="isDark"
            active-text="夜间"
            inactive-text="白天"
            @change="onToggleTheme"
          />
        </div>
        <div class="login-box" v-if="!currentUser">
          <el-button type="primary" plain size="small" @click="goLogin">登录 / 注册</el-button>
        </div>
        <div class="user" v-else>
          <el-avatar :size="40" :src="currentUser.avatar" />
          <div class="info">
            <div class="name">{{ currentUser.name }}</div>
            <div class="email">{{ currentUser.email }}</div>
          </div>
          <el-button text size="small" type="danger" @click="logoutUser">退出</el-button>
        </div>
      </div>
    </el-aside>

    <el-container>
      <el-header class="header">
        <div class="breadcrumb">
          <el-breadcrumb separator="/">
            <el-breadcrumb-item>校园活动平台</el-breadcrumb-item>
            <el-breadcrumb-item>{{ breadcrumb }}</el-breadcrumb-item>
          </el-breadcrumb>
        </div>
        <div class="actions">
          <el-input v-model="globalSearch" placeholder="搜索活动" clearable class="search">
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>
          <el-button type="primary" @click="goPublish">
            <el-icon><Plus /></el-icon>
            发布活动
          </el-button>
        </div>
      </el-header>
      <router-view v-slot="{ Component, route }">
        <component :is="Component" v-bind="route.name === 'home' ? { globalKeyword: globalSearch } : {}" />
      </router-view>
    </el-container>
  </el-container>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { DataAnalysis, HomeFilled, Moon, Plus, Search, Sunny, User } from '@element-plus/icons-vue';
import { useActivityStore } from './stores/activityStore';
import { useTheme } from './composables/useTheme';

const route = useRoute();
const router = useRouter();
const store = useActivityStore();
const theme = useTheme();
const globalSearch = ref('');
const isDark = computed({
  get: () => theme.theme.value === 'dark',
  set: (val) => {
    theme.theme.value = val ? 'dark' : 'light';
  },
});

const currentUser = computed(() => store.currentUser.value);
const activeMenu = computed(() => (route.path.startsWith('/activity') ? '/' : route.path));
const breadcrumb = computed(() => {
  if (route.path.startsWith('/activity')) return '活动详情';
  if (route.path === '/publish') return '发布活动';
  if (route.path === '/profile') return '个人中心';
  if (route.path === '/dashboard') return '数据看板';
  if (route.path === '/login') return '登录 / 注册';
  return '活动大厅';
});

const onToggleTheme = () => theme.toggle();
const goPublish = () => router.push('/publish');
const goLogin = () => router.push('/login');
const logoutUser = () => {
  store.logout();
  router.push('/login');
};

watch(
  () => route.path,
  (path) => {
    if (path === '/login') {
      globalSearch.value = '';
    }
  }
);
</script>

<style scoped>
.layout {
  min-height: 100vh;
  background: var(--bg);
}

.aside {
  background: var(--card-bg);
  border-right: 1px solid var(--border);
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.brand {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 12px;
  border-radius: 12px;
  background: linear-gradient(135deg, #4b8bff, #83c5ff);
  color: #fff;
}

.brand .dot {
  width: 12px;
  height: 12px;
  background: #fff;
  border-radius: 50%;
  box-shadow: 0 0 0 6px rgba(255, 255, 255, 0.2);
}

.brand .title {
  font-weight: 700;
}

.brand .subtitle {
  font-size: 12px;
  opacity: 0.9;
}

.menu {
  border: none;
  background: transparent;
}

.sidebar-footer {
  margin-top: auto;
  padding: 10px 12px;
  border-top: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.theme-toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--subtext);
}

.login-box {
  display: flex;
  justify-content: center;
}

.user {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 10px;
  align-items: center;
}

.info {
  line-height: 1.4;
}

.email {
  color: var(--subtext);
  font-size: 12px;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;
  background: var(--card-bg);
  border-bottom: 1px solid var(--border);
  box-shadow: var(--shadow);
}

.actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.search {
  width: 240px;
}
</style>
