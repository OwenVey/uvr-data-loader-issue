<script lang="ts">
import { api } from '@/api';
import { defineColadaLoader } from 'unplugin-vue-router/data-loaders/pinia-colada';

export const usePokemon = defineColadaLoader('/[name]', {
  key: (to) => ['pokemon', to.params.name],
  query: (to) => api.getPokemonByName(to.params.name),
  errors: [Error],
});
</script>

<script lang="ts" setup>
import { useRoute } from 'vue-router';

const route = useRoute('/[name]');
const { data: pokemon, error } = usePokemon();
</script>

<template>
  <div
    v-if="error"
    class="mx-auto mt-16 flex max-w-lg flex-col items-center rounded-xl border border-red-200 bg-red-50 p-6 text-center shadow"
  >
    <svg class="mb-4 h-12 w-12 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M12 8v4m0 4h.01M21 12A9 9 0 1 1 3 12a9 9 0 0 1 18 0z"
      />
    </svg>
    <h2 class="mb-2 text-2xl font-bold text-red-600">Pokémon Not Found</h2>
    <p class="text-lg text-red-500">
      A Pokémon with the name "<span class="font-semibold">{{ route.params.name }}</span
      >" does not exist.
    </p>
    <p class="mt-2 text-gray-500">
      Please check the spelling or try searching for another Pokémon.
    </p>
    <router-link
      to="/"
      class="mt-6 inline-flex items-center rounded-lg bg-indigo-600 px-5 py-2 font-semibold text-white shadow transition-colors hover:bg-indigo-700"
    >
      ← Go back to Pokémon list
    </router-link>
  </div>

  <div v-else-if="pokemon">
    <router-link
      to="/"
      class="g inline-flex items-center text-sm text-indigo-600 transition-colors hover:text-indigo-800"
    >
      <svg class="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
      Back to Pokémon list
    </router-link>
    <div
      class="mx-auto mt-4 flex max-w-3xl flex-col items-center gap-8 rounded-2xl bg-white p-8 shadow-lg md:flex-row md:items-start"
    >
      <!-- Left: Image & Basic Info -->
      <div
        class="flex w-full flex-col items-center text-center md:w-1/3 md:items-start md:text-left"
      >
        <img
          v-if="pokemon.sprites?.front_default"
          :src="pokemon.sprites.front_default"
          :alt="pokemon.name"
          class="mx-auto mb-4 size-40 object-contain [image-rendering:pixelated] md:mx-0"
        />
        <h1 class="mb-2 text-4xl font-bold capitalize">{{ pokemon.name }}</h1>
        <div class="mb-4 flex flex-wrap justify-center gap-2 md:justify-start">
          <span
            v-for="type in pokemon.types"
            :key="type.type.name"
            class="inline-block rounded-lg bg-indigo-100 px-3 py-1 text-base font-medium text-indigo-800 capitalize"
          >
            {{ type.type.name }}
          </span>
        </div>
        <div class="space-y-1 text-base text-gray-700">
          <p><span class="font-semibold">Height:</span> {{ pokemon.height }}</p>
          <p><span class="font-semibold">Weight:</span> {{ pokemon.weight }}</p>
          <p v-if="pokemon.abilities">
            <span class="font-semibold">Abilities:</span>
            <span v-for="(ability, i) in pokemon.abilities" :key="ability.ability.name">
              {{ ability.ability.name }}<span v-if="i < pokemon.abilities.length - 1">, </span>
            </span>
          </p>
        </div>
      </div>
      <!-- Right: Stats -->
      <div class="w-full md:w-2/3">
        <h2 class="mb-4 text-2xl font-semibold">Stats</h2>
        <ul class="grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-2">
          <li
            v-for="stat in pokemon.stats"
            :key="stat.stat.name"
            class="mb-1 flex items-center text-base"
          >
            <span class="w-32 font-medium capitalize">{{ stat.stat.name }}:</span>
            <span class="ml-2 text-lg">{{ stat.base_stat }}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
