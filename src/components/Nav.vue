<template>
    <nav class="site-nav">
        <ul>
            <li><router-link to="/">Home</router-link></li>
            <li><router-link to="/test">Test</router-link></li>
            <li><router-link to="/second-test">Second Test</router-link></li>
        </ul>
    </nav>
</template>

<script setup lang="ts">
// simple presentational nav for clicking around
</script>

<style scoped>
.site-nav {
    padding: 12px;
    background: #1f2937;
    color: white;
}

.site-nav ul {
    display: flex;
    gap: 12px;
    list-style: none;
    margin: 0;
    padding: 0;
}

.site-nav a {
    color: #e5e7eb;
    text-decoration: none;
    padding: 6px 8px;
    border-radius: 4px;
}

.site-nav a.router-link-active {
    background: #111827;
}
</style>
