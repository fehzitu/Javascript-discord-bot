const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('create_pokemon_profile').setDescription('Create a profile to pokemon game'),
	async execute(interaction) {
		// Response
	    await interaction.reply({
	    	content: 'This command is under construction! :)'
	    });
	}
};