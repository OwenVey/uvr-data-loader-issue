<script lang="ts">
import { api } from '@/api';
import { defineColadaLoader } from 'unplugin-vue-router/data-loaders/pinia-colada';

export const usePokemons = defineColadaLoader('/', {
  key: () => ['pokemon'],
  query: () => api.listPokemons(),
});
</script>

<script lang="ts" setup>
const { data: pokemons } = usePokemons();
</script>

<template>
  <div class="grid grid-cols-4 gap-4 py-4">
    <RouterLink v-for="{ name } in pokemons.results" :key="name" :to="{ name: '/[name]', params: { name } }"
      class="bg-gray-200 border border-gray-400 p-4 text-center capitalize">
      {{ name }}
    </RouterLink>
  </div>
</template>
