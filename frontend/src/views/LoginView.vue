<template>
  <main class="page-container auth">
    <div class="section-card auth-card">
      <el-row :gutter="20">
        <el-col :md="12" :sm="24">
          <div class="hero">
            <h1>欢迎来到校园活动平台</h1>
            <p>注册后即可报名、收藏、发布活动，开启高效的校园组织与参与体验。</p>
            <ul>
              <li>统一账户，管理个人中心与提醒</li>
              <li>在线发布活动，上传海报并设置报名容量</li>
              <li>个性化推荐、数据看板与日历提醒一应俱全</li>
            </ul>
          </div>
        </el-col>
        <el-col :md="12" :sm="24">
          <el-card shadow="hover">
            <el-tabs v-model="mode">
              <el-tab-pane label="登录" name="login">
                <el-form :model="loginForm" :rules="rules" ref="loginRef" label-position="top">
                  <el-form-item label="邮箱" prop="email">
                    <el-input v-model="loginForm.email" autocomplete="email" />
                  </el-form-item>
                  <el-form-item label="密码" prop="password">
                    <el-input v-model="loginForm.password" show-password autocomplete="current-password" />
                  </el-form-item>
                  <el-button type="primary" block @click="handleLogin">登录</el-button>
                </el-form>
              </el-tab-pane>
              <el-tab-pane label="注册新账号" name="register">
                <el-form :model="registerForm" :rules="registerRules" ref="registerRef" label-position="top">
                  <el-form-item label="姓名" prop="name">
                    <el-input v-model="registerForm.name" />
                  </el-form-item>
                  <el-form-item label="邮箱" prop="email">
                    <el-input v-model="registerForm.email" autocomplete="email" />
                  </el-form-item>
                  <el-form-item label="密码" prop="password">
                    <el-input v-model="registerForm.password" show-password autocomplete="new-password" />
                  </el-form-item>
                  <el-form-item label="专业/部门" prop="major">
                    <el-input v-model="registerForm.major" />
                  </el-form-item>
                  <el-button type="success" block @click="handleRegister">立即注册</el-button>
                </el-form>
              </el-tab-pane>
            </el-tabs>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </main>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { ElMessage } from 'element-plus';
import { useActivityStore } from '../stores/activityStore';

const store = useActivityStore();
const router = useRouter();
const route = useRoute();
const mode = ref('login');

const loginRef = ref();
const registerRef = ref();

const loginForm = reactive({
  email: '',
  password: '',
});

const registerForm = reactive({
  name: '',
  email: '',
  password: '',
  major: '',
});

const rules = {
  email: [{ required: true, message: '请输入邮箱', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
};

const registerRules = {
  ...rules,
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  major: [{ required: true, message: '请输入专业或部门', trigger: 'blur' }],
};

const redirectAfter = () => {
  const redirect = route.query.redirect || '/';
  router.push(redirect);
};

const handleLogin = () => {
  loginRef.value.validate((valid) => {
    if (!valid) return;
    try {
      store.login(loginForm.email, loginForm.password);
      ElMessage.success('登录成功');
      redirectAfter();
    } catch (error) {
      ElMessage.error(error.message || '登录失败');
    }
  });
};

const handleRegister = () => {
  registerRef.value.validate((valid) => {
    if (!valid) return;
    try {
      store.registerUser(registerForm);
      ElMessage.success('注册成功，已自动登录');
      redirectAfter();
    } catch (error) {
      ElMessage.error(error.message || '注册失败');
    }
  });
};
</script>

<style scoped>
.auth {
  display: flex;
  justify-content: center;
}

.auth-card {
  max-width: 1000px;
  width: 100%;
}

.hero h1 {
  margin-bottom: 6px;
}

.hero p {
  color: var(--subtext);
}

ul {
  color: var(--text);
}
</style>
