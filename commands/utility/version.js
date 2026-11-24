const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('version').setDescription('Show api version'),
	async execute(interaction) {
		// Create our default embed
		const embed = interaction.client.components.createEmbed();

		// Default row
		const row = interaction.client.components.createButtonRow();

console.dir(row, { depth: null });
console.dir(row.components.toJSON(), { depth: null });

		// Response
	    const response = await interaction.reply({
	    	embeds: [embed],
	    	components: [row.components],
	    	// withResponse is a param to add reacrions
	    	withResponse: true
	    });

		// Get message resource from interaction response
		const message = await response.resource.message;

	    // Add reactions to message
	    if (interaction.inGuild() || interaction.context !== 2) {
	    	await interaction.client.rest.put(`/channels/${message.channelId}/messages/${message.id}/reactions/${encodeURIComponent('❤️')}/@me`);

		    await interaction.client.rest.put(`/channels/${message.channelId}/messages/${message.id}/reactions/${encodeURIComponent('👑')}/@me`);

		    await interaction.client.rest.put(`/channels/${message.channelId}/messages/${message.id}/reactions/${encodeURIComponent('✨')}/@me`);

		    await interaction.client.rest.put(`/channels/${message.channelId}/messages/${message.id}/reactions/${encodeURIComponent('🪐')}/@me`);

		    await interaction.client.rest.put(`/channels/${message.channelId}/messages/${message.id}/reactions/${encodeURIComponent('💫')}/@me`);
	    };
	}
};