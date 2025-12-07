<template>
  <VCard class="pa-4">
    <VToolbar>
      <VCardTitle>Current Games</VCardTitle>
      <VSpacer></VSpacer>
      <VBtn color="primary" @click="addGameDialog">Add Game</VBtn>
    </VToolbar>

    <!--Add/Edit Video Game to List-->
    <VDialog v-model="openDialog" persistent max-width="600px">
      <VCard>
        <VCardTitle>Add New Game</VCardTitle>
        <VROW class="ma-0 pa-2">
          <VTextField v-model="tilte" label="Title" outlined />
          <VTextField v-model="genre" label="Genre" outlined />
          <VTextField v-model="startDate" label="Start Date" type="date" />
          <VTextField v-model="finishedDate" label="Finished Date" type="date" outlined />
        </VROW>
        <VRow class="ma-0 d-flex">
          <VCol>
            <VBtn color="red" class="ma-4" @click="cancelDialog">Cancel</VBtn>
          </VCol>
          <VCol class="d-flex justify-end">
            <VBtn v-if="addOrEdit === 'Add'" color="green" class="ma-4" @click="submitAdd"
              >Add Game</VBtn
            >
            <VBtn v-else color="green" class="ma-4" @click="saveEdits">Save</VBtn>
          </VCol>
        </VRow>
      </VCard>
    </VDialog>

    <VDataTable :headers="headers" :items="games" class="mt-4">
      <template #item.actions="{ item }">
        <VRow class="d-flex">
          <VIcon class="mr-2" @click="editGame(item)">mdi-pencil</VIcon>
          <VIcon @click="deleteGame(item)">mdi-delete</VIcon>
        </VRow>
      </template>
    </VDataTable>
  </VCard>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { v4 as uuidv4 } from 'uuid'

const headers = [
  { title: 'Title', key: 'title' },
  { title: 'Genre', key: 'genre' },
  { title: 'Start Date', key: 'startDate' },
  { title: 'Finished Date', key: 'finishedDate' },
  { title: 'Actions', key: 'actions', sortable: false },
]

//Test Data
const games = ref([
  {
    title: 'The Legend of Zelda: Breath of the Wild',
    genre: 'Action-Adventure',
    startDate: '2023-01-15',
    finishedDate: '2023-02-10',
    id: uuidv4(),
  },
  { title: 'God of War', genre: 'Action', startDate: '2023-03-05', finishedDate: '2023-03-25' },
  {
    title: 'Red Dead Redemption 2',
    genre: 'Action-Adventure',
    startDate: '2023-04-01',
    finishedDate: '2023-05-15',
    id: uuidv4(),
  },
])

const openDialog = ref(false)
const tilte = ref('')
const genre = ref('')
const startDate = ref('')
const finishedDate = ref('')
const addOrEdit = ref('')
const editItem = ref<any>(null)

//Edit Game
const editGame = (item: any) => {
  openDialog.value = true
  addOrEdit.value = 'Edit'
  editItem.value = item
  tilte.value = item.title
  genre.value = item.genre
  startDate.value = item.startDate
  finishedDate.value = item.finishedDate
}

//Delete Game
const deleteGame = (item: any) => {
  // Remove the game from the list using its id
  games.value = games.value.filter((game) => game.id !== item.id)
}

//Open Add Game Dialog
const addGameDialog = () => {
  openDialog.value = true
  addOrEdit.value = 'Add'
  clearForm()
}

//Close Dialog
const cancelDialog = () => {
  openDialog.value = false
  clearForm()
}

//Submit New Game
const submitAdd = () => {
  games.value.push({
    title: tilte.value,
    genre: genre.value,
    startDate: startDate.value,
    finishedDate: finishedDate.value,
    id: uuidv4(),
  })
  openDialog.value = false
  clearForm()
}

//Save Edits to Game
const saveEdits = () => {
  editItem.value.title = tilte.value
  editItem.value.genre = genre.value
  editItem.value.startDate = startDate.value
  editItem.value.finishedDate = finishedDate.value
  openDialog.value = false
  clearForm()
}

//Clear Form Fields
const clearForm = () => {
  tilte.value = ''
  genre.value = ''
  startDate.value = ''
  finishedDate.value = ''
}
</script>

<style scoped></style>
