<template>
  <div class="certificate-view">
    <h1 class="title">Certificate Details</h1>
    <div v-if="certificate">
      <h2>{{ certificate.title }}</h2>
      <p><strong>Request ID:</strong> {{ certificate.id }}</p>
      <p><strong>Citizen Name:</strong> {{ certificate.citizenName }}</p>
      <p><strong>Date Requested:</strong> {{ certificate.dateRequested }}</p>
      <p><strong>Status:</strong> {{ certificate.status }}</p>
      <button @click="printCertificate" class="btn-print">Print Certificate</button>
    </div>
    <div v-else>
      <p>Loading certificate details...</p>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default {
  data() {
    return {
      certificate: null,
    };
  },
  computed: {
    ...mapGetters(['getCertificateById']),
  },
  created() {
    const certificateId = this.$route.params.id;
    this.fetchCertificate(certificateId);
  },
  methods: {
    async fetchCertificate(id) {
      this.certificate = await this.getCertificateById(id);
    },
    printCertificate() {
      window.print();
    },
  },
};
</script>

<style scoped>
.certificate-view {
  background-color: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.title {
  color: #4CAF50; /* Green */
}

.btn-print {
  background-color: #FF9800; /* Orange */
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
}

.btn-print:hover {
  background-color: #e68a00; /* Darker Orange */
}
</style>