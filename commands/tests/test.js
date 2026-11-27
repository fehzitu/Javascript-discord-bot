const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('test').setDescription('Just a test command'),
	async execute(interaction) {
		// Get our user list
		const users = require('../../database/users.js');
		console.log(users);

		// Response
	    await interaction.reply({
	    	content: 'This command is an internal api test! :)'
	    });
	}
};