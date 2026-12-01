const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('log').setDescription('Get a full client log'),
	async execute(interaction) {
		// Check to only adm use this command
	    if (interaction.user.id !== '830634043560296468') {
	    	return interaction.reply({
	    		content: 'Only **<@830634043560296468>** can use this command!',
	    		flags: MessageFlags.Ephemeral
	        });
	    };

	    // Log a full client diagnostic
	    console.log(`${client.user.username} Log`);

		// Response
	    await interaction.reply({
	    	content: 'This command is in construction'
	    });
	}
};