// Node filesystem imports
const fs = require('node:fs');
const path = require('node:path');

// Function to check if an folder or file exist
function check(type, item) {
	// Falsy check
	if (!type || !item) return console.log('Missing "type" or "path" on json checker');

	// Path system type
	if (type == 'file') {
		// Get file path
		const filePath = path.join(__dirname, `../../${item}.json`);

		// Result
		return fs.existsSync(filePath) && fs.statSync(filePath).isFile()? true: false;
	} else if (type == 'folder') {
		// Get folder path
		const filePath = path.join(__dirname, `../../${item}`);

		// Result
		return fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()? true: false;
	} else {
		return console.log('Invalid type on json checker! Please use "file" or "folder"');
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