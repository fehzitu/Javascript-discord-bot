const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder().setName('chatinfo').setDescription('Provides some info from this chat'),
	async execute(ctx) {
	    // Get user data and where we used the interaction (server, group or dm)
	    const user = {
	        name: ctx.user.tag,
	        id: ctx.user.id
	    }, server = {
	        name: ctx.guild?.name,
	        id: ctx.guildId
	    }, channel = {
	        name: ctx.channel?.name,
	        id: ctx.channelId
	    };

	    // See all custom components
	    // console.log(ctx.client.components);

	    await ctx.reply('🤖');
	}
};