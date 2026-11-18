const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

// Row components must be an non empty array
function createButtonRow(components) {
	// Create row
	const row = new ActionRowBuilder();

	// Check if components are an empty array or undefined
	if (components == undefined) return row.addComponents(createButton());
	if (components.length == 0) return row.addComponents(createButton());

	// Send custom buttons
	row.addComponents(createButton(components));

	// Return our row
	return row;
};

// Buttons must be an array of button option, each object will be an button
function createButton(buttons) {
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
	if (buttons == undefined) return defaultButtons;
	if (buttons.length == 0) return defaultButtons;

	// Save our custom buttons
	const customButtons = [];

	// Create our custom buttons
	buttons.forEach(button => {
		// Custom button data
		const id = button.id || crypto.randomUUID();
		let label = button.label || 'No label button❓️';

		// Custom object keys
		if (button.id == undefined) label = 'No id button❓️';
		if (button.id == undefined && button.label == undefined || button.label == '') {
			label = 'No label and id button❓️'
		};

		// Finish button
		const finishedButton = new ButtonBuilder()
		.setCustomId(id)
		.setLabel(label)
		.setStyle(ButtonStyle.Secondary);

		// Link button
		if (button.url) finishedButton.setURL(button.url).setStyle(ButtonStyle.Link);

		// Send button
		customButtons.push(finishedButton);
	});

	// Return our custom buttons
	return customButtons;
};

module.exports = {
    createButtonRow,
    createButton
};