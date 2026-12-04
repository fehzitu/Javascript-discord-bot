// Node filesystem imports
const fs = require('node:fs');
const path = require('node:path');

// Function to check if an folder or file exist
function check(type, file) {
	// Dynamic file path
	let filePath;

	// Check filepath type
	if (type == 'discord') filePath = path.join(__dirname, `../../database/${file}`);
	if (type == 'pokemon') filePath = path.join(__dirname, `../../pokemonDatabase/${file}`);

	// Check if the file exists and if are an file
	fs.existsSync(filePath) && fs.statSync(filePath).isFile()? true: false;
};

function save(type, file, data) {
	// Dynamic file path
	let filePath;

	// Check filepath type
	if (type == 'discord') filePath = path.join(__dirname, `../../database/${file}`);
	if (type == 'pokemon') filePath = path.join(__dirname, `../../pokemonDatabase/${file}`);

	// Check for errors
	if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) return;

	// Create file
	fs.writeFileSync(filePath, JSON.stringify(data, null, 4));
};

function load(type, file) {
	// Loaded data
	let data;

	// Dynamic file path
	let filePath = path.join(__dirname, `../../database/${file}`);

	// Check filepath type and load
	if (type == 'discord') {
		filePath = path.join(__dirname, `../../database/${file}`);

		// Check if file exist
		if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) data = require(`${filePath}`);
	};

	if (type == 'pokemon') {
		filePath = path.join(__dirname, `../../pokemonDatabase/${file}`);

		// Check if file exist
		if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) data = require(`${filePath}`);
	};
};

const jsonHandler = {
	check: check,
	save: save,
	load: load
};

module.exports = { jsonHandler };