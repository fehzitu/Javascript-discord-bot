const { ActionRowBuilder } = require('discord.js');

// Import our custom button
const { createButton } = require('./button.js');

// Row components must be an array, empty or not
function createButtonRow(buttons) {
	// Create our row
	const row = new ActionRowBuilder();

	// Get final button
	const finalButton = createButton(buttons);

	// Return our custom row with custom components
	row.addComponents(finalButton.components);

	// Return our buttons and logic
	return {
		components: row,
		logics: finalButton.logics
	};
};

module.exports = { createButtonRow };