const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

function createEmbed() {
    console.log('Ok create embed');
};

// Row components must be an non empty array
function createRow(components) {
	// Create row
	const row = new ActionRowBuilder();

	// Default button (temp)
	const defaultButton = new ButtonBuilder()
		.setDisabled(true)
		.setCustomId('defaultButton')
		.setLabel('discord.js docs')
		.setStyle(ButtonStyle.Success);

	// Default link button (temp)
	const defaultLinkButton = new ButtonBuilder()
		.setDisabled(true)
		.setLabel('discord.js docs')
		.setURL('https://discord.js.org')
		.setStyle(ButtonStyle.Link);

	// Check if components are empty
	!components.length == 0? components.map(component => {
		row.addComponents(component);
	}): row.addComponents([defaultButton, defaultLinkButton]);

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