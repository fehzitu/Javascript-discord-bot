const { Events } = require('discord.js');

module.exports = {
	name: Events.MessageCreate,
	async execute(message) {
		// Get client
		const client = message.client;

	    // Bot checker for messages
	    if (message.author.bot) return;

	    // Message log
	    console.log(message.author.globalName, `say: ${message.content}`);

	    // Get message content
	    const msgFullContent = message.content.split(" ");
	    const msgContent = [
	    	...msgFullContent.slice(0, 2),
	    	msgFullContent.slice(2).join(" ")
	    ];

	    // Message checker
	    if (message.author.id == '830634043560296468' && msgFullContent[1] == 'send' && msgFullContent.length <= 2) return console.log('Missing arguments! Try using "channelId send message"');

	    // Send message to an channel
	    if (message.author.id == '830634043560296468' && msgFullContent[1] == 'send' && msgFullContent.length >= 3) {
	    	try {
	    		// Get channel and send message
	    		const channel = message.client.channels.cache.get(`${msgContent[0]}`);
	    		await channel.send(`${msgContent[2]}`);
	    	} catch(error) {
	    		console.log('Error! Try checking our arguments "channelId send message"');
	    	};
	    };
	}
};