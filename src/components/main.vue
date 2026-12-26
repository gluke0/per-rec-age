<script>
import Dessert from './views/dessert.vue';
import First from './views/first.vue';
import MainFood from './views/mainFood.vue';
import Side from './views/side.vue';
import Starter from './views/starter.vue';
import BackToTop from './views/backToTop.vue';

export default {
   name: "Main",
   data() {
      return {
         searchText: ''
      }
   },
   components: { Starter, First, MainFood, Side, Dessert, BackToTop },
   
   methods: {
      searchRecipes(){
         let searchInput = document.getElementById('searchInput');
         let normalize = (str) => (str || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
         let tokens = normalize(searchInput?.value || this.searchText || '').split(/\s+/).filter(Boolean);
         let recipeCards = document.querySelectorAll('.recipe-card');
         recipeCards.forEach(card =>{
            if (!tokens.length){
               card.classList.remove('hidden');
               return;
            }
            let title = card.querySelector('.recipe-title h3')?.textContent || '';
            let ingredients = card.querySelector('.recipe-ingredients')?.textContent || '';
            let haystack = normalize(title + ' ' + (card.getAttribute('data-recipe') || '') + ' ' + ingredients);
            card.classList.toggle('hidden', !tokens.every(token => haystack.includes(token)));
         });
         // hide category sections left with no matching recipes
         document.querySelectorAll('main.main-wrapper > section[id]').forEach(section =>{
            section.classList.toggle('hidden', !section.querySelector('.recipe-card:not(.hidden)'));
         });
         // explain an empty result instead of showing a blank page
         document.getElementById('noResults')?.classList.toggle('hidden', !!document.querySelector('.recipe-card:not(.hidden)'));
      },
      clearSearch(){
         let searchInput = document.getElementById('searchInput');
         if (searchInput) {
            searchInput.value = '';
         }
         this.searchText = '';
         this.searchRecipes();
      }
   }
};
</script>

<template>
   <main class="main-wrapper" id="top">
      <div class="inputsearch">
         <label for="searchInput">Cerca nel ricettario</label>
         <div class="search-input-wrapper">
            <i class="ri-search-2-line" aria-hidden="true"></i>
            <input v-model="searchText" type="text" id="searchInput" placeholder="Es. pasta, cioccolato..." @input="searchRecipes">
            <button v-if="searchText" type="button" class="clear-search-btn" @click="clearSearch" aria-label="Cancella ricerca">✕</button>
         </div>
      </div>
      <p class="no-results hidden" id="noResults" role="status">Nessuna ricetta trovata. Prova con un ingrediente o un nome diverso.</p>
      <Starter></Starter>
      <First></First>
      <MainFood></MainFood>
      <Side></Side>
      <Dessert></Dessert>
      <BackToTop></BackToTop>
   </main>
</template>
