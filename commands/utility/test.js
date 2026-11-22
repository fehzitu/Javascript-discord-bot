const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('test').setDescription('Test command'),
	async execute(interaction) {
		// Create our row
		const row = interaction.client.components.createButtonRow([{
			id:'Testing', label: 'Testing',
		}]);

		// Create our embed
		const embed = interaction.client.components.createEmbed([{
			title: 'testing',
			description: 'desc. test'
		}]);

		// Response
	    const res = await interaction.reply({
	    	content: 'This is a test command ⚜️',
	    	components: [row],
	    	embeds: [embed],
	    	withResponse: true
	    });

	    // Get message
	    const message = res.resource.message;

	    // Test
	    if (interaction.inGuild() || interaction.context !== 2) await interaction.client.rest.put(`/channels/${message.channelId}/messages/${message.id}/reactions/${encodeURIComponent('🔮')}/@me`);
	}
};