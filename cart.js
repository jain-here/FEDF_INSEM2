let cart = [];

export function addToCart(movie) {
  cart.push(movie);
}

export function removeFromCart(index) {
  cart.splice(index, 1);
}

export function getCart() {
  return cart;
}

export function calculateTotal() {
  return cart.reduce((total, movie) => total + movie.rating, 0).toFixed(2);
}

export function clearCart() {
  cart = [];
}
