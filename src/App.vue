<script setup lang="ts">
import { RouterView } from 'vue-router';
import Nav from './components/Nav.vue';
import { PiniaColadaDevtools } from '@pinia/colada-devtools';
</script>

<template>
  <Nav />
  <main class="mx-auto max-w-7xl p-4">
    <RouterView />
  </main>

  <PiniaColadaDevtools />
</template>
