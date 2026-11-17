const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

// Row components must be an non empty array
function createRow(components) {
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

	// Create row
	const row = new ActionRowBuilder();

	// Check if components are an empty array or undefined
	if (components == undefined) return row.addComponents([defaultButton, defaultLinkButton]);

	if (components.length == 0) row.addComponents([defaultButton, defaultLinkButton]);

	// Return our row
	return row;
};

// Buttons must be an array of button option, each object will be an button
function createButton(buttons) {
/*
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

	// All default buttons
	const defaultButtons = [defaultButton, defaultLinkButton];

	// Check if components are an empty array or undefined
	if (buttons.length == 0 || buttons == undefined) return defaultButtons;
*/
};

module.exports = {
    createRow,
    createButton
};