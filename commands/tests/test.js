const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('test').setDescription('Just a test command'),
	async execute(interaction) {
		const modal = interaction.client.components.createModal({
			fields: ['texto 1', 'texto 2']
		});
		const response = await interaction.showModal(modal);

		// Response
		/*
	    await interaction.reply({
	    	content: 'This command is an internal api test! :)'
	    });*/
	}
};