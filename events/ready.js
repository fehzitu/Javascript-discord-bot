const { Events } = require('discord.js');

module.exports = {
	name: Events.ClientReady,
	once: true,
	execute(client) {
	    // When the client is ready, run this code (only once).
		console.log(`Our bot / app (${client.user.username}) is now online\n`);
	}
};