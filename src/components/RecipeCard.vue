<script>
const images = import.meta.glob('../assets/food/**/*.webp', {
  eager: true, query: '?url', import: 'default',
});

export default {
  name: 'RecipeCard',
  props: {
    recipe: { type: Object, required: true },
    section: { type: String, default: '' },
  },
  computed: {
    imageUrl() {
      return images[`../assets/food/${this.recipe.image}`];
    },
    searchTerms() {
      const badgeWords = {
        'leg-m': 'carne', 'leg-f': 'pesce', 'leg-veg': 'vegano',
        'leg-v': 'vegetariano', 'leg-af': 'friggitrice ad aria',
      };
      const singular = {
        Antipasti: 'antipasto', Primi: 'primo', Secondi: 'secondo',
        Contorni: 'contorno', Dolci: 'dolce',
      }[this.section] || '';
      const badges = this.recipe.badges
        .map(b => badgeWords[b.class.split(' ')[0]] || '').join(' ');
      return `${this.recipe.keywords} ${this.section} ${singular} ${badges}`.trim();
    },
  },
};
</script>

<template>
  <div class="recipe-card" :data-recipe="searchTerms">
    <div class="recipe-title">
      <h3>{{ recipe.title }}</h3>
    </div>
    <div class="recipe-preview">
      <button class="share-btn" type="button" aria-label="Condividi la ricetta come immagine"><i class="ri-share-line" aria-hidden="true"></i></button>
      <div class="recipe-img">
        <img :src="imageUrl" :alt="recipe.alt" loading="lazy" decoding="async">
      </div>
      <div class="recipe-info-details">
        <span v-for="badge in recipe.badges" :key="badge.class + badge.label" :class="badge.class">{{ badge.label }}</span>
      </div>
      <div class="separator"></div>
      <div class="recipe-ingredients">
        <h4>Ingredienti:</h4>
        <ul class="ingredients-list">
          <li v-for="ingredient in recipe.ingredients" :key="ingredient">{{ ingredient }}</li>
        </ul>
      </div>
      <div class="separator"></div>
      <div class="recipe-process hidden">
        <ul>
          <li v-for="(step, i) in recipe.process" :key="i">{{ step }}</li>
        </ul>
      </div>
      <div class="separator"></div>
      <div class="cook-details hidden">
        <div v-for="note in recipe.cook" :key="note.icon + note.text">
          <i :class="note.icon"></i> {{ note.text }}
        </div>
      </div>
    </div>
  </div>
</template>
