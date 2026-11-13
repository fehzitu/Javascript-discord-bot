const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder().setName('chatinfo').setDescription('Provides some info from this chat'),
	async execute(interaction) {
	    // Get user data and where we used the interaction (server, group or dm)
	    const user = {
	        name: interaction.user.globalName,
	        id: interaction.user.id
	    }, server = {
	        name: interaction.guild?.name == undefined? 'Dm / Group': interaction.guild?.name,
	        id: interaction.guildId == null? 'No guild id': interaction.guildId
	    }, channel = {
	        name: interaction.channel?.name == undefined? 'No channel name': interaction.channel?.name,
	        id: interaction.channelId
	    };

        // Reply interaction
	    await interaction.reply(`>>> **👤 ${user.name}\n🪪 ${user.id}\n🏠 ${server.name}\n🖥 ${server.id}\n🎯 ${channel.name}\n📧 ${channel.id}**`);
	}
};