const { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } = require('discord.js');

// Create an empty row to add components later
function createEmptyRow() {
	// Create and return our row
	return new ActionRowBuilder();
};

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

// Buttons must be an array of button option, each object will be an button
function createButton(buttons) {
	// Create our default row
	const defaultButton = new ButtonBuilder()
	.setLabel('Join my server')
	.setURL('https://discord.gg/nQcVgTe8zQ')
	.setStyle(ButtonStyle.Link);

	// Check buttons
	if (buttons == undefined || buttons.length == 0) return defaultButton;

	// Save our custom buttons
	const customButtons = [];

	// Customize all buttons
	buttons.forEach(button => {
		// Buttons detail
		let label = button.label || 'No label button❓️';
		let id = button.id || crypto.randomUUID();
		if (!button.id) label = 'No id button❓️'

		// Check if are an empty object
		if (!button.label && !button.id) label = 'No label and id button❓️';

		// Final button
		const finalButton = new ButtonBuilder()
		.setLabel(label)
		.setCustomId(id)
		.setStyle(ButtonStyle.Secondary);

		// Create oue button
		customButtons.push(finalButton);
	});

	// Return our custom buttons
	return customButtons;
};

function createEmbed() {
	// Create our embed
	const defaultEmbed = new EmbedBuilder()
	.setColor('Random')
	.setTitle('Titulo aqui')
	.setURL('https://discord.gg/nQcVgTe8zQ')
	.setAuthor({ name: '<- Click here', iconURL: 'https://i.imgur.com/AfFp7pu.png', url: 'https://discord.gg/nQcVgTe8zQ' })
	.setDescription('Some description here')
	.setThumbnail('https://i.imgur.com/AfFp7pu.png')
	.addFields([{
		name: 'Regular field title', value: 'Some value here'
	}])
	.setImage('https://i.imgur.com/AfFp7pu.png')
	.setTimestamp()
	.setFooter({
		text: 'Some footer text here', iconURL: 'https://i.imgur.com/AfFp7pu.png'
	});

	// Return our embed
	return defaultEmbed;
};

module.exports = {
	createEmptyRow,
    createButtonRow,
    createButton,
    createEmbed
};