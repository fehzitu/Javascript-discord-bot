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
	// Add Agatha button
	const agathaButton = new ButtonBuilder()
	.setLabel('Add me')
	.setURL('https://discord.com/oauth2/authorize?client_id=1558343046934827042')
	.setStyle(ButtonStyle.Link);

	// Check buttons
	if (buttons == undefined || buttons.length == 0) return [agathaButton];

	// Save our custom buttons
	const customButtons = [];

	// Customize all buttons
	buttons.forEach(button => {
		// Buttons detail
		let label = button.label || 'No label button❓️';
		const id = button.id || crypto.randomUUID();
		if (!button.id) label = 'No id button❓️'

		// Check if are an empty object
		if (!button.label && !button.id) label = 'No label and id button❓️';

		// Final button
		const finalButton = new ButtonBuilder()
		.setLabel(label)
		.setCustomId(id)
		.setStyle(ButtonStyle.Secondary);

		// Create our button
		customButtons.push(finalButton);
	});

	// Return our custom buttons
	return customButtons;
};

// This param must be an object
function createEmbed(embed) {
	// Create our embed
	const defaultEmbed = new EmbedBuilder()
	.setColor('Random')
	.setAuthor({
		name: 'System version: 0.0.1',
		iconURL: 'https://cdn.discordapp.com/avatars/1558343046934827042/c6c2762f101cacf892249f9729592e29.webp?size=2048',
		url: 'https://discord.com/oauth2/authorize?client_id=1558343046934827042'
	})
	.setTitle('Add me to your server!')
	.setURL('https://discord.com/oauth2/authorize?client_id=1558343046934827042')
	.setThumbnail('https://cdn.discordapp.com/avatars/1558343046934827042/c6c2762f101cacf892249f9729592e29.webp?size=2048')
	.setDescription('**Maybe i can help you and you can help me**')
	.addFields([{
		name: '**If you want to help me grow, please contact my administrators**',
		value: '[**b3LL / Kary**](https://discord.com/oauth2/authorize?client_id=1558343046934827042)'
	}])
	.setImage('https://cdn.discordapp.com/banners/1558343046934827042/1cf21ba9bcc0062f73883005c0e0052d.webp?size=2048')
	.setTimestamp()
	.setFooter({
		text: 'Updated',
		iconURL: 'https://cdn.discordapp.com/avatars/1558343046934827042/c6c2762f101cacf892249f9729592e29.webp?size=2048'
	});

	// Check embed
	if (embed == undefined || embed.length == 0) return defaultEmbed;

	// Embed details
	const title = embed[0].title || 'No title embed❓️';
	const desc = embed[0].desc || 'No description embed❓️';

	// Save our custom embed
	const customEmbed = new EmbedBuilder()
	.setTitle(title)
	.setDescription(desc)
	.setTimestamp()
	.setFooter({
		text: 'Updated',
		iconURL: 'https://cdn.discordapp.com/avatars/1558343046934827042/c6c2762f101cacf892249f9729592e29.webp?size=2048'
	});

	// Return our custom embed
	return customEmbed;
};

module.exports = {
	createEmptyRow,
    createButtonRow,
    createButton,
    createEmbed
};