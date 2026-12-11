const { ActionRowBuilder } = require('discord.js');

// Import our custom button
const { createButton } = require('./button.js');

// Row components must be an array, empty or not
function createButtonRow(client) {
	return function(buttons) {
		// Check button
		if (buttons == undefined || buttons == 'default' || buttons.length == 0) return console.log('"Button row" está vazia, adicione alguns botões!');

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

// Button row component example //
/*
const defaultRow = client.components.createButtonRow('default');

const row = client.components.createButtonRow(button);
*/