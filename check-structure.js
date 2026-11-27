// Node default file system
const fs = require('node:fs');

// Our default system folders
const folders = ['database', 'events', 'commands'];

folders.forEach(item => {
	console.log('Checking:', item);
});