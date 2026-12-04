const { ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } = require('discord.js');

// Create an modal to show
function createModal(client) {
	return function() {
		// Default modal
		const defaultModal = new ModalBuilder()
		.setCustomId('defaultModal')
		.setTitle(`👀 Watching ${client.guilds.cache.size} servers\n🎮 Playing with ${client.guilds.cache.reduce((total, guild) => total + guild.memberCount, 0).toLocaleString('pt-BR')} users\n💜 Agatha.gg`);
	
		// Minimal modal requirements
		const input = new TextInputBuilder()
		    .setCustomId('defaultModalLabel')
		    .setLabel('Say something here:')
		    .setStyle(TextInputStyle.Short)
		    .setRequired(false);
	
		// Modal row
		const row = new ActionRowBuilder()
		    .addComponents(input);
	
		// Adding modal components
		defaultModal.addComponents(row);
	
		// Return our modal
		return defaultModal;
	};
};

module.exports = { createModal };