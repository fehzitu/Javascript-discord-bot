const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder().setName('agatha').setDescription('Just an test command!'),
	async execute(interaction) {
	    await interaction.reply('⚜️');
	}
};