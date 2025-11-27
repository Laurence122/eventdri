<template>
  <div class="staff-dashboard">
    <h1>Staff Dashboard</h1>
    <div class="request-list">
      <h2>Certificate Requests</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Citizen Name</th>
            <th>Request Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="request in requests" :key="request.id">
            <td>{{ request.id }}</td>
            <td>{{ request.citizenName }}</td>
            <td>{{ request.requestDate }}</td>
            <td>{{ request.status }}</td>
            <td>
              <button @click="approveRequest(request.id)">Approve</button>
              <button @click="declineRequest(request.id)">Decline</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import api from '../services/api';

export default {
  data() {
    return {
      requests: [],
    };
  },
  created() {
    this.fetchRequests();
  },
  methods: {
    async fetchRequests() {
      try {
        const response = await api.get('/certificates/requests');
        this.requests = response.data;
      } catch (error) {
        console.error('Error fetching requests:', error);
      }
    },
    async approveRequest(id) {
      try {
        await api.post(`/certificates/approve/${id}`);
        this.fetchRequests();
      } catch (error) {
        console.error('Error approving request:', error);
      }
    },
    async declineRequest(id) {
      try {
        await api.post(`/certificates/decline/${id}`);
        this.fetchRequests();
      } catch (error) {
        console.error('Error declining request:', error);
      }
    },
  },
};
</script>

<style scoped>
.staff-dashboard {
  background-color: #f0f8f0;
  color: #333;
  padding: 20px;
}

.request-list {
  margin-top: 20px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  border: 1px solid #ccc;
  padding: 10px;
  text-align: left;
}

button {
  margin-right: 5px;
  background-color: #ff9800;
  color: white;
  border: none;
  padding: 5px 10px;
  cursor: pointer;
}

button:hover {
  background-color: #e68900;
}
</style>