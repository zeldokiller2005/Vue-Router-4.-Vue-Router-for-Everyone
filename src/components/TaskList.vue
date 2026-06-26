<script setup lang="ts">
// Определяем пропс tasks с типизацией для TS
const props = defineProps<{
  tasks: Array<{ id: number; title: string; category: string; done: boolean }>
}>()
</script>

<template>
  <ul>
    <li v-for="task in tasks" :key="task.id">
      <input type="checkbox" v-model="task.done" />
      <span :class="{ done: task.done }">{{ task.title }}</span>
      <small>({{ task.category }})</small>
    </li>
  </ul>
</template>

<style scoped>
ul {
  list-style: none;
  padding: 0;
}
li {
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
}
.done {
  text-decoration: line-through;
  color: #999;
}
small {
  margin-left: 10px;
  color: #888;
}
</style>