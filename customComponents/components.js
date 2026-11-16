const { ActionRowBuilder } = require('discord.js');

function createEmbed() {
    console.log('Ok create embed');
};

// Row components must be an non empty array
function createRow(components) {
	// Create row
	let row = new ActionRowBuilder();
	
	// Check if components are empty
	components.length == 0? row = ['empty array']: components.map(component => {
		row.addComponents(component);
	});

	// Return our row
	return row;
};

function createButton() {
    console.log('Ok create button');
};

module.exports = {
    createEmbed,
    createRow,
    createButton
};