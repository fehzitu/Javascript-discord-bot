const { SlashCommandBuilder } = require('discord.js');

// Command name and context
const commandName = 'gay';

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName(`${commandName}`).setDescription(`Veja o quão ${commandName} você é`),
	async execute(interaction) {
		// Anime gifs
		const gifs = ['https://cdn.discordapp.com/attachments/1583832615184629820/1583832675930865704/tumblr_2ea7b85c841d26bfb57378167fb2dece_0479c36d_500.gif?ex=6b27d2a0&is=6b268120&hm=4aba2e83d8f664d540cc800c48ecaa0d8f3aa2ae330e36810a38737825da1c3e&', 'https://cdn.discordapp.com/attachments/1583832615184629820/1583832676316745759/d5f6374d6045496826adc61a933e24f3.gif?ex=6b27d2a0&is=6b268120&hm=151b2107ca1a0a6391bd16751cde8bdfb459e5afc895b6b907b2d2e63e1f5244&', 'https://cdn.discordapp.com/attachments/1583832615184629820/1583832676677328949/2bd53c32fa9dcb37e580ffb52c751d70.gif?ex=6b27d2a0&is=6b268120&hm=a49b597bb0d6e7199c70f7a106babef9691194f6e78875837e0f6a4cc1ae95ec&', 'https://cdn.discordapp.com/attachments/1583832615184629820/1583832677503467540/tumblr_mqjqqaxQP81sttb3io1_500.gif?ex=6b27d2a0&is=6b268120&hm=6b69902707ca2ffdb69aec78ef2b503ce4733043ba95bfd468180a0b948b5856&', 'https://cdn.discordapp.com/attachments/1583832615184629820/1583832677893541918/tumblr_bb6cdfdbbd4e9e2bb663d039e6c315a5_1647d9a8_500.gif?ex=6b27d2a0&is=6b268120&hm=dcee585d44bd5fc76869a7bcc4888b752c1f18efdddc507b4af7791ee24e014d&', 'https://cdn.discordapp.com/attachments/1583832615184629820/1583832678652969152/73050eb3faaad20177b189ffd63ac787.gif?ex=6b27d2a0&is=6b268120&hm=14b5b88b5bf381b9ef008bc626bde0e6c6f244c923ab9ded2d2de9e2eb72c642&', 'https://cdn.discordapp.com/attachments/1583832615184629820/1583832678262771733/tumblr_p25oe5lh2K1vlvhpho5_r1_540.gif?ex=6b27d2a0&is=6b268120&hm=a3337f42e5796d0e415918694ccfb869c50e2c0670f81f615a22831873deb605&'];

		// Get a random gif
		const randomGif = gifs[Math.floor(Math.random() * gifs.length)];

		// Get a random value
		const percentage = Math.floor(Math.random() * 101);
		const percentageBar = ['[ █ █ █ █ █ █ █ █ █ █ ]', '[ █ █ █ █ █ █ █ █ █ [] ]', '[ █ █ █ █ █ █ █ █ [] [] ]', '[ █ █ █ █ █ █ █ [] [] [] ]', '[ █ █ █ █ █ █ [] [] [] [] ]', '[ █ █ █ █ █ [] [] [] [] [] ]', '[ █ █ █ █ [] [] [] [] [] [] ]', '[ █ █ █ [] [] [] [] [] [] [] ]', '[ █ █ [] [] [] [] [] [] [] [] ]', '[ █ [] [] [] [] [] [] [] [] [] ]', '[ [] [] [] [] [] [] [] [] [] [] ]'];

		// Structure the final result
		const bar = percentageBar[percentage === 100 ? 0 : 11 - Math.floor((percentage / 10) + 1)];

		// Random phrases
		const phrases = ['É o arco-íris em forma de pessoa. Não existe dúvida alguma.', 'Se fosse mais colorido, seria um desfile inteiro.', 'O orgulho já vem de fábrica.', 'Tem mais brilho que uma parada inteira.', 'O arco-íris definitivamente conhece essa pessoa.', 'Está no meio do caminho entre o discreto e o extravagante.', 'Tem um toque de orgulho que não passa despercebido.', 'O arco-íris já apareceu algumas vezes por aqui.', 'É difícil dizer, mas existem algumas pistas.', 'O radar não detectou muita coisa por enquanto.', 'O arco-íris nem sabe que essa pessoa existe.'];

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
	    await interaction.followUp(`**🌈 ${phrase}**`);
	}
};