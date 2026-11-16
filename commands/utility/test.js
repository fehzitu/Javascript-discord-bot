const { SlashCommandBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('test').setDescription('An test command'),
	async execute(interaction) {
		const button = new ButtonBuilder()
		.setDisabled(true)
		.setCustomId('testButton')
		.setLabel('my button :)')
		.setStyle(ButtonStyle.Success);

		let row = interaction.client.components.createRow([button]);

	    await interaction.reply({
	    	content: '**Everything ok**',
	    	components: [row]
	    });
	}
};