<template>
  <VAppBar>
    <VRow>
      <VCol>
        <!-- <VBtn icon="mdi-menu" variant="text" class="me-4" /> -->
        <VBtn text="Game To Play" href="/" class="text-h6 font-weight-bold" />
      </VCol>
    </VRow>
    <VBtn @click="openLogInDialog">{{ logInOrLogOut }}</VBtn>

    <VDialog v-model="logInDialog" max-width="600px">
      <VCard v-if="!userLoggedIn" class="pa-4">
        <LogIn @closeDialog="closeDialog" @logIn="logInUser" />
      </VCard>
      <VRow v-else>
        <VCard>
          <VRow class="pa-2 ma-0">
            <VContainer class="d-flex justify-center pa-0 ma-0">
              <span>Are you sure you want to log out?</span>
            </VContainer>
            <VContainer class="d-flex justify-center pa-0 ma-0">
              <VBtn color="red" class="mt-3 mr-3" @click="closeDialog">No</VBtn>
              <VBtn color="green" class="mt-3" @click="logOut">Yes</VBtn>
            </VContainer>
          </VRow>
        </VCard>
      </VRow>
    </VDialog>
  </VAppBar>
</template>

<script setup>
// 3rd Party Imports
import { onMounted, ref } from 'vue'

// Component Imports
import LogIn from './LogIn.vue'
import LoadingLabel from './LoadingLabel.vue'

// Firebase Imports
import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth'

let userLoggedIn = ref(false)
let auth
const logInOrLogOut = ref('')
const isLoading = ref(true)

// State for log in dialog
const logInDialog = ref(false)

onMounted(() => {
  isLoading.value = true
  auth = getAuth()
  onAuthStateChanged(auth, (user) => {
    if (user) {
      userLoggedIn.value = true
      console.log('User is logged in:', user.email)
      checkUserLoggedIn()
    } else {
      userLoggedIn.value = false
      console.log('No user is logged in')
      checkUserLoggedIn()
    }
  })
  isLoading.value = false
})

// Opens the log in dialog
function openLogInDialog() {
  logInDialog.value = true
}

// Closes the log in dialog
function closeDialog() {
  logInDialog.value = false
}

// Closes the dialog and refreshes the page
function closeDialogAndRefresh() {
  logInDialog.value = false
  window.location.reload()
}

//Checks if user is logged in
function checkUserLoggedIn() {
  // Logic to check if user is logged in
  console.log('Checking user logged in status...', userLoggedIn.value)
  if (userLoggedIn.value) {
    logInOrLogOut.value = 'Log Out'
  } else {
    logInOrLogOut.value = 'Log In'
  }
}

function logOut() {
  signOut(auth)
    .then(() => {
      console.log('User signed out successfully')
    })
    .catch((error) => {
      console.error('Error signing out:', error)
    })
  checkUserLoggedIn()
  closeDialogAndRefresh()
}

function logInUser() {
  console.log('User logged in successfully')
  logInDialog.value = false
  checkUserLoggedIn()
  closeDialogAndRefresh()
}
</script>
