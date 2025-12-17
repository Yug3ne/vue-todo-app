<script lang="ts" setup>
import type { TaskFilter } from "../types";

const props = defineProps<{
  filter: TaskFilter;
  currentFilter: TaskFilter;
}>();

const emit = defineEmits<{
  setFilter: [filter: TaskFilter];
}>();
</script>

<template>
  <button
    class="secondary"
    @click="emit('setFilter', filter)"
    :class="{ contrast: currentFilter === filter }"
  >
    {{ filter }}
  </button>
</template>

<style scoped>
button {
  text-transform: capitalize;
}
</style>
