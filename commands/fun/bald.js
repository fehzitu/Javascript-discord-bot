const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('calvo').setDescription('Veja o quão calvo você é'),
	async execute(interaction) {
		// Create our default embed
		const embed = interaction.client.components.createEmbed({
			title: 'Title',
			desc: 'description'
		});

		// Aditional itens to embed
		embed
		.setAuthor({
			name: 'Agatha.gg',
			iconURL: 'https://cdn.discordapp.com/attachments/1581338032831995976/1581338273274531955/game-controller.gif?ex=6b1ebf88&is=6b1d6e08&hm=49b6d6517f7b943cfb9997e3cb9d504a9dd7fab3048a8a2d0d3c5a74aec0264a&',
			url: 'https://discord.com/oauth2/authorize?client_id=1558343046934827042'
		})
		.addFields([{
			name: 'CALVO',
			value: '\u200B'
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