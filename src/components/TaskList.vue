<script lang="ts" setup>
import type { Task } from "../types";

const props = defineProps<{
  tasks: Task[];
}>();

const emit = defineEmits<{
  toggleDone: [id: string];
  removeTask: [id: string]
}>();
</script>

<template>
  <div class="taskList">
    <article v-for="task in tasks" :key="task.id" class="task">
      <label>
        <input
          @input="emit('toggleDone', task.id)"
          type="checkbox"
          :checked="task.done"
        />
        <span :class="{ complete: task.done }">
            {{ task.title }}
        </span>
    </label>
    <button class="outline" @click="emit('removeTask', task.id)">Remove</button>
    </article>
  </div>
</template>

<style scoped>
.taskList {
  margin-top: 1rem;
}

.complete {
  text-decoration: line-through;
}
.task{
    display: flex;
    justify-content: space-between;
    align-items: center;
}
</style>
