const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('test').setDescription('Just a test command'),
	async execute(interaction) {
		interaction.client.jsonHandler.save('discord', `${interaction.user.id}.json`, {
			name: interaction.user.id,
			money: 100
		});

		// Response
	    await interaction.reply({
	    	content: 'This command is an internal api test! :)'
	    });
	}
};