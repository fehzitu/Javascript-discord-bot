const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder().setName('chatinfo').setDescription('Provides some info from this chat'),
	async execute(ctx) {
	    // get user data and where we used the interaction
	    console.log('User:', ctx.user.tag);
        console.log('User id:', ctx.user.id);

        // guild data
	    console.log('Server:', ctx.guild?.name);
        console.log('Server id:', ctx.guildId == null? undefined: ctx.guildId);
        console.log('Channel:', ctx.channel?.name);
        console.log('Channel id:', ctx.channelId);

	    await ctx.reply('🤖');
	}
};