# 🎬 Movie Listing App (Vue 3 + TypeScript)

A simple movie listing application built with Vue 3 Composition API and TypeScript.  
It allows users to search movies by title, view details, and mark favourites — with persistence using browser storage.

---

## 🚀 Features

- Vue 3 Composition API + TypeScript
- SCSS styling
- Search movies via public API (`https://jsonmock.hackerrank.com/api/movies`)
- Add / remove favourites (stored in `localStorage`)
- Fully componentized (`MovieTable`, `SearchBar`, etc.)
- Unit-tested with **Vitest**, **@vue/test-utils**, and **jsdom**

---

## 🧩 Tech Stack

| Purpose  | Library                          |
| -------- | -------------------------------- |
| Frontend | Vue 3 + Vite + TypeScript        |
| Styling  | SCSS                             |
| Testing  | Vitest + @vue/test-utils + jsdom |
| Hosting  | Firebase (Deploy section below)  |

---

## 🧪 Tests

To run tests locally:

```bash
npm install
npm run test
```

## Local Setup

```bash
git clone https://github.com/Zacrius/movie-listing-vue3.git
cd movie-listing-vue3
npm install
npm run dev
Then open http://localhost:5173 in your browser.
```

## Deployment

```bash
npm run build
firebase deploy
https://movie-listing-vue3.web.app/
```
