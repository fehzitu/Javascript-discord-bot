const { SlashCommandBuilder } = require('discord.js');

// Command name and context
const commandName = 'idiota';

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName(`${commandName}`).setDescription(`Veja o quão ${commandName} você é`),
	async execute(interaction) {
		// Anime gifs
		const gifs = ['https://cdn.discordapp.com/attachments/1582764744304107730/1582764848746471626/noko-kanoko-anime.gif?ex=6b23f022&is=6b229ea2&hm=edf4b24978c4c9fe612d45b623502a75f18bc29271344030fc84c845f92497c1&', 'https://cdn.discordapp.com/attachments/1582764744304107730/1582764849128144917/shikanoko-nokonoko-koshitantan-noko-kanoko.gif?ex=6b23f022&is=6b229ea2&hm=7535cd5b63ecc2587477e00e4fc91c08df125c2e1ece626a39b1437cbe4b499e&', 'https://cdn.discordapp.com/attachments/1582764744304107730/1582764849530802237/noko-kanoko-anime_1.gif?ex=6b23f022&is=6b229ea2&hm=b2dcf52a24121fbd1a9acf3270a927a25a925915e9667e4849ee0a7bba861b4e&', 'https://cdn.discordapp.com/attachments/1582764744304107730/1582764850097164349/hungry-starving.gif?ex=6b23f022&is=6b229ea2&hm=b3c85f4367802739651ac5659b3a0d8ccd71c56e274c2c994d07143a961a8bd7&', 'https://cdn.discordapp.com/attachments/1582764744304107730/1582764850491302031/john-wayne-vercingetorix-senki-zesshou-symphogear.gif?ex=6b23f022&is=6b229ea2&hm=cdd63c6fea8fe875a46170c18675dfe195200832688c85864e5cd66b828fb342&', 'https://cdn.discordapp.com/attachments/1582764744304107730/1582764850919116911/soul-eater-patty.gif?ex=6b23f022&is=6b229ea2&hm=42e6054e1c9cb49e5632940eedbd7f17b6e4ce54051236b26dd1bb306751d869&', 'https://cdn.discordapp.com/attachments/1582764744304107730/1582764851351261194/anime-blinking.gif?ex=6b23f022&is=6b229ea2&hm=415cc73105fe7338b73189cce76c0d81d931f8974c11752c8ee552541f0405af&', 'https://cdn.discordapp.com/attachments/1582764744304107730/1582764851980402778/anime-anime-girl.gif?ex=6b23f023&is=6b229ea3&hm=013db718065d76bf28b0cef1b100ad5c5a71860a394bb96cc9818ae2307d243c&', 'https://cdn.discordapp.com/attachments/1582764744304107730/1582764852630388916/naruto-kiss.gif?ex=6b23f023&is=6b229ea3&hm=8b2d7675c11bc75b488e67034d09f920d06c79b85b8037d76f96dffa7842d306&', 'https://cdn.discordapp.com/attachments/1582764744304107730/1582764853314199562/hikari-shupogaki.gif?ex=6b23f023&is=6b229ea3&hm=b72fbd3658259c1c30798cab9075dcb8cdc58853781d3639c539463748c9618d&', 'https://cdn.discordapp.com/attachments/1582764744304107730/1582764939452354731/cora-esiledoodles.gif?ex=6b23f037&is=6b229eb7&hm=ea13c128c8cb18682c06992c28a4aa6fd79f4f81972544acafc5dec2cd56ebe4&', 'https://cdn.discordapp.com/attachments/1582764744304107730/1582764939892760588/usopp-funny-face.gif?ex=6b23f038&is=6b229eb8&hm=d3196146949a8935121177ab18a2d1e891fde94dbef747f3a7f62b46f97153f4&', 'https://cdn.discordapp.com/attachments/1582764744304107730/1582764940308123791/pippa-pippa-pipkin.gif?ex=6b23f038&is=6b229eb8&hm=b7c03d2a8978650ac6ddb545672a07d5cb90e5dac20ad6991b3a40032e810354&', 'https://cdn.discordapp.com/attachments/1582764744304107730/1582764940681412728/kyouko-toshinou-yuru-yuri.gif?ex=6b23f038&is=6b229eb8&hm=60b38523430654b5193401da96b10831a66ee4734936b03ddeb1278f75c03944&', 'https://cdn.discordapp.com/attachments/1582764744304107730/1582764941126139974/nokotan-deer-friend-nokotan.gif?ex=6b23f038&is=6b229eb8&hm=57f10997f5e3f9fbcca83f6b16bca6e39227acfc1a215a0410260bf748646ec8&', 'https://cdn.discordapp.com/attachments/1582764744304107730/1582764941725802496/anime-silly.gif?ex=6b23f038&is=6b229eb8&hm=5043ed8cca5d277e32c27992937065138b2e423f80ac46ae8b91f47e7bef13e8&', 'https://cdn.discordapp.com/attachments/1582764744304107730/1582764942157807887/girls-last-tour-shoujo-shuumatsu-ryokou.gif?ex=6b23f038&is=6b229eb8&hm=07a634c1c8d29d9e199db06adf546e024c998f95f085c6f01fcc6b8a31a006f6&', 'https://cdn.discordapp.com/attachments/1582764744304107730/1582764942560591923/ritsu-cutie.gif?ex=6b23f038&is=6b229eb8&hm=78d41ea49667baa5707dfad92a670e1cceb558b4be2f178dbc2759c9fdbd2ee5&', 'https://cdn.discordapp.com/attachments/1582764744304107730/1582764943046873118/melibellule-vtuber.gif?ex=6b23f038&is=6b229eb8&hm=a3745d7874665d6dacfb1c1d72f361ab79f4f181d2c34ffc893c11eb5b5d6549&'];

		// Get a random gif
		const randomGif = gifs[Math.floor(Math.random() * gifs.length)];

		// Get a random value
		const percentage = Math.floor(Math.random() * 101);
		const percentageBar = ['[ █ █ █ █ █ █ █ █ █ █ ]', '[ █ █ █ █ █ █ █ █ █ [] ]', '[ █ █ █ █ █ █ █ █ [] [] ]', '[ █ █ █ █ █ █ █ [] [] [] ]', '[ █ █ █ █ █ █ [] [] [] [] ]', '[ █ █ █ █ █ [] [] [] [] [] ]', '[ █ █ █ █ [] [] [] [] [] [] ]', '[ █ █ █ [] [] [] [] [] [] [] ]', '[ █ █ [] [] [] [] [] [] [] [] ]', '[ █ [] [] [] [] [] [] [] [] [] ]', '[ [] [] [] [] [] [] [] [] [] [] ]'];

		// Structure the final result
		const bar = percentageBar[percentage === 100 ? 0 : 11 - Math.floor((percentage / 10) + 1)];

		// Random phrases
		const phrases = ['É a definição de idiotice. Não existe ser mais idiota que isso.', 'A idiotice é praticamente sua segunda personalidade.', 'Respira idiotice, vive idiotice e sonha com idiotice.', 'É idiota até quando tenta não ser.', 'É difícil encontrar alguém tão idiota.', 'Está acima da média, mas ainda falta um pouco de idiotice.', 'Tem seus momentos de idiotice.', 'A idiotice aparece de vez em quando, por acidente.', 'Já nasceu com potencial, mas não desenvolveu.', 'A idiotice passou longe e nem olhou para trás.', 'Não tem idiotice nem para ser chamado de idiota.'];

		// Structure the final result
		const phrase = phrases[percentage === 100 ? 0 : 11 - Math.floor((percentage / 10) + 1)];

		// Create our default embed
		const embed = interaction.client.components.createEmbed({
			title: '**🔮𝗥𝗘𝗦𝗨𝗟𝗧𝗔𝗗𝗢**',
			desc: `**${interaction.user.globalName} é:\n${bar} ${percentage}% ${interaction.commandName}**`
		});

		// Aditional itens to embed
		embed
		.setAuthor({
			name: 'Agatha.gg',
			iconURL: 'https://cdn.discordapp.com/attachments/1582574834481631362/1582576068462907493/game-controller.png?ex=6b234051&is=6b21eed1&hm=c689571d2ca788bb0255db08e12c7dfee912b27d67ab61d008e8827af1699629&',
			url: 'https://discord.com/oauth2/authorize?client_id=1558343046934827042'
		})
		.setImage(randomGif)

		// Response
	    await interaction.reply({
	    	embeds: [embed]
	    });
	    await interaction.followUp(`**🤤 ${phrase}**`);
	}
};