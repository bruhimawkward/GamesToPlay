<template>
  <VRow class="justify-center">
    <GamesToPlayList :games="games" />
  </VRow>
</template>
<script setup>
import { onMounted, ref } from 'vue'

import GamesToPlayList from './GamesToPlayList.vue'
import { getGameList } from '@/Util/getGamesListUtil'

const games = ref()

onMounted(async () => {
  // Fetch games from a database or API if needed
  console.log(await getGameList())
  games.value = await getGameList()
})
</script>
