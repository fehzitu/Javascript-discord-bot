// This module.exports is how you export data in Node.js so that you can require() it in other files
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    // At a minimum, the definition of a slash command must have a name and a description
	data: new SlashCommandBuilder().setName('commandName').setDescription('Command description!'),

	// The simplest way to acknowledge and respond to an interaction is the interaction.reply() method
	async execute(interaction) {
		await interaction.reply('Response!');
	},
};