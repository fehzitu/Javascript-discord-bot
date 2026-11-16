const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('test').setDescription('An test command'),
	async execute(interaction) {
		const btns = interaction.client.components.createButton([{ id: 'test', label: 'test button' }]);

		const row = interaction.client.components.createRow();
		
		const embed = interaction.client.components.createEmbed();

	    await interaction.reply({
	    	content: '**Everything ok**',
	    	embeds: [embed],
	    	components: [row]
	    });
	}
};