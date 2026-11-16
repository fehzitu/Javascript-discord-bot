const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

// Row components must be an non empty array
function createRow(components) {
	// Create row
	const row = new ActionRowBuilder();

	// Check if components are empty
	components == undefined || components.length == 0? row.addComponents(createButton()): components.map(component => {
		row.addComponents(component);
	});

	// Return our row
	return row;
};

// Buttons must be an array of button option, each object will be an button
function createButton(buttons) {
	// Default buttons
	const defaultButton = new ButtonBuilder()
		.setCustomId('defaultButton')
		.setLabel('❌️')
		.setStyle(ButtonStyle.Secondary);

	// Default link button (temp)
	const defaultLinkButton = new ButtonBuilder()
		.setLabel('Join our server')
		.setURL('https://discord.gg/nQcVgTe8zQ')
		.setStyle(ButtonStyle.Link);
	
	buttons = [defaultButton, defaultLinkButton];

	return buttons;
};

function createEmbed() {
    console.log('Ok create embed');
};

module.exports = {
    createEmbed,
    createRow,
    createButton
};