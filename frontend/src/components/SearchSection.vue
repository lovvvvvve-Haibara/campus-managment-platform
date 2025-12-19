<template>
  <div class="section-card search-card">
    <div class="flex-between header">
      <div>
        <p class="eyebrow">搜索与推荐</p>
        <h2>发现你感兴趣的活动</h2>
      </div>
      <div class="chips">
        <el-tag
          v-for="tag in quickTags"
          :key="tag"
          size="small"
          effect="dark"
          @click="$emit('quick-search', tag)"
        >
          # {{ tag }}
        </el-tag>
      </div>
    </div>
    <div class="filters">
      <el-autocomplete
        v-model="keyword"
        :fetch-suggestions="onSuggest"
        placeholder="输入关键字搜索（如 AI、音乐会、比赛）"
        clearable
        style="width: 100%"
        @select="onSearch"
        @keyup.enter="onSearch"
      >
        <template #append>
          <el-button type="primary" @click="onSearch">
            <el-icon><Search /></el-icon>
            搜索
          </el-button>
        </template>
      </el-autocomplete>
      <el-select v-model="category" placeholder="选择类别" clearable style="width: 220px" @change="onSearch">
        <el-option v-for="item in categories" :key="item" :label="item" :value="item" />
      </el-select>
    </div>
    <p class="helper">系统会根据你的兴趣和历史报名记录提供个性化推荐。</p>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { Search } from '@element-plus/icons-vue';
import { useActivityStore } from '../stores/activityStore';

const emit = defineEmits(['search', 'quick-search']);
const keyword = ref('');
const category = ref('');
const store = useActivityStore();
const categories = store.categories;

const quickTags = ['科技', '音乐会', '职场', '马拉松', '社交'];

const onSearch = () => {
  emit('search', { keyword: keyword.value, category: category.value });
};

const onSuggest = (queryString, cb) => {
  const results = store.suggestionKeywords(queryString).map((item) => ({ value: item }));
  cb(results);
};
</script>

<style scoped>
.search-card h2 {
  margin: 4px 0 0;
}

.eyebrow {
  color: #6b7280;
  margin: 0;
  font-size: 13px;
  letter-spacing: 0.5px;
}

.chips {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.filters {
  display: flex;
  gap: 12px;
  margin-top: 12px;
  align-items: center;
  flex-wrap: wrap;
}

.helper {
  margin-top: 8px;
  color: #6b7280;
}
</style>
