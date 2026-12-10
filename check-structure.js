// Node default file system
const fs = require('node:fs');

// Our default system folders
const folders = ['database', 'events', 'commands'];

// Execute some functions for all folders
folders.forEach(folder => {
	// Check log
	console.log(`Checando a pasta "${folder}"`);

	// Check if folders exists
	if (fs.existsSync(folder) && fs.statSync(folder).isDirectory()) {
		console.log(`A pasta "${folder}" existe`);
	} else {
		console.log(`Está faltando a pasta "${folder}", criando uma\nPasta "${folder}" criada`);

		// Create folder
		fs.mkdirSync(folder, { recursive: true });
	};
});