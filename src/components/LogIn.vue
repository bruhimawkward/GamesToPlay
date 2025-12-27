<template>
  <VContainer class="ma-0 pa-2">
    <VTextField v-model="emailAddress" label="Email" clearable />
    <VTextField v-model="password" label="Password" clearable />
    <VRow>
      <VCol class="justify-start">
        <VBtn color="red" @click="closingDialog">Cancel</VBtn>
      </VCol>
      <VCol class="d-flex justify-end">
        <VBtn color="green" @click="logIn">Log In</VBtn>
      </VCol>
    </VRow>
  </VContainer>
</template>
<script lang="ts" setup>
import { ref } from 'vue'
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'

const emailAddress = ref('')
const password = ref('')
const errorMessage = ref('')

const emit = defineEmits(['closeDialog', 'logIn'])

function closingDialog() {
  //clears inputs and closes the dialog
  emit('closeDialog')
}

function logIn() {
  //log in logic here
  const auth = getAuth()
  signInWithEmailAndPassword(auth, emailAddress.value, password.value)
    .then((userCredential) => {
      // Signed in
      const user = userCredential.user
      console.log('User logged in:', user.email)
    })
    .catch((error) => {
      const errorCode = error.code
      switch (errorCode) {
        case 'auth/invalid-email':
          errorMessage.value = 'Invalid email'
          break
        case 'auth/user-disabled':
          errorMessage.value = 'User account has been disabled.'
          break
        case 'auth/user-not-found':
          errorMessage.value = 'User Email Not Found.'
          break
        case 'auth/wrong-password':
          errorMessage.value = 'User password is incorrect.'
          break
        default:
          errorMessage.value = 'An unknown error occurred.'
      }
      console.error('Error logging in:', errorCode, errorMessage)
    })
  emit('logIn')
}
</script>
<style scoped></style>
