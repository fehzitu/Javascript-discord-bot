// Importing custom presence modules
const { Events, ActivityType } = require('discord.js');

module.exports = {
    name: Events.ClientReady,
    once: true,
    execute(client) {
    	// Creating a custom activity
    	client.user.setActivity(`Cuidando de ${client.guilds.cache.size} servidores 👀\n Jogando com ${client.guilds.cache.reduce((total, guild) => total + guild.memberCount, 0).toLocaleString('pt-BR')} pessoas 🎮\nAgatha.gg 💜`, {
            type: ActivityType.Watching
        });

		// Create a custom status
        client.user.setStatus('idle');

    	// Log if bot is online
        console.log(`Nosso bot / app (${client.user.username}) está online\n`);
    }
};