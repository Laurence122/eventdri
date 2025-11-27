<template>
  <div id="app">
    <Navbar />
    <router-view />
    <Footer />
  </div>
</template>

<script>
import Navbar from './components/common/Navbar.vue';
import Footer from './components/common/Footer.vue';

export default {
  name: 'App',
  components: {
    Navbar,
    Footer
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
  background-color: #f9f9f9;
}

body {
  background-color: #e0f7fa; /* Light green background */
}

.navbar {
  background-color: #ffab40; /* Orange navbar */
}

.footer {
  background-color: #ffab40; /* Orange footer */
}
</style>