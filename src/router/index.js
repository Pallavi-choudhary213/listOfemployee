import { createRouter, createWebHistory } from 'vue-router';
import Login from '../components/LoginPage.vue';
import MyDashBordpage from '../components/MyDashBordpage.vue';
import SignupPage from '../components/SignupPage.vue';
import RegistrationPage from '../components/RegistrationPage.vue'
import EmployeeList from '../components/EmployeeList.vue';

const routes = [
  {
    path: '/',
    redirect: '/login', // Default redirect
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/mydashboard',
    name: 'MyDashboard',
    component: MyDashBordpage,
    meta: { requiresAuth: true } // mark as protected route
  },
{
  path: '/signupPage',
  name: 'signupPage',
  component: SignupPage,
},
{
  path: '/RegistrationPage',
  name: 'RegistrationPage',
  component: RegistrationPage,
},
// {
//   path: '/EmployeeList',
//   name: 'EmployeeList',
//   component: EmployeeList,
// }

];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// ✅ Navigation Guard to protect routes
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('access_token');

  if (to.meta.requiresAuth && !token) {
    next('/login'); // Redirect if not logged in
  } else {
    next(); // Proceed to route
  }
});

export default router;
