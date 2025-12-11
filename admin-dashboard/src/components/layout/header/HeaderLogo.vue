<template>
  <router-link to="/" class="lg:hidden flex items-center">
    <div class="flex items-center space-x-1">
      <!-- F -->
      <span class="text-2xl font-bold text-gray-900 dark:text-white tracking-wider">F</span>
      <!-- U -->
      <span class="text-2xl font-bold text-gray-700 dark:text-gray-300 tracking-wider">U</span>
      <!-- M -->
      <span class="text-2xl font-bold text-gray-600 dark:text-gray-400 tracking-wider">M</span>
      <!-- É -->
      <span class="text-2xl font-bold text-blue-600 dark:text-blue-400 tracking-wider">É</span>
    </div>
    <!-- Subtle smoke effect -->
    <div class="ml-2 opacity-30">
      <svg class="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 13L13.5 7.5C13.1 6.4 12 5.8 10.9 6.2C9.8 6.6 9.2 7.7 9.6 8.8L11.1 13.3L6.8 9H3V11H5.8L8.1 13.3L6.6 17.8C6.2 18.9 6.8 20 7.9 20.4C9 20.8 10.1 20.2 10.5 19.1L12 14.6L15.9 17.5V16.5C15.9 15.1 17.1 14 18.5 14C19.9 14 21 15.1 21 16.5S19.9 19 18.5 19H17V21H18.5C21 21 23 19 23 16.5S21 12 18.5 12C17.6 12 16.8 12.4 16.2 13L21 9Z"/>
      </svg>
    </div>
  </router-link>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>
@keyframes smoke {
  0% { opacity: 0.3; transform: translateY(0); }
  50% { opacity: 0.1; transform: translateY(-2px); }
  100% { opacity: 0.3; transform: translateY(0); }
}

.smoke-animation {
  animation: smoke 3s ease-in-out infinite;
}
</style>
