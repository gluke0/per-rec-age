<script >
  import Header from './components/header.vue';
  import Main from './components/main.vue';

  export default{
    name: "App",
    data(){
      return{
      }
    },
  components:{ Header, Main },
};
</script>

<template>
  <Header></Header> 
  <Main></Main>
</template>

<style lang="scss">
@use './style/main.scss';
</style>