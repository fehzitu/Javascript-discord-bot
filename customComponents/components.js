const { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } = require('discord.js');

// Row components must be an non empty array
function createRow() {
	// Create row
	const row = new ActionRowBuilder();

	// Return our row
	return row;
};

// Buttons must be an array of button option, each object will be an button
function createButton(buttom) {
	// Default buttons
	const defaultButton = new ButtonBuilder()
	.setDisabled(true)
	.setCustomId('defaultButton')
	.setLabel('❌️')
	.setStyle(ButtonStyle.Secondary);

	// Default link button (temp)
	const defaultLinkButton = new ButtonBuilder()
		.setLabel('Join my server')
		.setURL('https://discord.gg/nQcVgTe8zQ')
		.setStyle(ButtonStyle.Link);
};

module.exports = {
    createRow,
    createButton
};