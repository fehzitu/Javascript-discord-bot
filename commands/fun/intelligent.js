const { SlashCommandBuilder } = require('discord.js');

// Command name and context
const commandName = 'inteligente';

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName(`${commandName}`).setDescription(`Veja o quão ${commandName} você é`),
	async execute(interaction) {
		// Anime gifs
		const gifs = ['https://cdn.discordapp.com/attachments/1583679647626043484/1583679716118896731/anime-glasses.gif?ex=6b27442b&is=6b25f2ab&hm=7d67209ac0d11684ac136d14319e6e65772e263eaeeb8a9bfa0051fc999e2b9c&', 'https://cdn.discordapp.com/attachments/1583679647626043484/1583679715737083965/anime-scary.gif?ex=6b27442b&is=6b25f2ab&hm=3a884f3c77c7d35758420d94c5a13554c7019cba3939e34aa09b69f4bc60ba65&', 'https://cdn.discordapp.com/attachments/1583679647626043484/1583679715351334943/tumblr_ls8rlwOw3H1qg067po1_500.gif.webp?ex=6b27442b&is=6b25f2ab&hm=7084ed6c72a7d424cc611376da8fe0e1935c99d6109d432a6747da4da562966f&', 'https://cdn.discordapp.com/attachments/1583679647626043484/1583679715057598616/64aa285645f2c5ebeb677d65c05022296a8b3ffa_hq.gif?ex=6b27442b&is=6b25f2ab&hm=95b1942cd89fb1d5d5e16df1133519fa25f2fda8a855bec5e1b616d2ef94b1dc&', 'https://cdn.discordapp.com/attachments/1583679647626043484/1583679714726252716/animesher.com_glasses-yukio-okumura-yukio-74140.gif?ex=6b27442b&is=6b25f2ab&hm=338ae2f03c1ccd3257860797af68391a77fb765d98942135b90138f050434e57&', 'https://cdn.discordapp.com/attachments/1583679647626043484/1583679714361475122/zbmt3a8k4c8h1.gif?ex=6b27442b&is=6b25f2ab&hm=a71a182e85745bcf8604773b23479b06220d00040fef81fceea1aed38352db65&', 'https://cdn.discordapp.com/attachments/1583679647626043484/1583679714042847262/rio-futaba_1.gif?ex=6b27442b&is=6b25f2ab&hm=b3dcb625a18bd64ef5e2fbd81a4d4440010ae88a47059fe20cf3298925c5204e&', 'https://cdn.discordapp.com/attachments/1583679647626043484/1583679713711362120/kanokari-anime-glasses.gif?ex=6b27442b&is=6b25f2ab&hm=af8f9c9cf03acf59085c4c38d5080cea7d998bdfc831f1c867cb719285cd6b2a&'];

		// Get a random gif
		const randomGif = gifs[Math.floor(Math.random() * gifs.length)];

		// Get a random value
		const percentage = Math.floor(Math.random() * 101);
		const percentageBar = ['[ █ █ █ █ █ █ █ █ █ █ ]', '[ █ █ █ █ █ █ █ █ █ [] ]', '[ █ █ █ █ █ █ █ █ [] [] ]', '[ █ █ █ █ █ █ █ [] [] [] ]', '[ █ █ █ █ █ █ [] [] [] [] ]', '[ █ █ █ █ █ [] [] [] [] [] ]', '[ █ █ █ █ [] [] [] [] [] [] ]', '[ █ █ █ [] [] [] [] [] [] [] ]', '[ █ █ [] [] [] [] [] [] [] [] ]', '[ █ [] [] [] [] [] [] [] [] [] ]', '[ [] [] [] [] [] [] [] [] [] [] ]'];

		// Structure the final result
		const bar = percentageBar[percentage === 100 ? 0 : 11 - Math.floor((percentage / 10) + 1)];

		// Random phrases
		const phrases = ['A própria definição de genialidade. Einstein pediria conselhos.', 'Sua capacidade intelectual deveria ser estudada pela NASA.', 'Tem conhecimento suficiente para resolver os problemas da humanidade.', 'Uma mente brilhante que está sempre alguns passos à frente.', 'Claramente acima da média. O cérebro trabalha em alta performance.', 'Inteligência não falta, mas também não sobra.', 'Tem potencial intelectual, só precisa lembrar de usá-lo.', 'Às vezes surpreende com uma ideia realmente inteligente.', 'O raciocínio funciona, mas parece estar em manutenção.', 'Pensar não é exatamente seu ponto forte.', 'O cérebro está presente apenas para fins estéticos.'];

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
	    await interaction.followUp(`🤓 ** ${phrase}**`);
	}
};