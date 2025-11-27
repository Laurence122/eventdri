<template>
  <div class="certificate-request-form">
    <h2>Request Barangay Certificate</h2>
    <form @submit.prevent="submitRequest">
      <div class="form-group">
        <label for="certificateType">Certificate Type:</label>
        <select v-model="certificateType" required>
          <option value="" disabled>Select Certificate Type</option>
          <option value="Barangay Clearance">Barangay Clearance</option>
          <option value="Certificate of Good Moral Character">Certificate of Good Moral Character</option>
          <option value="Certificate of Residency">Certificate of Residency</option>
        </select>
      </div>
      <div class="form-group">
        <label for="requesterName">Your Name:</label>
        <input type="text" v-model="requesterName" required />
      </div>
      <div class="form-group">
        <label for="requesterAddress">Your Address:</label>
        <input type="text" v-model="requesterAddress" required />
      </div>
      <div class="form-group">
        <label for="contactNumber">Contact Number:</label>
        <input type="text" v-model="contactNumber" required />
      </div>
      <button type="submit">Submit Request</button>
    </form>
    <div v-if="message" class="message">{{ message }}</div>
  </div>
</template>

<script>
import api from '@/services/api';

export default {
  data() {
    return {
      certificateType: '',
      requesterName: '',
      requesterAddress: '',
      contactNumber: '',
      message: ''
    };
  },
  methods: {
    async submitRequest() {
      try {
        const response = await api.requestCertificate({
          certificateType: this.certificateType,
          requesterName: this.requesterName,
          requesterAddress: this.requesterAddress,
          contactNumber: this.contactNumber
        });
        this.message = response.data.message;
        this.resetForm();
      } catch (error) {
        this.message = 'Error submitting request. Please try again.';
      }
    },
    resetForm() {
      this.certificateType = '';
      this.requesterName = '';
      this.requesterAddress = '';
      this.contactNumber = '';
    }
  }
};
</script>

<style scoped>
.certificate-request-form {
  background-color: #f9f9f9;
  padding: 20px;
  border-radius: 5px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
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
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  background-color: #4CAF50; /* Green */
  color: white;
  padding: 10px 15px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #45a049;
}

.message {
  margin-top: 15px;
  color: #d9534f; /* Red */
}
</style>