const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('test').setDescription('Test command'),
	async execute(interaction) {
		const endpoint = 1;
		const apiRes = await fetch(`https://pokeapi.co/api/v2/pokemon/1`);

		console.log(apiRes);

		const buttons = interaction.client.components.createButtonRow([{
			id: 'click',
			label: 'click me',
			logic: async (interaction) => {
				await interaction.reply('Clicado!');
			}
		}]);

		// Register button logics
		for (const [id, logic] of Object.entries(buttons.logics)) {
		    interaction.client.buttonHandlers.set(id, logic);
		};

		// Response
	    const res = await interaction.reply({
	    	content: 'This is a test command ⚜️',
	    	components: [buttons.components]
	    });
	}
};