const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('version').setDescription('Show api version'),
	async execute(interaction) {
		// Create our default embed
		const embed = interaction.client.components.createEmbed();

		// Default row
		const row = interaction.client.components.createButtonRow();

		// Response
	    const response = await interaction.reply({
	    	embeds: [embed],
	    	components: [row],
	    	// withResponse is a param to add reacrions
	    	withResponse: true
	    });

		// Get message resource from interaction response
		const { message } = response.resource;

	    // Add reactions to message
	    message.react('❤️');
	    //message.react('👑');
	    //message.react('✨');
	    //message.react('🪐');
	    //message.react('💫');
	}
};