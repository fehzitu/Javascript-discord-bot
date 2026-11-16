const { SlashCommandBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('test').setDescription('An test command'),
	async execute(interaction) {
		const btns = interaction.client.components.createButton([{ id: 'test' }]);

		const row = interaction.client.components.createRow();

	    await interaction.reply({
	    	content: '**Everything ok**',
	    	components: [row]
	    });
	}
};