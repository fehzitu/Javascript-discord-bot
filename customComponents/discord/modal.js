const { ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } = require('discord.js');

// Create an modal to show
function createModal(client) {
	return function(modal) {
		// Default modal
		const defaultModal = new ModalBuilder()
		.setCustomId('defaultModal')
		.setTitle(`Agatha.gg ${client.guilds.cache.reduce((total, guild) => total + guild.memberCount, 0).toLocaleString('pt-BR')} users ✨️`);

		// Minimal modal requirements
		const defaultInput = new TextInputBuilder()
		.setCustomId('defaultModalLabel')
		.setLabel('Say something to Agatha here:')
		.setStyle(TextInputStyle.Short)
		.setRequired(true);

		// Adding modal components
		defaultModal.addComponents(new ActionRowBuilder()
		.addComponents(defaultInput));

		// Check modal
		if (modal == undefined || modal.length == 0 || modal == {}) return defaultModal;

		// Modal detail
		let title = modal.title || 'No title modal❓️';
		const id = modal.id || 'noId';
		if (!modal.id) title = 'No id modal❓️'

		// Check if are an empty object
		if (!modal.title && !modal.id) title = 'No title and id modal❓️';

		// Final modal
		const finalModal = new ModalBuilder()
		.setCustomId(id)
		.setTitle(title);

		// Custom modal input
		const customInput = new TextInputBuilder()
		.setCustomId(id)
		.setLabel('Say anything:')
		.setStyle(TextInputStyle.Short)
		.setRequired(true);
		
		// Check modal labels
		if (modal.fields && modal.fields.length >= 1) {
			let tempComponents = [];

			// Adding dynamic itens to label
			modal.fields.forEach((field, index) => {
				// Get custom input style
				let inputStyle;
				if (field.style == 'long') {
					inputStyle = TextInputStyle.Paragraph;
				} else {
					inputStyle = TextInputStyle.Short;
				};

				tempComponents.push(new ActionRowBuilder()
				.addComponents(new TextInputBuilder()
				.setCustomId(`${index + 1}:${field.label}`)
				.setLabel(field.label)
				.setPlaceholder(field.placeholder?? '')
				.setStyle(inputStyle)
				.setRequired(true)));
			});

			// Adding modal components
			finalModal.addComponents(tempComponents);
		} else {
			// Adding modal components
			finalModal.addComponents(new ActionRowBuilder()
			.addComponents(customInput));
		};

		// Return our custom modal
		return finalModal;
	};
};

module.exports = { createModal };