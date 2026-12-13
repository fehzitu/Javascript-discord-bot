const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 60,
	data: new SlashCommandBuilder().setName('calvo').setDescription('Veja o quão calvo você é'),
	async execute(interaction) {
		// Create our default embed
		const embed = interaction.client.components.createEmbed({
			title: '**🔮 𝗧𝗘𝗦𝗧𝗘 𝗗𝗘 𝗖𝗔𝗟𝗩𝗜𝗖𝗜𝗘**',
			desc: '**b3LLziTuh é:\n[ █ █ █ █ █ █ █ █ █ █ ] 100% calvo**'
		});

		// Aditional itens to embed
		embed
		.setAuthor({
			name: '🎮 Agatha.gg',
			//iconURL: 'imageLinkHere',
			//url: 'imageUrlHere'
		})
		//.addFields([{
			//name: 'nameHere',
			//value: 'valueHere'
		//}])
		.setImage('https://cdn.discordapp.com/attachments/1568806034947186848/1581767177428795422/image0.jpg?ex=6b204efa&is=6b1efd7a&hm=7d5e10e49b28b4ebc29800f3a61a2cc149df50f512d0ee9ba74c521dd0155319&')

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