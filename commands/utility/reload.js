const { SlashCommandBuilder, MessageFlags } = require('discord.js');

module.exports = {
    // 5 seconds cooldown
    cooldown: 5,
    // On data we add our command settings
	data: new SlashCommandBuilder()
		.setName('reload')
		.setDescription('Reloads a command.')
		.addStringOption((option) => option.setName('command').setDescription('Select a command to reload').setRequired(true)),
	async execute(interaction) {
	    // Check to only adm use this command
	    if (interaction.user.id !== '830634043560296468') {
	        return interaction.reply({
	            content: 'Only **<@830634043560296468>** can use this command!',
	            flags: MessageFlags.Ephemeral
	        });
	    };

	    // Check command name
	    const commandName = interaction.options.getString('command', true).toLowerCase();
		const command = interaction.client.commands.get(commandName);

		// Reply if an error
		if (!command) {
			return interaction.reply({
			    content: `There is no command with name **${commandName}**!`,
			    flags: MessageFlags.Ephemeral
			});
		};

        // Delete command from local memory
		delete require.cache[require.resolve(`./${command.data.name}.js`)];

        // Reload command on bot memory
        try {
        	const newCommand = require(`./${command.data.name}.js`);
        	interaction.client.commands.set(newCommand.data.name, newCommand);

        	// Reply when finish
        	await interaction.reply({
        	    content: `Command **/${newCommand.data.name}** was reloaded`,
        	    flags: MessageFlags.Ephemeral
        	});
        } catch (error) {
            // Error log and response
        	console.error(error);
        	await interaction.reply({
        	    content: `There was an error while reloading a command ${command.data.name}:\n${error.message}`,
        	    flags: MessageFlags.Ephemeral
        	});
        };
	}
};