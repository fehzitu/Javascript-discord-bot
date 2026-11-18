const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

// Row components must be an non empty array
function createRow(components) {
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

// Buttons must be an array of button option, each object will be an button
function createButton(buttons) {
	console.log(buttons);
};

module.exports = {
    createRow,
    createButton
};