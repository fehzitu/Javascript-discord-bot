const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('test').setDescription('An test command'),
	async execute(interaction) {
	    await interaction.reply({
	    	content: '**Everything ok**'
	    });
	}
};