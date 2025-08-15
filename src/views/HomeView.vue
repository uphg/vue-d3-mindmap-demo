<script setup>
import TheWelcome from '../components/TheWelcome.vue'
</script>

<template>
  <main>
    <div class="home-container">
      <h1>Vue3 + D3.js 思维导图组件</h1>
      <p class="subtitle">基于 Composition API 的现代化思维导图预览组件</p>
      
      <div class="features">
        <h2>功能特性</h2>
        <ul>
          <li>✅ 节点展开/折叠，支持异步动态加载</li>
          <li>✅ 节点与展开/折叠按钮+线的无缝连接布局</li>
          <li>✅ 支持自定义节点背景色和字体颜色</li>
          <li>✅ 基于 Vue3 Composition API</li>
          <li>✅ 响应式设计</li>
          <li>✅ 缩放和平移功能</li>
        </ul>
      </div>
      
      <div class="navigation">
        <router-link to="/mindmap" class="demo-link">
          🚀 查看演示
        </router-link>
      </div>
      
      <TheWelcome />
    </div>
  </main>
</template>

<style scoped>
.home-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  text-align: center;
}

h1 {
  color: #2c3e50;
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.subtitle {
  color: #7f8c8d;
  font-size: 1.2rem;
  margin-bottom: 2rem;
}

.features {
  background: #f8f9fa;
  padding: 2rem;
  border-radius: 8px;
  margin: 2rem 0;
  text-align: left;
}

.features h2 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.features ul {
  list-style: none;
  padding: 0;
}

.features li {
  padding: 0.5rem 0;
  font-size: 1.1rem;
}

.navigation {
  margin: 2rem 0;
}

.demo-link {
  display: inline-block;
  padding: 1rem 2rem;
  background: #1976d2;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  font-size: 1.2rem;
  transition: background-color 0.2s;
}

.demo-link:hover {
  background: #1565c0;
}
</style>
