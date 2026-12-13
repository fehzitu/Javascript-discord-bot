const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('calvo').setDescription('Veja o quão calvo você é'),
	async execute(interaction) {
		// Create our default embed
		const embed = interaction.client.components.createEmbed({
			title: 'Agatha.gg',
			desc: '/calvo <> @bellzitu'
		});

		// Aditional itens to embed
		embed
		.setAuthor({
			name: ':video_game: Agatha.gg',
			// iconURL: 'imageLinkHere',
			//url: 'imageUrlHere'
		})
		.addFields([{
			name: '**🔮 𝗧𝗘𝗦𝗧𝗘 𝗗𝗘 𝗖𝗔𝗟𝗩𝗜𝗖𝗜𝗘**',
			value: '**b3LLziTuh é 72% calvo**'
		}])
		//.setImage('')

		// Response
	    const response = await interaction.reply({
	    	embeds: [embed],
	    	// withResponse is a param to add reacrions
	    	withResponse: true
	    });

		// Get message resource from interaction response
		const message = await response.resource.message;

	    // Add reactions to message
	    if (interaction.inGuild() || interaction.context !== 2) {
		    await interaction.client.rest.put(`/channels/${message.channelId}/messages/${message.id}/reactions/${encodeURIComponent('🤡')}/@me`);
	    };
	}
};