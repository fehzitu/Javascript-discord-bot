const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('version').setDescription('Show api version'),
	async execute(interaction) {
		// Default row
		const row = interaction.client.components.createButtonRow();

		// Response
	    await interaction.reply({
	    	content: '**Agatha Api** ``v0.0.1`` ⚜️',
	    	components: [row]
	    });
	}
};