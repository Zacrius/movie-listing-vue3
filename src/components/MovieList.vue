<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useMovies } from "@/composables/useMovies";
import SearchBar from "@/components/SearchBar.vue";
import MovieTable from "@/components/MovieTable.vue";
import type { Movie } from "@/types/movie";
import { useLocalStorage } from "@/composables/useLocalStorage";

const { movies, loading, error, fetchMovies, currentPage, totalPages } =
  useMovies();

const favorites = useLocalStorage<Movie[]>("favorites", []);

const searchQuery = ref("");

onMounted(() => {
  fetchMovies("", 1);
});

function handleSearch(query: string) {
  searchQuery.value = query;
  fetchMovies(query, 1);
}

function toggleFavorite(movie: Movie) {
  const exists = favorites.value.find((f) => f.imdbID === movie.imdbID);
  if (exists) {
    favorites.value = favorites.value.filter((f) => f.imdbID !== movie.imdbID);
  } else {
    favorites.value = [movie, ...favorites.value];
  }
}

function goToPage(page: number) {
  if (page < 1 || page > totalPages.value) return;
  fetchMovies(searchQuery.value || "", page);
}

function jumpToPage(offset: number) {
  const targetPage = currentPage.value + offset;
  if (targetPage < 1 || targetPage > totalPages.value) return;
  fetchMovies(searchQuery.value || "", targetPage);
}
</script>

<template>
  <section class="movie-list">
    <h2>Favorites List</h2>
    <MovieTable
      v-if="favorites.length"
      :movies="favorites"
      :favorites="favorites"
      :toggle-favorite="toggleFavorite"
      :show-favorite="true"
    />
    <p v-else class="empty">No favorites yet. Star movies to save them here.</p>

    <h2>🎬 Movie Listing</h2>

    <SearchBar @search="handleSearch" />

    <div v-if="loading" class="loading">Loading movies...</div>
    <div v-else-if="error" class="error">{{ error }}</div>

    <MovieTable
      v-else
      :movies="movies"
      :favorites="favorites"
      :toggle-favorite="toggleFavorite"
      :show-favorite="true"
    />

    <div class="pagination">
      <button
        class="pagination__btn"
        @click="jumpToPage(-10)"
        :disabled="currentPage <= 10"
      >
        &laquo;
      </button>
      <button
        class="pagination__btn"
        :disabled="currentPage === 1 || loading"
        @click="goToPage(currentPage - 1)"
      >
        < Prev
      </button>

      <div class="pagination__info">
        Page {{ currentPage }} of {{ totalPages }}
      </div>

      <button
        class="pagination__btn"
        :disabled="currentPage === totalPages || loading"
        @click="goToPage(currentPage + 1)"
      >
        Next >
      </button>
      <button
        class="pagination__btn"
        @click="jumpToPage(10)"
        :disabled="currentPage + 10 > totalPages"
      >
        &raquo;
      </button>
    </div>
  </section>
</template>

<style scoped lang="scss">
.movie-list {
  max-width: 600px;
  margin: 2rem auto;
  padding: 0 1rem;

  h2 {
    margin: 1rem 0 0.5rem;
  }

  .loading,
  .error,
  .empty {
    text-align: center;
    color: #666;
    margin: 0.75rem 0;
  }

  .error {
    color: #ff4d4f;
  }

  .pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 1.5rem;
    gap: 1rem;
    flex-wrap: wrap;

    &__btn {
      background: #2563eb;
      color: white;
      border: none;
      padding: 0.6rem 1.2rem;
      border-radius: 0.5rem;
      cursor: pointer;
      font-weight: 500;
      transition: background 0.2s ease;

      &:hover:not(:disabled) {
        background: #1e4fd8;
      }
    }
    button:disabled {
      background: #ccc;
      cursor: not-allowed;
    }

    &__info {
      font-weight: 500;
      color: #444;
    }
  }
}
</style>
