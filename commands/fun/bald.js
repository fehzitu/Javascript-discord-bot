const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('calvo').setDescription('Veja o quão calvo você é'),
	async execute(interaction) {
		// Anime bald character
		const gifs = [];

		// Get a random gif
		const randomGif = gifs[Math.floor(Math.random() * gifs.length)];

		// Get a random value
		const percentage = Math.floor(Math.random() * 101);
		const percentageBar = '[ █ █ █ █ █ █ █ █ █ █ ] 100%';

		// Create our default embed
		const embed = interaction.client.components.createEmbed({
			title: '**🔮 𝗧𝗘𝗦𝗧𝗘 𝗗𝗘 𝗖𝗔𝗟𝗩𝗜𝗖𝗜𝗘**',
			desc: '**b3LLziTuh é:\n[ █ █ █ █ █ █ █ █ █ █ ] 100% calvo**'
		});

		// Aditional itens to embed
		embed
		.setAuthor({
			name: 'Agatha.gg',
			iconURL: 'https://cdn.discordapp.com/attachments/1581338032831995976/1581817559496523776/game-controller.png?ex=6b207de6&is=6b1f2c66&hm=5a08126fbb878bd6ac8d31e8dbe7503f0bb41c06c0ba271397ac9689e850bea6&',
			url: 'https://discord.com/oauth2/authorize?client_id=1558343046934827042'
		})
		.setImage('https://cdn.discordapp.com/attachments/1568806034947186848/1581767177428795422/image0.jpg?ex=6b204efa&is=6b1efd7a&hm=7d5e10e49b28b4ebc29800f3a61a2cc149df50f512d0ee9ba74c521dd0155319&')

		// Response
	    await interaction.reply({
	    	embeds: [embed]
	    });
	}
};