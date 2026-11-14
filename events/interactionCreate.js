const { Events, MessageFlags, Collection } = require('discord.js');

module.exports = {
	name: Events.InteractionCreate,
	async execute(interaction) {
	    // Get time to use cooldowns on interactions
	    const now = Date.now();
	    const { cooldowns } = interaction.client;

	    // Execute an action when client receives any interaction
	    if (!interaction.isChatInputCommand()) return;
	    const command = interaction.client.commands.get(interaction.commandName);

        // Command error log
    	if (!command) {
    		console.error(`No command matching ${interaction.commandName} was found`);
    		return;
    	};

        // Check cooldowns
	    if (!cooldowns.has(command.data.name)) {
	        cooldowns.set(command.data.name, new Collection());
	    };

        // Get the timestamps to compare with cooldown
	    const timestamps = cooldowns.get(command.data.name);
	    const defaultCooldownDuration = 5;
	    const cooldownAmount = (command.cooldown ?? defaultCooldownDuration) * 1_000;

	    // Check cooldown
	    if (timestamps.has(interaction.user.id)) {
	        const expirationTime = timestamps.get(interaction.user.id) + cooldownAmount;
	        if (now < expirationTime) {
	            const expiredTimestamp = Math.round(expirationTime / 1_000);
	            return interaction.reply({
	                content: `Please wait, you are on a cooldown for \`${command.data.name}\`. You can use it again <t:${expiredTimestamp}:R>.`,
	                flags: MessageFlags.Ephemeral
	            });
	        };
	    };

        // Clear cooldown
	    timestamps.set(interaction.user.id, now);
	    setTimeout(() => timestamps.delete(interaction.user.id), cooldownAmount);
    
        // Command handler
    	try {
    		await command.execute(interaction);
    		console.log(interaction.user.globalName, `used: /${interaction.commandName}`);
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
	}
};