const { Events } = require('discord.js');

module.exports = {
	name: Events.MessageCreate,
	async execute(message) {
	    // Bot checker for messages
	    if (message.author.bot) return;

        // Version text command
	    if (message.content.toLowerCase() == 'a.version' || message.content.toLowerCase() == 'a.ver' || message.content.toLowerCase() == 'a.v') message.channel.send('Agatha Api 0.0.1');

	    // Message log
	    console.log(message.author.globalName, `say: ${message.content}`);
	}
};