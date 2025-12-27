<script setup lang="ts">
import GamesToPlayList from './components/GamesToPlayList.vue'
import Homepage from './components/Homepage.vue'
import NavBar from './components/NavBar.vue'
</script>

<template>
  <VApp>
    <VMain>
      <NavBar />
      <HomePage />
      <VMain class="fill-height">
        <!-- <GamesToPlayList /> -->
        <Homepage />
      </VMain> </VMain
  ></VApp>
</template>
