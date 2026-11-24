const { ActionRowBuilder } = require('discord.js');

// Import our custom button
const { createButton } = require('./button.js');

// Row components must be an array, empty or not
function createButtonRow(buttons) {
	return function(buttons) {
		// Create our row
		const row = new ActionRowBuilder();
	
		// Get final button
		const finalButton = createButton(buttons);
	
		// Set custom components on rows
		row.addComponents(finalButton.components);
	
		// Register button logics
		for (const [id, logic] of Object.entries(finalButton.logics)) {
			client.buttonHandlers.set(id, logic);
		};
	
		// Return our buttons and logic
		return {
			components: row,
			logics: finalButton.logics
		};
	};
};

module.exports = { createButtonRow };