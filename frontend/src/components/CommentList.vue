<template>
  <div class="section-card">
    <div class="flex-between">
      <div>
        <p class="eyebrow">评价与讨论</p>
        <h3>同学们的声音</h3>
      </div>
    </div>
    <el-form label-position="top" class="comment-form" @submit.prevent>
      <el-form-item label="你的评分">
        <el-rate v-model="newComment.rating" />
      </el-form-item>
      <el-form-item label="留言">
        <el-input
          v-model="newComment.content"
          type="textarea"
          :rows="3"
          placeholder="分享你的期待或建议"
        />
      </el-form-item>
      <el-button type="primary" @click="submitComment">发布评论</el-button>
    </el-form>

    <el-empty description="暂时还没有评论" v-if="!comments.length" />
    <el-timeline v-else>
      <el-timeline-item
        v-for="(comment, idx) in comments"
        :key="idx"
        :timestamp="formatDate(comment.createdAt)"
        type="primary"
      >
        <div class="comment">
          <div class="header">
            <strong>{{ comment.user }}</strong>
            <el-rate :model-value="comment.rating" size="small" disabled />
          </div>
          <p class="content">{{ comment.content }}</p>
        </div>
      </el-timeline-item>
    </el-timeline>
  </div>
</template>

<script setup>
<<<<<<< HEAD
import { reactive, computed } from 'vue';
import dayjs from 'dayjs';
import { ElMessage } from 'element-plus';
=======
import { reactive } from 'vue';
import dayjs from 'dayjs';
>>>>>>> codex/design-campus-activity-management-platform
import { useActivityStore } from '../stores/activityStore';

const props = defineProps({
  activityId: { type: Number, required: true },
});

const store = useActivityStore();
<<<<<<< HEAD
const comments = computed(() => store.state.comments[props.activityId] || []);
=======
const comments = store.state.comments[props.activityId] || [];
>>>>>>> codex/design-campus-activity-management-platform

const newComment = reactive({
  rating: 5,
  content: '',
});

const submitComment = () => {
<<<<<<< HEAD
  if (!store.currentUser.value) {
    ElMessage.warning('请登录后再评论');
    return;
  }
  if (!newComment.content.trim()) return;
  store.addComment(props.activityId, {
    user: store.currentUser.value.name,
=======
  if (!newComment.content.trim()) return;
  store.addComment(props.activityId, {
    user: store.state.user.name,
>>>>>>> codex/design-campus-activity-management-platform
    rating: newComment.rating,
    content: newComment.content.trim(),
  });
  newComment.content = '';
};

const formatDate = (val) => dayjs(val).format('MM月DD日 HH:mm');
</script>

<style scoped>
.eyebrow {
  margin: 0;
  color: #6b7280;
}

.comment-form {
  margin-bottom: 10px;
}

.comment {
  background: #f7f9fc;
  border-radius: 10px;
  padding: 10px 12px;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.content {
  margin: 6px 0 0;
}
</style>
