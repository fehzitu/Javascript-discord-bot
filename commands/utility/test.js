const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	cooldown: 5,
	data: new SlashCommandBuilder().setName('test').setDescription('A test command'),
	async execute(interaction) {
		// Response
		const response = await interaction.reply({ content: 'Testing....ok...' });
		};
	}
};