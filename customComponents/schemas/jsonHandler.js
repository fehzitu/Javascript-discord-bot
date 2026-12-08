// Node filesystem imports
const fs = require('node:fs');
const path = require('node:path');

// Function to check if an folder or file exist
function check(type, item) {
	// Falsy check
	if (!type || !item) return console.log('Missing "type" or "path" on json checker');

	// Path system type
	if (type == 'discord') {
		// Get item path
		const filePath = path.join(__dirname, `../../database/${item}.json`);

		// Result
		return fs.existsSync(filePath) && fs.statSync(filePath).isFile()? true: false;
	} else if (type == 'pokemon') {
		// Get item path
		const filePath = path.join(__dirname, `../../pokemonDatabase/${item}.json`);

		// Result
		return fs.existsSync(filePath) && fs.statSync(filePath).isFile()? true: false;
	} else {
		return console.log('Invalid type on json checker! Please use "discord" or "pokemon"');
	};
};

function save() {};

function load() {};

const jsonHandler = {
	check: check,
	save: save,
	load: load
};

module.exports = { jsonHandler };