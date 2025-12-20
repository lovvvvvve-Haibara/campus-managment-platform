import { computed, reactive } from 'vue';
import dayjs from 'dayjs';
import { loadFromStorage, saveToStorage } from '../utils/storage';

const STORAGE_KEY = 'campus-activity-state';

const seedActivities = [
  {
    id: 1,
    title: '校园科技节 · 智慧校园创想赛',
    category: '科技创新',
    tags: ['科技', '创新', '比赛'],
    location: '创新楼 A101',
    start: '2025-12-25T14:00:00',
    end: '2025-12-25T17:30:00',
    description:
      '围绕智慧校园、低碳环保、AI 助学等主题提交作品，现场展示并路演。优秀团队可获得学院创新基金支持。',
    organizer: '信息工程学院团委',
    cover:
      'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80',
    capacity: 120,
    registered: 86,
    likes: 245,
  },
  {
    id: 2,
    title: '冬日音乐会 · 光影与旋律',
    category: '文体艺术',
    tags: ['音乐', '演出', '晚会'],
    location: '大学生活动中心剧场',
    start: '2025-12-28T19:00:00',
    end: '2025-12-28T21:00:00',
    description: '交响乐团、民乐团与流行乐队联合演出，提前报名可获优先入场资格。',
    organizer: '校艺术团',
    cover:
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=900&q=80',
    capacity: 300,
    registered: 214,
    likes: 376,
  },
  {
    id: 3,
    title: '新生职场力工作坊',
    category: '职业发展',
    tags: ['职业规划', '工作坊'],
    location: '就业指导中心 204',
    start: '2026-01-05T15:00:00',
    end: '2026-01-05T17:00:00',
    description: '模拟面试、简历诊断与行业趋势分享，帮助新生建立求职准备路线图。',
    organizer: '就业指导中心',
    cover:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
    capacity: 80,
    registered: 52,
    likes: 131,
  },
  {
    id: 4,
    title: '晨光马拉松 · 迎新城市跑',
    category: '体育运动',
    tags: ['跑步', '健身', '社交'],
    location: '东区田径场集合',
    start: '2025-12-30T06:30:00',
    end: '2025-12-30T09:30:00',
    description: '5km 趣味赛、10km 挑战赛两条线路，沿途设有补给与摄影点，完赛颁发纪念奖牌。',
    organizer: '校运动协会',
    cover:
      'https://images.unsplash.com/photo-1546484959-f9a9c6c915b9?auto=format&fit=crop&w=900&q=80',
    capacity: 200,
    registered: 164,
    likes: 289,
  },
];

const seedComments = {
  1: [
    {
      user: '陈同学',
      content: '导师点评和作品展区很专业，志愿者讲解也很细致。',
      rating: 5,
      createdAt: '2025-12-12T10:00:00',
    },
  ],
  2: [
    {
      user: '王同学',
      content: '灯光舞美很惊喜，节目编排也很紧凑！',
      rating: 4,
      createdAt: '2025-12-05T20:00:00',
    },
  ],
};

const defaultUser = {
  id: 1,
  name: '李同学',
  major: '软件工程',
  avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=200&q=80',
  email: 'student@example.com',
  password: '123456',
  interests: ['科技创新', '职业发展', '体育运动'],
  bio: '热爱校园活动，乐于分享经验，正在准备互联网实习。',
  favorites: [1, 3],
  registrations: [1, 2],
  history: [2],
  reminders: [1],
};

const seedState = {
  users: [defaultUser],
  currentUserId: 1,
  activities: seedActivities,
  comments: seedComments,
};

const state = reactive(loadFromStorage(STORAGE_KEY, seedState));

const ensureCommentCollection = (activityId) => {
  if (!state.comments[activityId]) {
    state.comments[activityId] = [];
  }
};

const persist = () => {
  saveToStorage(STORAGE_KEY, state);
};

const getCurrentUser = () => state.users.find((u) => u.id === state.currentUserId);

