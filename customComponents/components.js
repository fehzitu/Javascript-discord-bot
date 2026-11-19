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
	.setAuthor({
		name: 'Agatha',
		iconURL: 'https://cdn.discordapp.com/avatars/1558343046934827042/c6c2762f101cacf892249f9729592e29.webp?size=2048',
		url: 'https://discord.com/oauth2/authorize?client_id=1558343046934827042'
	})
	.setTitle('Add me to your server!')
	.setURL('https://discord.com/oauth2/authorize?client_id=1558343046934827042')
	.setThumbnail('https://cdn.discordapp.com/avatars/1558343046934827042/c6c2762f101cacf892249f9729592e29.webp?size=2048')
	.setDescription('**Maybe I can help you and you can help me**')
	.addFields([{
		name: '**If you want to help me grow, please contact our server administrators**',
		value: '[**Join by clicking here**](https://discord.gg/nQcVgTe8zQ)'
	}])
	.setImage('https://cdn.discordapp.com/banners/1558343046934827042/07c0d48a3a296ffad55a5dea45c1b6d5.webp?size=2048')
	.setTimestamp()
	.setFooter({
		text: 'Updated',
		iconURL: 'https://cdn.discordapp.com/avatars/1558343046934827042/c6c2762f101cacf892249f9729592e29.webp?size=2048'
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