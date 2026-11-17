const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('test').setDescription('An test command'),
	async execute(interaction) {
	    let row = interaction.client.components.createButtonRow([{}, {id: '01484'}, {label: 'Oi?'}]);

	    await interaction.reply({
	    	content: '**Everything ok**',
	    	components: [row]
	    });
	}
};