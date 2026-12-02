const pokemon = require('../pokemon/pokemon.js');
const pokedex = require('../pokemon/pokedex.js');

function pokemonStructure(client) {
	return Object.assign({}, pokemon, pokedex);
};

module.exports = { pokemonStructure };