<template>
  <button type="button" class="back-to-top" :class="{ visible: show }" @click="backToTop" aria-label="Torna su">
    <i class="ri-arrow-up-line" aria-hidden="true"></i>
  </button>
</template>

<script>
  export default {
    name: 'backToTop',
    data() {
      return { show: false };
    },
    mounted() {
      this.onScroll();
      window.addEventListener('scroll', this.onScroll, { passive: true });
    },
    beforeUnmount() {
      window.removeEventListener('scroll', this.onScroll);
    },
    methods: {
      onScroll() {
        this.show = window.scrollY > 600;
      },
      backToTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };
</script>
