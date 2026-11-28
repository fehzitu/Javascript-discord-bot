const { Events } = require('discord.js');

module.exports = {
	name: Events.ClientReady,
    once: true,
    execute(client) {
        console.log(`Our bot / app (${client.user.username}) is now online\n`);
    }
};