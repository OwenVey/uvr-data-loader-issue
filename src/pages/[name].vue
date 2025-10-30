<script lang="ts">
import { api } from '@/api';
import { defineColadaLoader } from 'unplugin-vue-router/data-loaders/pinia-colada';

export const usePokemon = defineColadaLoader('/[name]', {
  key: (to) => ['pokemon', to.params.name],
  query: (to) => api.getPokemonByName(to.params.name),
});
</script>

<script lang="ts" setup>
const { data: pokemon } = usePokemon();
</script>

<template>
  <pre>{{ pokemon }}</pre>
</template>
