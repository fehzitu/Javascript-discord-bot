const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('create_character').setDescription('Create your pokemon character'),
	async execute(interaction) {
		// Create our default embed
		if (interaction.client.jsonHandler.check('pokemon', `${interaction.user.id}`)) {
		};

		// First modal
		const modal = interaction.client.components.createModal({
			title: 'titulo foda',
			id: '123',
			fields: [{ label: 'Name' }, { label: 'text 1', placeholder: 'place test', style: 'long' }],
			logic: async (interaction) => {
				await console.log(interaction.fields)
				await interaction.reply({
					content: `Everything ok`
				});
			}
		});

		// Response
	    await interaction.showModal(modal);
	}
};