const { ActionRowBuilder } = require('discord.js');

// Import our custom button
const { createButton } = require('./button.js');

// Row components must be an array, empty or not
function createButtonRow(components) {
	// Create our row
	const row = new ActionRowBuilder();

	// Check components
	if (components == undefined || components.length == 0) {
		// Add components to our row
		row.addComponents(createButton());

		// Return our custom row
		return row;
	};

	// Return our custom row with custom components
	return row.addComponents(createButton(components));
};

module.exports = { createButtonRow };