const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('create_pokemon_profile').setDescription('Create a profile to pokemon game'),
	async execute(interaction) {
		// Check profile using node fs
		const fs = require('node:fs');
		const path = require('node:path');
		const filePath = path.join(__dirname, `../../pokemonDatabase/${interaction.user.id}.json`);

		// Create profile file
		if (!fs.existsSync(filePath)) {
		    const data = {
		        name: `${interaction.user.id}`
		    };
		
		    fs.writeFileSync(filePath, JSON.stringify(data, null, 4));
		};

		// Response
	    await interaction.reply({
	    	content: 'This command is under construction! :)'
	    });
	}
};