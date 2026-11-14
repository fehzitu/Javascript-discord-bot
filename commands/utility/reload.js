const { SlashCommandBuilder, MessageFlags } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('reload')
		.setDescription('Reloads a command.')
		.addStringOption((option) => option.setName('command').setDescription('Select a command to reload').setRequired(true)),
	async execute(interaction) {
	    // Check command name
	    const commandName = interaction.options.getString('command', true).toLowerCase();
		const command = interaction.client.commands.get(commandName);

		// Reply if an error
		if (!command) {
			return interaction.reply(`There is no command with name **${commandName}**!`);
		};

        // Delete command from local memory
		delete require.cache[require.resolve(`./${command.data.name}.js`)];

        // Reload command on the memory
        try {
        	const newCommand = require(`./${command.data.name}.js`);
        	interaction.client.commands.set(newCommand.data.name, newCommand);
        	await interaction.reply({
        	    content: `Command **/${newCommand.data.name}** was reloaded`,
        	    flags: MessageFlags.Ephemeral
        	});
        } catch (error) {
        	console.error(error);
        	await interaction.reply({
        	    content: `There was an error while reloading a command ${command.data.name}:\n${error.message}`,
        	    flags: MessageFlags.Ephemeral
        	});
        };
	}
};