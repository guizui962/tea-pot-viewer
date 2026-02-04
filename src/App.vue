<template>
  <nav class="nav">
    <RouterLink to="/">首页</RouterLink>
    <RouterLink to="/culture">紫砂壶介绍</RouterLink>
    <RouterLink to="/patterns">图案寓意</RouterLink>
    <RouterLink to="/custom">定制茶壶</RouterLink>
  </nav>

  <router-view />
</template>

<style scoped>
.nav {
  display: flex;
  gap: 20px;
  padding: 12px;
  background: #f2f2f2;
}
a {
  text-decoration: none;
  color: #333;
}
.router-link-active {
  font-weight: bold;
}
</style>
