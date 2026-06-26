<script setup lang="ts">
import NavBar from './components/NavBar.vue'
</script>

<template>
  <div id="app">
    <NavBar />
    <main>
      <RouterView /> <!-- Сюда подгружаются страницы -->
    </main>
  </div>
</template>

<style>
#app {
  font-family: Arial, sans-serif;
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  
  /* Эти две строчки всё расставят по центру и друг под другом */
  display: flex;
  flex-direction: column; 
  align-items: center;
}

/* Чтобы меню и контент занимали всю ширину внутри контейнера */
nav, main {
  width: 100%;
}
</style>