const { Events } = require('discord.js');

module.exports = {
	name: Events.ClientReady,
	once: true,
	execute(client) {
	    let i = 0;

	    // Custom activities
	    const activities = [
	        { name: 'for /help', type: 'WATCHING' },
	        { name: 'with Node.js', type: 'PLAYING' }
	   ];

	   // Switch every 5 seconds
	   setInterval(() => {
	       client.user.setActivity(activities[i]);
	       i = (i + 1) % activities.length;
	   }, 5000);

	    // When the client is ready, run this code (only once).
		console.log(`Our bot / app (${client.user.username}) is now online\n`);
	}
};