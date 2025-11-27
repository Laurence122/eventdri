import Vue from 'vue';
import Router from 'vue-router';
import CitizenDashboard from '../views/CitizenDashboard.vue';
import StaffDashboard from '../views/StaffDashboard.vue';
import Login from '../views/Login.vue';
import Register from '../views/Register.vue';
import CertificateRequestForm from '../components/certificates/CertificateRequestForm.vue';
import CertificateList from '../components/certificates/CertificateList.vue';
import CertificateView from '../components/certificates/CertificateView.vue';

Vue.use(Router);

const routes = [
  {
    path: '/',
    name: 'Home',
    component: CitizenDashboard,
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
  },
  {
    path: '/citizen-dashboard',
    name: 'CitizenDashboard',
    component: CitizenDashboard,
  },
  {
    path: '/staff-dashboard',
    name: 'StaffDashboard',
    component: StaffDashboard,
  },
  {
    path: '/certificate-request',
    name: 'CertificateRequestForm',
    component: CertificateRequestForm,
  },
  {
    path: '/certificate-list',
    name: 'CertificateList',
    component: CertificateList,
  },
  {
    path: '/certificate/:id',
    name: 'CertificateView',
    component: CertificateView,
    props: true,
  },
];

const router = new Router({
  mode: 'history',
  routes,
});

export default router;