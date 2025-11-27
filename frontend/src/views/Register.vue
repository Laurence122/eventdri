<template>
  <div class="register">
    <h1 class="title">Register</h1>
    <form @submit.prevent="registerUser">
      <div class="form-group">
        <label for="username">Username</label>
        <input type="text" v-model="username" id="username" required />
      </div>
      <div class="form-group">
        <label for="email">Email</label>
        <input type="email" v-model="email" id="email" required />
      </div>
      <div class="form-group">
        <label for="password">Password</label>
        <input type="password" v-model="password" id="password" required />
      </div>
      <div class="form-group">
        <label for="role">Role</label>
        <select v-model="role" id="role" required>
          <option value="citizen">Citizen</option>
          <option value="staff">Staff</option>
        </select>
      </div>
      <button type="submit" class="btn">Register</button>
    </form>
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
  </div>
</template>

<script>
import api from '../services/api';

export default {
  data() {
    return {
      username: '',
      email: '',
      password: '',
      role: 'citizen',
      errorMessage: ''
    };
  },
  methods: {
    async registerUser() {
      try {
        await api.register({ username: this.username, email: this.email, password: this.password, role: this.role });
        this.$router.push('/login');
      } catch (error) {
        this.errorMessage = error.response.data.message || 'Registration failed. Please try again.';
      }
    }
  }
};
</script>

<style scoped>
.register {
  max-width: 400px;
  margin: auto;
  padding: 20px;
  background-color: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.title {
  color: #4CAF50; /* Green */
  text-align: center;
}

.form-group {
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 5px;
}

input, select {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.btn {
  background-color: #FF9800; /* Orange */
  color: white;
  padding: 10px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn:hover {
  background-color: #e68900;
}

.error {
  color: red;
  text-align: center;
}
</style>