const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('inteligente').setDescription('Veja o quão inteligente você é'),
	async execute(interaction) {
		// Anime gifs
		const gifs = [];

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
			desc: `**b3LLziTuh é:\n${bar} ${percentage}% calvo**`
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
	    await interaction.followUp(`😞 ** ${phrase}**`);
	}
};