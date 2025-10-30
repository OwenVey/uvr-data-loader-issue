<template>
  <nav class="bg-gray-800 p-3 text-white">
    <ul class="m-0 flex list-none gap-3 p-0">
      <li>
        <router-link
          to="/"
          class="rounded px-2 py-1.5 text-gray-200 no-underline hover:bg-gray-700"
          active-class="bg-gray-900"
          >Home</router-link
        >
      </li>
      <li>
        <router-link
          to="/test"
          class="rounded px-2 py-1.5 text-gray-200 no-underline hover:bg-gray-700"
          active-class="bg-gray-900"
          >Test</router-link
        >
      </li>
      <li>
        <router-link
          to="/second-test"
          class="rounded px-2 py-1.5 text-gray-200 no-underline hover:bg-gray-700"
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
