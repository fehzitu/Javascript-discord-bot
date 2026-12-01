const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('log').setDescription('Get a full client log'),
	async execute(interaction) {
		// Response
	    await interaction.reply({
	    	content: 'This command is in construction'
	    });
	}
};