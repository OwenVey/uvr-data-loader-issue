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
  <div class="grid grid-cols-4 gap-4">
    <RouterLink
      v-for="({ name }, index) in pokemons.results"
      :key="name"
      :to="{ name: '/[name]', params: { name } }"
      class="grid place-items-center rounded-lg border border-gray-300 bg-gray-100 px-4 py-12 text-center capitalize"
    >
      <img
        :src="`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`"
        class="[image-rendering:pixelated]"
      />
      {{ name }}
    </RouterLink>
  </div>
</template>
