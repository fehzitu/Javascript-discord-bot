const { ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } = require('discord.js');

// Create a modal to show
function createModal(client) {
	return function(modal) {
		// Default modal
		const defaultModal = new ModalBuilder()
		.setCustomId('defaultModal')
		.setTitle(`Agatha.gg ${client.guilds.cache.reduce((total, guild) => total + guild.memberCount, 0).toLocaleString('pt-BR')} usuários ✨️`);

		// Minimal modal requirements
		const defaultInput = new TextInputBuilder()
		.setCustomId('defaultModalLabel')
		.setLabel('Diga algo para Agatha aqui:')
		.setStyle(TextInputStyle.Short)
		.setRequired(true);

		defaultModal.addComponents(
			new ActionRowBuilder().addComponents(defaultInput)
		);

		// Check modal
		if (!modal || modal == 'default' || Object.keys(modal).length === 0) return defaultModal;

		// Modal detail
		let title = modal.title || 'Modal sem título❓️';
		const id = modal.id || 'noId';

		if (!modal.id) title = 'Modal sem id❓️';
		if (!modal.title && !modal.id) title = 'Modal sem título e sem id❓️';

		// Final modal
		const finalModal = new ModalBuilder()
		.setCustomId(id)
		.setTitle(title);

		// Custom modal input
		const customInput = new TextInputBuilder()
		.setCustomId(id)
		.setLabel('Diga algo:')
		.setStyle(TextInputStyle.Short)
		.setRequired(true);

		// Check modal fields
		if (modal.fields && modal.fields.length >= 1) {
			const tempComponents = [];

			// Adding dynamic items to fields
			modal.fields.forEach((field, index) => {
				const inputStyle = field.style === 'long'
					? TextInputStyle.Paragraph
					: TextInputStyle.Short;

				tempComponents.push(
					new ActionRowBuilder().addComponents(
						new TextInputBuilder()
						.setCustomId(`${index + 1}:${field.label}`)
						.setLabel(field.label)
						.setPlaceholder(field.placeholder ?? '')
						.setStyle(inputStyle)
						.setRequired(field.required ?? true)
					)
				);
			});

			finalModal.addComponents(tempComponents);
		} else {
			finalModal.addComponents(
				new ActionRowBuilder().addComponents(customInput)
			);
		};

		// Register modal logic
		if (typeof modal.logic === 'function' && modal.id) {
			client.modalHandlers.set(id, modal.logic);
		};

		return finalModal;
	};
};

module.exports = { createModal };

// Modal component example //
/*
const defaultModal = client.components.createModal('default');

const modal = client.components.createModal({
	id: 'modalIdHere',
	title: 'modalTitleHere',
	fields: [{
		label: Field 1,
		placeholder: Placeholder text input,
		style: 'short'
	}, {
		label: Field 2,
		placeholder: Placeholder text input,
		style: 'long'
	}],
	logic: async (interaction) => {
		// Response example
		await interaction.reply('Modal response')
	}
});
*/