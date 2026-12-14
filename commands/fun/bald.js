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
		const percentageBar = ['[ █ █ █ █ █ █ █ █ █ █ ]', '[ █ █ █ █ █ █ █ █ █ [] ]', '[ █ █ █ █ █ █ █ █ [] [] ]', '[ █ █ █ █ █ █ █ [] [] [] ]', '[ █ █ █ █ █ █ [] [] [] [] ]', '[ █ █ █ █ █ [] [] [] [] [] ]', '[ █ █ █ █ [] [] [] [] [] [] ]', '[ █ █ █ [] [] [] [] [] [] [] ]', '[ █ █ [] [] [] [] [] [] [] [] ]', '[ █ [] [] [] [] [] [] [] [] [] ]', '[ [] [] [] [] [] [] [] [] [] [] ]'];

		// Structure the final result
		let bar;
		if (percentage == 0) bar = percentageBar[11];
		if (percentage >= 1 && percentage <= 10) bar = percentageBar[10];
		if (percentage >= 11 && percentage <= 20) bar = percentageBar[9];
		if (percentage >= 21 && percentage <= 30) bar = percentageBar[8];
		if (percentage >= 31 && percentage <= 40) bar = percentageBar[7];
		if (percentage >= 41 && percentage <= 50) bar = percentageBar[6];
		if (percentage >= 51 && percentage <= 60) bar = percentageBar[5];
		if (percentage >= 61 && percentage <= 70) bar = percentageBar[4];
		if (percentage >= 71 && percentage <= 80) bar = percentageBar[3];
		if (percentage >= 81 && percentage <= 90) bar = percentageBar[2];
		if (percentage >= 90 && percentage <= 99) bar = percentageBar[1];
		if (percentage == 100) bar = percentageBar[0];

		// Create our default embed
		const embed = interaction.client.components.createEmbed({
			title: '**🔮 𝗧𝗘𝗦𝗧𝗘 𝗗𝗘 𝗖𝗔𝗟𝗩𝗜𝗖𝗜𝗘**',
			desc: `**b3LLziTuh é: ${percentage}% calvo\n${bar}**`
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