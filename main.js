import { fetchMovies } from './movies.js';
import { renderMovies } from './ui.js';

document.addEventListener('DOMContentLoaded', async () => {
  const movies = await fetchMovies();
  renderMovies(movies);
});
