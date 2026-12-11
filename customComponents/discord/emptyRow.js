const { ActionRowBuilder } = require('discord.js');

// Create an empty row to add components later
function createEmptyRow() {
	// Create and return our row
	return new ActionRowBuilder();
};

module.exports = { createEmptyRow };

// Empty row component example //
/*
const row = client.components.createEmptyRow();
*/