// Node default file system
const fs = require('node:fs');

// Our default system folders
const folders = ['database', 'pokemonDatabase', 'events', 'commands'];

// Execute some functions for all folders
folders.forEach(folder => {
	// Check log
	console.log(`Checking "${folder}" folder status`);

	// Check if folders exists
	if (fs.existsSync(folder) && fs.statSync(folder).isDirectory()) {
		console.log(`Folder "${folder}" exists`);
	} else {
		console.log(`Missing "${folder}", creating one\nFolder "${folder}" created`);

		// Create folder
		fs.mkdirSync(folder, { recursive: true });
	};
});