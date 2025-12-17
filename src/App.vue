<script setup lang="ts">
import GamesToPlayList from './components/GamesToPlayList.vue'
import NavBar from './components/NavBar.vue'
import HomePage from './components/HomePage.vue'
</script>

<template>
  <VApp>
    <VMain>
      <NavBar />
      <HomePage />
      <VMain class="fill-height">
        <!-- <GamesToPlayList /> -->
      </VMain>
    </VMain></VApp
  >
</template>
