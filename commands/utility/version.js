const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('versão').setDescription('Mostra a versão da Agatha'),
	async execute(interaction) {
		// Create our default embed
		const embed = interaction.client.components.createEmbed();

		// Default row
		const row = interaction.client.components.createButtonRow('default');

		// Response
	    await interaction.reply({
	    	embeds: [embed],
	    	components: [row.components]
	    });
	}
};