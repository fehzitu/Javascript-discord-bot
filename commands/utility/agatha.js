const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('version').setDescription('Show api version'),
	async execute(interaction) {
	    await interaction.reply('**Agatha Api v0.0.1 ⚜️**');
	}
};