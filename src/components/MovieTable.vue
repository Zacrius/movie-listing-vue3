<script setup lang="ts">
import type { Movie } from "@/types/movie";
import { computed } from "vue";

const props = defineProps<{
  movies: Movie[];
  favorites: Movie[];
  toggleFavorite: (movie: Movie) => void;
  showFavorite?: boolean;
}>();

const favoriteIds = computed(
  () => new Set(props.favorites.map((f) => f.imdbID))
);

function isFavorite(movie: Movie) {
  return favoriteIds.value.has(movie.imdbID);
}
</script>

<template>
  <div class="movie-table-container">
    <table class="movie-table" v-if="movies && movies.length">
      <thead>
        <tr>
          <th>Title</th>
          <th>Year</th>
          <th>IMDB ID</th>
          <th v-if="props.showFavorite">⭐</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="m in props.movies" :key="m.imdbID">
          <td>{{ m.Title }}</td>
          <td>{{ m.Year }}</td>
          <td>{{ m.imdbID }}</td>
          <td v-if="props.showFavorite" class="favorite-cell">
            <button
              class="star-btn"
              @click="props.toggleFavorite(m)"
              :aria-pressed="isFavorite(m)"
              :title="isFavorite(m) ? 'Unfavorite' : 'Favorite'"
            >
              <span :class="['star', isFavorite(m) ? 'filled' : '']">★</span>
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-else class="empty">No movies to show.</p>
  </div>
</template>

<style scoped lang="scss">
.movie-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 1rem;

  th,
  td {
    padding: 0.75rem;
    border-bottom: 1px solid #e9e9e9;
    text-align: left;
  }

  .favorite-cell {
    text-align: center;
  }

  .star-btn {
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 0;
    font-size: 1.15rem;
  }

  .star {
    color: #ccc;
    transition: color 0.15s ease;
  }
  .star.filled {
    color: gold;
  }
  .star-btn:hover .star:not(.filled) {
    color: #f0b400;
  }
}

.empty {
  color: #777;
  text-align: center;
  padding: 1rem 0;
}
</style>
