<template>
  <footer class="footer">
    <div class="footer-content">
      <p>&copy; {{ currentYear }} Barangay Management System. All rights reserved.</p>
      <p>Contact us: <a href="mailto:support@barangaymanagement.com">support@barangaymanagement.com</a></p>
    </div>
  </footer>
</template>

<script>
export default {
  data() {
    return {
      currentYear: new Date().getFullYear(),
    };
  },
};
</script>

<style scoped>
.footer {
  background-color: #4CAF50; /* Green background */
  color: white; /* White text */
  text-align: center;
  padding: 20px 0;
}

.footer-content a {
  color: #FFA500; /* Orange link */
  text-decoration: none;
}

.footer-content a:hover {
  text-decoration: underline;
}
</style>