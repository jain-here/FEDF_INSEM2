export async function fetchMovies() {
  const response = await fetch('./movies.json');
  return await response.json();
}
