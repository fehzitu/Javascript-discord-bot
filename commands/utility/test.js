const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('test').setDescription('Test command'),
	async execute(interaction) {
		// Response
	    await interaction.reply({
	    	content: '⚜️',
	    });
	}
};