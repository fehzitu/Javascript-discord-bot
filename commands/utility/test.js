const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('test').setDescription('An test command'),
	async execute(interaction) {
		const btns = interaction.client.components.createButton([{ id: 'test', label: 'penis' }]);

		const row = interaction.client.components.createRow();

	    await interaction.reply({
	    	content: '**Everything ok**',
	    	components: [row]
	    });
	}
};