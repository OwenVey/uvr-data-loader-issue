<template>
  <nav class="p-3 bg-gray-800 text-white">
    <ul class="flex gap-3 list-none m-0 p-0">
      <li>
        <router-link
          to="/"
          class="text-gray-200 no-underline py-1.5 px-2 rounded hover:bg-gray-700"
          active-class="bg-gray-900"
          >Home</router-link
        >
      </li>
      <li>
        <router-link
          to="/test"
          class="text-gray-200 no-underline py-1.5 px-2 rounded hover:bg-gray-700"
          active-class="bg-gray-900"
          >Test</router-link
        >
      </li>
      <li>
        <router-link
          to="/second-test"
          class="text-gray-200 no-underline py-1.5 px-2 rounded hover:bg-gray-700"
          active-class="bg-gray-900"
          >Second Test</router-link
        >
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
// simple presentational nav for clicking around
</script>
