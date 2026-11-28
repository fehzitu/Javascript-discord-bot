// Importing custom presence modules
const { Events, ActivityType } = require('discord.js');

module.exports = {
    name: Events.ClientReady,
    once: true,
    execute(client) {
    	// Creating a custom activity
    	client.user.setActivity(`👀 Watching ${client.guilds.cache.size} servers\n🎮 Playing with ${client.guilds.cache.reduce((total, guild) => total + guild.memberCount, 0).toLocaleString('pt-BR')} users\n💜 Agatha.gg`, {
            type: ActivityType.Watching
        });

		// Create a custom status
        client.user.setStatus('idle');

    	// Log if bot is online
        console.log(`Our bot / app (${client.user.username}) is now online\n`);
    }
};