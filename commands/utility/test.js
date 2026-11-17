const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('test').setDescription('An test command'),
	async execute(interaction) {
		// let btn = interaction.client.components.createButton();

	    let row = interaction.client.components.createRow([]);

	    await interaction.reply({
	    	content: '**Everything ok**',
	    	components: [row]
	    });
	}
};