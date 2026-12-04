const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('test').setDescription('Just a test command'),
	async execute(interaction) {
		// Create our default embed
		const modal = interaction.client.components.createModal({});

		// Response
		await interaction.showModal(modal);
		/*
	    await interaction.reply({
	    	content: 'This command is an internal api test! :)'
	    });
	    */
	}
};