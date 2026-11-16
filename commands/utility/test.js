const { SlashCommandBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('test').setDescription('An test command'),
	async execute(interaction) {
		const row = interaction.client.components.createRow(interaction.client.components.createButton([{}]));

	    await interaction.reply({
	    	content: '**Everything ok**',
	    	components: [row]
	    });
	}
};