export function useActivityStore() {
  const currentUser = computed(() => getCurrentUser());
  const categories = computed(() => Array.from(new Set(state.activities.map((item) => item.category))));

  const recommendedActivities = computed(() => {
    const interestSet = new Set(currentUser.value?.interests || []);
    return state.activities
      .slice()
      .sort((a, b) => {
        const scoreA = (interestSet.has(a.category) ? 2 : 0) + a.likes / 100 + a.registered / 80;
        const scoreB = (interestSet.has(b.category) ? 2 : 0) + b.likes / 100 + b.registered / 80;
        return scoreB - scoreA;
      })
      .slice(0, 4);
  });

  const ongoingActivities = computed(() =>
    state.activities.filter(
      (a) => dayjs(a.start).isBefore(dayjs()) && dayjs(a.end).isAfter(dayjs())
    )
  );

  const upcomingActivities = computed(() =>
    state.activities
      .slice()
      .filter((a) => dayjs(a.start).isAfter(dayjs().subtract(1, 'day')))
      .sort((a, b) => dayjs(a.start).valueOf() - dayjs(b.start).valueOf())
  );

  const popularityStats = computed(() => ({
    categories: Array.from(
      state.activities.reduce((map, act) => {
        map.set(act.category, (map.get(act.category) || 0) + act.registered);
        return map;
      }, new Map())
    ).map(([name, value]) => ({ name, value })),
    hotActivities: state.activities
      .slice()
      .sort((a, b) => b.likes + b.registered - (a.likes + a.registered))
      .slice(0, 6),
  }));

  const searchActivities = (keyword, category) => {
    const normalized = keyword?.trim().toLowerCase() || '';
    return state.activities.filter((activity) => {
      const inCategory = !category || activity.category === category;
      if (!normalized) return inCategory;
      return (
        inCategory &&
        (activity.title.toLowerCase().includes(normalized) ||
          activity.description.toLowerCase().includes(normalized) ||
          activity.tags.some((tag) => tag.toLowerCase().includes(normalized)))
      );
    });
  };

  const suggestionKeywords = (keyword) => {
    if (!keyword) return [];
    const normalized = keyword.toLowerCase();
    const pool = new Set();
    state.activities.forEach((act) => {
      if (act.title.toLowerCase().includes(normalized)) pool.add(act.title);
      act.tags.forEach((tag) => {
        if (tag.toLowerCase().includes(normalized)) pool.add(tag);
      });
    });
    return Array.from(pool).slice(0, 8);
  };

  const getActivityById = (id) => state.activities.find((item) => item.id === Number(id));

  const toggleFavorite = (id) => {
    const user = getCurrentUser();
    if (!user) return;
    const idx = user.favorites.indexOf(id);
    if (idx >= 0) {
      user.favorites.splice(idx, 1);
    } else {
      user.favorites.push(id);
    }
    persist();
  };

  const toggleRegistration = (id) => {
    const user = getCurrentUser();
    const activity = getActivityById(id);
    if (!user || !activity) return;
    const idx = user.registrations.indexOf(id);
    if (idx >= 0) {
      user.registrations.splice(idx, 1);
      activity.registered = Math.max(0, activity.registered - 1);
    } else if (activity.registered < activity.capacity) {
      user.registrations.push(id);
      activity.registered += 1;
      if (!user.history.includes(id)) user.history.push(id);
    }
    persist();
  };

  const toggleReminder = (id) => {
    const user = getCurrentUser();
    if (!user) return;
    const idx = user.reminders.indexOf(id);
    if (idx >= 0) {
      user.reminders.splice(idx, 1);
    } else {
      user.reminders.push(id);
    }
    persist();
  };

  const addLike = (id) => {
    const activity = getActivityById(id);
    if (activity) {
      activity.likes += 1;
      persist();
    }
  };

  const addComment = (activityId, payload) => {
    ensureCommentCollection(activityId);
    state.comments[activityId].unshift({
      ...payload,
      createdAt: dayjs().toISOString(),
    });
    persist();
  };

  const addActivity = (payload) => {
    const newId = Math.max(...state.activities.map((a) => a.id)) + 1;
    const newActivity = {
      id: newId,
      registered: 0,
      likes: 0,
      cover:
        payload.cover ||
        'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80',
      ...payload,
    };
    state.activities.unshift(newActivity);
    ensureCommentCollection(newId);
    persist();
    return newActivity;
  };

  const registerUser = (payload) => {
    const exists = state.users.some((u) => u.email === payload.email);
    if (exists) throw new Error('该邮箱已被注册');
    const newUser = {
      id: Math.max(...state.users.map((u) => u.id)) + 1,
      favorites: [],
      registrations: [],
      reminders: [],
      history: [],
      avatar:
        payload.avatar ||
        'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=200&q=80',
      bio: '',
      interests: [],
      ...payload,
    };
    state.users.push(newUser);
    state.currentUserId = newUser.id;
    persist();
    return newUser;
  };

  const login = (email, password) => {
    const user = state.users.find((u) => u.email === email && u.password === password);
    if (!user) throw new Error('邮箱或密码错误');
    state.currentUserId = user.id;
    persist();
    return user;
  };

  const logout = () => {
    state.currentUserId = null;
    persist();
  };

  const updateProfile = (payload) => {
    const user = getCurrentUser();
    if (!user) return;
    Object.assign(user, payload);
    persist();
  };

  return {
    state,
    currentUser,
    categories,
    recommendedActivities,
    ongoingActivities,
    upcomingActivities,
    popularityStats,
    searchActivities,
    suggestionKeywords,
    getActivityById,
    toggleFavorite,
    toggleRegistration,
    toggleReminder,
    addLike,
    addComment,
    addActivity,
    registerUser,
    login,
    logout,
    updateProfile,
  };
}
