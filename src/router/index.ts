import {createRouter, createWebHistory} from '@ionic/vue-router';
import {RouteRecordRaw} from 'vue-router';
import TabsPage from '../views/TabsView.vue'
import {isAuthenticated} from '@/api/auth';

const routes: Array<RouteRecordRaw> = [
    // Root Page - Redirect to home
    {
        path: '/',
        redirect: '/tabs/home'
    },
    // Search Page
    {
        path: '/search',
        component: () => import('@/views/SearchView.vue'),
        name: 'search',
    },
    // Bookmark Page
    {
        path: '/bookmark',
        component: () => import('@/views/BookmarkView.vue'),
        name: 'bookmark',
    },
    // Notification Page
    {
        path: '/notification',
        component: () => import('@/views/NotificationView.vue'),
        name: 'notification',
    },
    // Stall Page
    {
        path: '/stall/:id',
        component: () => import('@/views/StallDetailsView.vue'),
        name: 'stall',
    },
    // Login Page
    {
        path: '/login',
        component: () => import('@/views/LoginView.vue'),
        name: 'login',
        meta: { isPublic: true }
    },
    // Voting Page
    {
        path: '/vote',
        component: () => import('@/views/VotingView.vue'),
        name: 'vote'
    },
    // Profile Page
    {
        path: '/profile/:id',
        component: () => import('@/views/ProfileView.vue'),
        name: 'profile'
    },
    // Tabs Layout
    {
        path: '/tabs/',
        component: TabsPage,
        children: [
            {
                path: '',
                redirect: '/tabs/home',
            },
            // Home Tab
            {
                path: 'home',
                component: () => import('@/views/tabs/HomeView.vue'),
                name: 'home',
            },
            // Group Tab
            {
                path: 'group',
                component: () => import('@/views/tabs/MyGroupView.vue'),
                name: 'group',
            },
            // Roadmap Tab
            {
                path: 'roadmap',
                component: () => import('@/views/tabs/roadmap/RoadmapView.vue'),
                name: 'roadmap',
            },
            // Roadmap Calendar
            {
                path: 'roadmap/calendar',
                component: () => import('@/views/tabs/roadmap/CalendarView.vue'),
                name: 'roadmap-calendar',
            },
            // Network Tab
            {
                path: 'startups',
                component: () => import('@/views/tabs/StartupView.vue'),
                name: 'startups',
            },
        ]
    },
]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
})

router.beforeEach(async (to, _from, next) => {
    if (!to?.meta?.isPublic && !await isAuthenticated()) return next({ name: 'login' })
    return next();
  })

export default router
