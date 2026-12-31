<script>
import { sections } from '../data/recipes.js';
import { badges } from '../data/badges.js';

export default{
   name: "Header",
   data(){
      return{ sections, badges }
   }
};
</script>

<template>
   <header class="site-header">
      <div class="header-inner">
         <a class="brand" href="#top" aria-label="Torna all'inizio">
            <span class="brand-mark">C</span>
            <span>
               <strong>Cheffy</strong>
            </span>
         </a>
         <nav class="menu" aria-label="Categorie ricette">
            <div v-for="section in sections" :key="section.id">
               <a :href="'#' + section.id">{{ section.label }}</a>
            </div>
            <button class="info-nav" type="button" aria-label="Apri legenda alimentare" title="Legenda alimentare">
               <i class="ri-information-line"></i>
               <span>Legenda</span>
            </button>
            <button class="theme-toggle" type="button" aria-label="Attiva tema scuro" title="Tema scuro">
               <i class="ri-moon-line" aria-hidden="true"></i>
               <i class="ri-sun-line" aria-hidden="true"></i>
            </button>
         </nav>
         <div class="info-div hidden">
            <h3>Legenda alimentare</h3>
            <button class="close-x" type="button" aria-label="Chiudi legenda">
               <i class="ri-close-line" aria-hidden="true"></i>
            </button>
            <div class="info-elements">
               <div v-for="(badge, cls) in badges" :key="cls">
                  <span>{{ badge.legend }}:</span> <span :class="cls">{{ badge.label }}</span>
               </div>
            </div>
         </div>
         </div>
   </header>
    
</template>
