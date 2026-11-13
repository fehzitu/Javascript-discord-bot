const { Events, MessageFlags } = require('discord.js');

module.exports = {
	name: Events.InteractionCreate,
	async execute(interaction) {
	    // Execute an action when client receives any interaction
	    if (!interaction.isChatInputCommand()) return;
	    const command = interaction.client.commands.get(interaction.commandName);

        // Command error log
    	if (!command) {
    		console.error(`No command matching ${interaction.commandName} was found`);
    		return;
    	};
    
        // Command handler
    	try {
    		await command.execute(interaction);
    		console.log(`> 🤖 Command /${interaction.commandName} used by: ${interaction.user.username}`);
    	} catch (error) {
    		console.error(error);
    		if (interaction.replied || interaction.deferred) {
    			await interaction.followUp({
    				content: 'There was an error while executing this command!',
    				flags: MessageFlags.Ephemeral,
    			});
    		} else {
    			await interaction.reply({
    				content: 'There was an error while executing this command!',
    				flags: MessageFlags.Ephemeral,
    			});
    		}
    	};
	});
};