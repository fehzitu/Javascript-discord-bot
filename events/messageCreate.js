const { Events } = require('discord.js');

module.exports = {
	name: Events.MessageCreate,
	async execute(message) {
	    // Bot checker for messages
	    if (message.author.bot) return;

	    // Message log
	    console.log(message.author.globalName, `disse: ${message.content}`);
	}
};