const { ButtonBuilder, ButtonStyle } = require('discord.js');

// Buttons must be an array of button option, each object will be an button
function createButton(buttons) {
	// Add Agatha button
	const agathaButton = new ButtonBuilder()
	.setLabel('Me adicione')
	.setURL('https://discord.com/oauth2/authorize?client_id=1558343046934827042')
	.setStyle(ButtonStyle.Link);

	// Check buttons
	if (buttons == 'default' || buttons == undefined || buttons.length == 0) return {
		components: [agathaButton],
		logics: {}
	};

	// Save our custom buttons
	const components = [];
    const logics = {};

	// Customize all buttons
	buttons.forEach(button => {
		// Buttons detail
		let label = button.label || 'Botão sem label m❓️';
		const id = button.id || crypto.randomUUID();
		if (!button.id) label = 'Botão sem id❓️'

		// Check if are an empty object
		if (!button.label && !button.id) label = 'Botão sem id e sem label❓️';

		// Final button
		const finalButton = new ButtonBuilder()
		.setLabel(label)
		.setCustomId(id)
		.setStyle(ButtonStyle.Secondary);

       // Store logic
        if (typeof button.logic == 'function') {
            logics[id] = button.logic;
        };

		// Create our button
		components.push(finalButton);
	});

	// Return our custom buttons
	return { components, logics };
};

module.exports = { createButton };

// Button component example //
/*
const defaultButton = client.components.createButton('default');

const button = client.components.createButton({
	label: 'buttonTextHere',
	id: 'buttonIdHere',
	logic: async (interaction) => {
		// Response example
		await interaction.reply('Button response')
	}
});
*/