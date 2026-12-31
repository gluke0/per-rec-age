<script>
import BackToTop from './views/backToTop.vue';
import RecipeCard from './RecipeCard.vue';
import { sections } from '../data/recipes.js';
import { setCardExpanded } from '../js/cards.js';

export default {
   name: "Main",
   data() {
      return {
         searchText: '',
         sections
      }
   },
   components: { RecipeCard, BackToTop },
   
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
            const match = tokens.every(token => haystack.includes(token));
            card.classList.toggle('hidden', !match);
            if (!match && card.classList.contains('expand')) setCardExpanded(card, false);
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
      <section v-for="section in sections" :key="section.id" :id="section.id">
         <div class="part-container">
            <div class="part-container-header">
               <h2>{{ section.label }}</h2>
            </div>
            <div class="recipe-card-wrapper">
               <RecipeCard v-for="recipe in section.recipes"
                           :key="recipe.title" :recipe="recipe" :section="section.label" />
            </div>
         </div>
      </section>
      <BackToTop></BackToTop>
   </main>
</template>
