import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import ActivityDetail from '../views/ActivityDetail.vue';
import PublishView from '../views/PublishView.vue';
import ProfileView from '../views/ProfileView.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/activity/:id', name: 'activity', component: ActivityDetail, props: true },
    { path: '/publish', name: 'publish', component: PublishView },
    { path: '/profile', name: 'profile', component: ProfileView },
  ],
  scrollBehavior() {
    return { top: 0 };
  },
});

export default router;
