const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('create_character').setDescription('Create your pokemon character'),
	async execute(interaction) {
		// Create our default embed
		if (interaction.client.jsonHandler.check('file', `pokemonDatabase/${interaction.user.id}.json`)) {
			console.log('has');
		};

		// First modal
		const modal = interaction.client.components.createModal({
			title: 'titulo foda',
			// id: 'testemodal',
			label: 'sla porra kjkkk',
			fields: ['texto1', 'texto2']
		});

		// Response
	    await interaction.showModal(modal);
	}
};