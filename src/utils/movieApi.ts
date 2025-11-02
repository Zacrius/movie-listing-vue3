const BASE_URL = "https://jsonmock.hackerrank.com/api/";

export async function fetchMoviesFromApi(title = "", page = 1) {
  const url = `${BASE_URL}movies/search/?Title=${encodeURIComponent(
    title
  )}&page=${page}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP error ${response.status}`);
  }

  return await response.json();
}
