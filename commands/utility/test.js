const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('test').setDescription('An test command'),
	async execute(interaction) {
		console.log(interaction.client.components.createRow([]));

	    await interaction.reply('**Everything ok**');
	}
};