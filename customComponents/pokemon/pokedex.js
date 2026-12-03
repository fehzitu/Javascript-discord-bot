// Pokedex main functions
function getPokemon(pokemon) {
	console.log('get pokemon on pokedex');
};

// Create an full pokedex
const pokedex = {
	pokemon: getPokemon
};

module.exports = { pokedex };