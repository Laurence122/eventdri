<template>
  <div class="citizen-dashboard">
    <h1>Citizen Dashboard</h1>
    <div class="dashboard-content">
      <h2>Your Certificate Requests</h2>
      <certificate-list :requests="certificateRequests" />
      <button @click="requestCertificate">Request New Certificate</button>
    </div>
  </div>
</template>

<script>
import CertificateList from '@/components/certificates/CertificateList.vue';
import { fetchCertificateRequests } from '@/services/api.js';

export default {
  components: {
    CertificateList,
  },
  data() {
    return {
      certificateRequests: [],
    };
  },
  methods: {
    async requestCertificate() {
      this.$router.push({ name: 'CertificateRequestForm' });
    },
    async loadCertificateRequests() {
      try {
        const response = await fetchCertificateRequests();
        this.certificateRequests = response.data;
      } catch (error) {
        console.error('Error fetching certificate requests:', error);
      }
    },
  },
  mounted() {
    this.loadCertificateRequests();
  },
};
</script>

<style scoped>
.citizen-dashboard {
  background-color: #f0f8f0;
  color: #333;
  padding: 20px;
}

.dashboard-content {
  background-color: #fff;
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

h1 {
  color: #4caf50; /* Green */
}

h2 {
  color: #ff9800; /* Orange */
}
</style>