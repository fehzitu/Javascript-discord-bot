const { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } = require('discord.js');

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
	.setDisabled(true)
	.setCustomId('defaultButton')
	.setLabel('❌️')
	.setStyle(ButtonStyle.Secondary);

	// Default link button (temp)
	const defaultLinkButton = new ButtonBuilder()
		.setLabel('Join our server')
		.setURL('https://discord.gg/nQcVgTe8zQ')
		.setStyle(ButtonStyle.Link);

	// Check if buttons are an empty array
	if (buttons == undefined || buttons.length == 0) {
		// Return 2 default buttons
		return buttons = [defaultButton, defaultLinkButton];
	};

	// Create an button for each button on array
	buttons.forEach(button => {
		// Get button data
		const id = button.id || `${crypto.randomUUID()}`;
		const label = button.label || '❓️';
		const style = buttons.style || ButtonStyle.Secondary;

		// Finish and return everything
		const btn = new ButtonBuilder()
		.setCustomId(id)
		.setLabel(label)
		.setStyle(style);

		// Send the button to the array
		buttons.push(btn);
	});

	// Return our buttons
	return buttons;
};

function createEmbed() {
    // Default embed
    const defaultEmbed = new EmbedBuilder()
    .setColor(0x0099ff)
	.setTitle('Some title')
	.setURL('https://discord.js.org/')
	.setAuthor({ name: 'Some name', iconURL: 'https://i.imgur.com/AfFp7pu.png', url: 'https://discord.js.org' })
	.setDescription('Some description here')
	.setThumbnail('https://i.imgur.com/AfFp7pu.png')
	.addFields([
		{ name: 'Regular field title', value: 'Some value here' },
		{ name: '\u200B', value: '\u200B' },
		{ name: 'Inline field title', value: 'Some value here', inline: true },
		{ name: 'Inline field title', value: 'Some value here', inline: true }
	])
	.addFields({ name: 'Inline field title', value: 'Some value here', inline: true })
	.setImage('https://i.imgur.com/AfFp7pu.png')
	.setTimestamp()
	.setFooter({ text: 'Some footer text here', iconURL: 'https://i.imgur.com/AfFp7pu.png' });

	// Return our embed
	return defaultEmbed;
};

module.exports = {
    createRow,
    createButton,
    createEmbed
};