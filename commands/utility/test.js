const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('test').setDescription('Test command'),
	async execute(interaction) {
		// Create our row
		const row = interaction.client.components.createButtonRow([{id: '12iwifjejdc3'}, {label: 'label'}, {}]);

		// Response
	    await interaction.reply({
	    	content: '⚜️',
	    	components: [row]
	    });
	}
};