const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('test').setDescription('Just a test command'),
	async execute(interaction) {
		// Test log
		console.log(interaction.client.pokemon);

		// Response
	    await interaction.reply({
	    	content: 'This command is an internal api test! :)'
	    });
	}
};