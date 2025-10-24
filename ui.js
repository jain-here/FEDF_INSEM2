export function renderMovies(movies) {
  const movieList = document.getElementById('movie-list');
  movieList.innerHTML = '';
  
  movies.forEach((movie, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${movie.title}</strong>
      <p>Genre: ${movie.genre}</p>
      <p>Rating: ${movie.rating}/10</p>
      <p>Status: ${movie.availability}</p>
    `;
    movieList.appendChild(li);
  });
}


