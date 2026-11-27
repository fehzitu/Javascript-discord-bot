// Node default file system
const fs = require('node:fs');

// Our default system folders
const folders = ['database', 'events', 'commands'];

// Execute some functions for all folders
folders.forEach(item => {
	// Check log
	console.log(`Checking: ${item} folder`);

	// Check if folders exists
	if (fs.existsSync(item) && fs.statSync(item).isDirectory()) {
		console.log(`Folder "${item}" exists`);
	} else {
		console.log(`Missing ${item} folder, creating one`);

		// Create folder
		fs.mkdirSync(item, { recursive: true });
	};
});

console.log('');