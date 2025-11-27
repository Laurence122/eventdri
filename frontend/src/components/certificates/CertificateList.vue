<template>
  <div class="certificate-list">
    <h1>Certificate Requests</h1>
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Citizen Name</th>
          <th>Certificate Type</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="request in certificateRequests" :key="request.id">
          <td>{{ request.id }}</td>
          <td>{{ request.citizenName }}</td>
          <td>{{ request.certificateType }}</td>
          <td>{{ request.status }}</td>
          <td>
            <button @click="approveRequest(request.id)">Approve</button>
            <button @click="declineRequest(request.id)">Decline</button>
            <button @click="viewCertificate(request.id)">View</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import api from '@/services/api';

export default {
  data() {
    return {
      certificateRequests: []
    };
  },
  created() {
    this.fetchCertificateRequests();
  },
  methods: {
    async fetchCertificateRequests() {
      try {
        const response = await api.get('/certificates');
        this.certificateRequests = response.data;
      } catch (error) {
        console.error('Error fetching certificate requests:', error);
      }
    },
    async approveRequest(id) {
      try {
        await api.post(`/certificates/${id}/approve`);
        this.fetchCertificateRequests();
      } catch (error) {
        console.error('Error approving request:', error);
      }
    },
    async declineRequest(id) {
      try {
        await api.post(`/certificates/${id}/decline`);
        this.fetchCertificateRequests();
      } catch (error) {
        console.error('Error declining request:', error);
      }
    },
    viewCertificate(id) {
      this.$router.push({ name: 'CertificateView', params: { id } });
    }
  }
};
</script>

<style scoped>
.certificate-list {
  background-color: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
}

h1 {
  color: #4CAF50; /* Green */
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  border: 1px solid #ddd;
  padding: 8px;
}

th {
  background-color: #ff9800; /* Orange */
  color: white;
}

button {
  margin-right: 5px;
}
</style>