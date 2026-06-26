<script setup lang="ts">
</script>

<template>
  <nav>
    <RouterLink to="/" active-class="active">Главная</RouterLink>
    <RouterLink to="/categories" active-class="active">Категории</RouterLink>
    <RouterLink to="/about" active-class="active">О проекте</RouterLink>
  </nav>
</template>

<style scoped>
nav {
  display: flex;
  gap: 30px;          /* Расстояние между пунктами меню */
  flex-wrap: wrap;    /* Если экран очень маленький, перенесём целые пункты меню на новую строку */
  padding: 15px 0;
  border-bottom: 2px solid #eee;
  margin-bottom: 20px;
}

nav a {
  text-decoration: none;
  color: #333;
  font-weight: bold;
  white-space: nowrap; /* Запрещает перенос слов внутри одной ссылки (исправит "О проекте") */
}

nav a.active {
  color: #42b883;
  border-bottom: 2px solid #42b883;
}
</style>