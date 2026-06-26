<template>
  <div>
    <h1>Категории</h1>
    <div class="category-buttons">
      <button v-for="cat in categories" :key="cat" @click="selected = cat">
        {{ cat }}
      </button>
    </div>
    <TaskList v-if="filteredTasks.length" :tasks="filteredTasks" />
    <p v-else>Нет задач в этой категории</p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { tasks } from '../data/tasks'
import TaskList from '../components/TaskList.vue'

const categories = ['Работа', 'Личное', 'Учеба']
const selected = ref(categories[0])

const filteredTasks = computed(() =>
  tasks.filter(task => task.category === selected.value)
)
</script>

<style scoped>
.category-buttons {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}
.category-buttons button {
  padding: 6px 12px;
  background: #eee;
  border: 1px solid #ccc;
  cursor: pointer;
}
.category-buttons button:hover {
  background: #ddd;
}
</style>