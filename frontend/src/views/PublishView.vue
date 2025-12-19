<template>
  <main class="page-container">
    <div class="section-card">
      <div class="flex-between">
        <div>
          <p class="eyebrow">活动发布</p>
          <h2>发布新活动并邀请同学参与</h2>
        </div>
        <el-tag type="success" effect="dark">组织者专用</el-tag>
      </div>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="120px" status-icon>
        <el-row :gutter="16">
          <el-col :md="12" :sm="24">
            <el-form-item label="活动标题" prop="title">
              <el-input v-model="form.title" placeholder="例如：AI 创意挑战赛" />
            </el-form-item>
          </el-col>
          <el-col :md="12" :sm="24">
            <el-form-item label="活动类别" prop="category">
              <el-select v-model="form.category" placeholder="请选择">
                <el-option v-for="item in categories" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :md="12" :sm="24">
            <el-form-item label="开始时间" prop="start">
              <el-date-picker v-model="form.start" type="datetime" placeholder="选择时间" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :md="12" :sm="24">
            <el-form-item label="结束时间" prop="end">
              <el-date-picker v-model="form.end" type="datetime" placeholder="选择时间" style="width: 100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :md="12" :sm="24">
            <el-form-item label="活动地点" prop="location">
              <el-input v-model="form.location" placeholder="如：创新楼 A101 或 线上会议链接" />
            </el-form-item>
          </el-col>
          <el-col :md="12" :sm="24">
            <el-form-item label="容量" prop="capacity">
              <el-input-number v-model="form.capacity" :min="10" :max="500" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="活动标签" prop="tags">
          <el-select
            v-model="form.tags"
            multiple
            filterable
            allow-create
            default-first-option
            placeholder="选择或输入标签"
            style="width: 100%"
          >
            <el-option v-for="tag in tagOptions" :key="tag" :label="tag" :value="tag" />
          </el-select>
        </el-form-item>
        <el-form-item label="封面图 URL" prop="cover">
          <el-input v-model="form.cover" placeholder="粘贴活动海报或宣传图链接" />
        </el-form-item>
        <el-form-item label="活动简介" prop="description">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="4"
            placeholder="介绍活动内容、流程、嘉宾等信息"
          />
        </el-form-item>
        <el-form-item>
          <el-space>
            <el-button type="primary" @click="submit">发布活动</el-button>
            <el-button @click="reset">重置</el-button>
          </el-space>
        </el-form-item>
      </el-form>
    </div>
  </main>
</template>

<script setup>
import { reactive, ref } from 'vue';
import dayjs from 'dayjs';
import { ElMessage } from 'element-plus';
import { useActivityStore } from '../stores/activityStore';

const formRef = ref();
const store = useActivityStore();
const categories = store.categories.value;
const tagOptions = ['AI', '公益', '比赛', '音乐', '马拉松', '职业规划', '社交'];

const form = reactive({
  title: '',
  category: '',
  start: '',
  end: '',
  location: '',
  capacity: 50,
  tags: [],
  description: '',
  cover: '',
  organizer: '校园活动中心',
});

const rules = {
  title: [{ required: true, message: '请输入活动标题', trigger: 'blur' }],
  category: [{ required: true, message: '请选择类别', trigger: 'change' }],
  start: [{ required: true, message: '请选择开始时间', trigger: 'change' }],
  end: [
    { required: true, message: '请选择结束时间', trigger: 'change' },
    {
      validator: (_, value, cb) => {
        if (!form.start || !value) return cb();
        if (dayjs(value).isBefore(dayjs(form.start))) return cb(new Error('结束时间需晚于开始时间'));
        return cb();
      },
      trigger: 'change',
    },
  ],
  location: [{ required: true, message: '请输入地点', trigger: 'blur' }],
  tags: [{ type: 'array', required: true, message: '至少添加一个标签', trigger: 'change' }],
  description: [{ required: true, message: '请输入简介', trigger: 'blur' }],
};

const submit = () => {
  formRef.value.validate((valid) => {
    if (!valid) return;
    const created = store.addActivity({
      ...form,
      start: form.start,
      end: form.end,
    });
    ElMessage.success('活动发布成功！已同步到首页推荐。');
    reset();
    window.location.href = `/activity/${created.id}`;
  });
};

const reset = () => {
  formRef.value.resetFields();
};
</script>

<style scoped>
.eyebrow {
  color: #6b7280;
  margin: 0;
}
</style>
