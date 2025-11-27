<template>
  <nav class="navbar">
    <div class="navbar-brand">
      <router-link to="/" class="navbar-item">Barangay Management System</router-link>
    </div>
    <div class="navbar-menu">
      <div class="navbar-start">
        <router-link to="/citizen-dashboard" class="navbar-item">Citizen Dashboard</router-link>
        <router-link to="/staff-dashboard" class="navbar-item">Staff Dashboard</router-link>
      </div>
      <div class="navbar-end">
        <router-link to="/login" class="navbar-item">Login</router-link>
        <router-link to="/register" class="navbar-item">Register</router-link>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Navbar',
}
</script>

<style scoped>
.navbar {
  background-color: #4CAF50; /* Green */
  color: white;
}

.navbar-item {
  color: white;
}

.navbar-item:hover {
  background-color: #FF9800; /* Orange */
}
</style>