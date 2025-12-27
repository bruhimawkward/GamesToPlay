<template>
  <VOverlay class="align-center justify-center">
    <VContaier>
      <VProgressLinear :height="10" indeterminate :model-value="modelValue" />
      <span>Loading...</span>
    </VContaier>
  </VOverlay>
</template>
<script setup></script>
