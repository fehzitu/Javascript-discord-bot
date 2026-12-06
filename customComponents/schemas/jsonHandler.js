// Node filesystem imports
const fs = require('node:fs');
const path = require('node:path');

// Function to check if an folder or file exist
function check(type, item) {
	// Falsy check
	if (!type || !item) return console.log('Missing "type" or "path" on json checker');

	// Get item path
	const filePath = path.join(__dirname, `../../${item}`);

	// File type
	if (type == 'file') {
		return fs.existsSync(filePath) && fs.statSync(filePath).isFile()? true: false;
	};

	// Folder type
	if (type == 'folder') {
		return fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()? true: false;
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