const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('create_character').setDescription('Create your pokemon character'),
	async execute(interaction) {
		// Create our default embed
		const hasProfile = interaction.client.jsonHandler.check('file', `pokemonDatabase/${interaction.user.id}`);
		console.log(hasProfile);

		// Response
	    await interaction.reply({
	    	content: 'Pokemon test'
	    });
	}
};