const { SlashCommandBuilder } = require('discord.js');

// Command name and context
const commandName = 'calvo';

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName(`${commandName}`).setDescription(`Veja o quão ${commandName} você é`),
	async execute(interaction) {
		// Anime gifs
		const gifs = ['https://cdn.discordapp.com/attachments/1582574784405831822/1582579170792181830/68747470733a2f2f73332e616d617a6f6e6177732e636f6d2f776174747061642d6d656469612d736572766963652f53746f7279496d6167652f4262744d75366f2d7276374462413d3d2d3131352e313663346234383136636339616265373432313138373433303033322e676966.gif?ex=6b234335&is=6b21f1b5&hm=1c56005f2a01bcc3c541bdbee2d2badbb9fdd5fb4381f2321092db5502f129a2&', 'https://cdn.discordapp.com/attachments/1582574784405831822/1582579170427404472/170338.gif?ex=6b234335&is=6b21f1b5&hm=52afc7a8b2f0f27085ad14560304fadd40c2317c7c8586494746804260b5a36b&', 'https://cdn.discordapp.com/attachments/1582574784405831822/1582579170104447009/a4b54be2-7bd4-44c4-968f-94d2517c9206.gif?ex=6b234335&is=6b21f1b5&hm=2e62cd1488036628e38706f25ba3569195d7ddf1572f8349adf3c82ec199c6ed&', 'https://cdn.discordapp.com/attachments/1582574784405831822/1582577916561199225/68747470733a2f2f73332e616d617a6f6e6177732e636f6d2f776174747061642d6d656469612d736572766963652f53746f727949...2f49643577366c796d742d662d37513d3d2d313137313334333433342e313663346235306561643938386262393235373933323334363730362e676966.gif?ex=6b23420a&is=6b21f08a&hm=deb4caa77a7a03a9a9700f358bb37ade71aee7c625ae30113b6eea3287908ea8&', 'https://cdn.discordapp.com/attachments/1582574784405831822/1582577915768348792/68747470733a2f2f73332e616d617a6f6e6177732e636f6d2f776174747061642d6d656469612d736572766963652f53746f7279496d6167652f7a497252365334644a522d6a71773d3d2d3131352e313663346234366232323061376437353534323836333439393830332e676966.gif?ex=6b234209&is=6b21f089&hm=0c21bb3aebc55491eb9aa95500fe1aa79128fdb30e8c54310453b509ef355354&', 'https://cdn.discordapp.com/attachments/1582574784405831822/1582577914740736084/016be532-a918-4f25-9675-861cb6da0aa6.gif?ex=6b234209&is=6b21f089&hm=67daefa89212fa0a77be027a728c8e52f9352606ecd14ff0ec2612e8794ce901&', 'https://cdn.discordapp.com/attachments/1582574784405831822/1582577913969254551/68747470733a2f2f73332e616d617a6f6e6177732e636f6d2f776174747061642d6d656469612d736572766963652f53746f727949...652f4c4867553769716c37644e4471673d3d2d313137313334333433342e3136633462353437383637643635336534333537373935393435302e676966.gif?ex=6b234209&is=6b21f089&hm=09411cd607997b05e12da6918958d0bf320815bd6f43c6ca673223265ffca3b2&', 'https://cdn.discordapp.com/attachments/1582574784405831822/1582577913297903780/tumblr_nxir587H221qlr8pbo1_500.gif?ex=6b234209&is=6b21f089&hm=79a9a6460f325dea18147b0f4bda752b695891c595059e2c7e4c64960212b8c8&', 'https://cdn.discordapp.com/attachments/1582574784405831822/1582577912542920840/tumblr_2bcb51f447b6a216fbedafdc602d5f1f_50f2fafc_500.gif?ex=6b234209&is=6b21f089&hm=507e28c2ecee4d4c611a66cc1c6cbb2536b4e8051625b4ed291e4bab1dd8a60e&', 'https://cdn.discordapp.com/attachments/1582574784405831822/1582577911750467754/tumblr_eb69d90093dda7b98d338af134fe1940_19882672_500.gif.webp?ex=6b234209&is=6b21f089&hm=e458533c56863f21176c6f102d77c1b5311372e44992acbe1c932b57d631e34a&', 'https://cdn.discordapp.com/attachments/1582574784405831822/1582577910991294494/tumblr_7c483916e21dcafe38be9bb2228643ef_80052f12_500.gif?ex=6b234208&is=6b21f088&hm=6076c98aadbb9375c5efb31dbf0cde09fcc42dfe11164799ea8fec30e619c5ea&', 'https://cdn.discordapp.com/attachments/1582574784405831822/1582577809925079120/tumblr_o05843AEoS1uxrx9mo1_500.gif.webp?ex=6b2341f0&is=6b21f070&hm=40f6427df34c1557c4562641c34071620b67ff7116d0a483a3f935ec41edeefb&', 'https://cdn.discordapp.com/attachments/1582574784405831822/1582577809593995305/523203be-7510-49a3-af47-a4af065856ac.gif?ex=6b2341f0&is=6b21f070&hm=2c1ed58d840ad2062e1185263ec8006d7e47c8a76ead9730dc80c65efcec0b17&', 'https://cdn.discordapp.com/attachments/1582574784405831822/1582577809224761424/tumblr_nwbz0azbjT1u3acego1_500.gif.webp?ex=6b2341f0&is=6b21f070&hm=6f958ff1fa8467860a196c2c5a92d609bf133d79852cf487c73eefa9949924f8&', 'https://cdn.discordapp.com/attachments/1582574784405831822/1582577808675446924/Fan_Art_Blog.gif?ex=6b2341f0&is=6b21f070&hm=4c568d92141786ee45003bd67000e065d9d3321f8c1e42e588017f33c1a9d8a3&', 'https://cdn.discordapp.com/attachments/1582574784405831822/1582577808096501792/tumblr_4d5d2dc2b8c8df7bfbb9b0cdbd67c39a_48d113dd_500.gif?ex=6b2341f0&is=6b21f070&hm=34a76a3d8258020572dd76617f7ca4a2fe39860069fce8c852a37c9af0a70be4&', 'https://cdn.discordapp.com/attachments/1582574784405831822/1582577771983413309/68c2761a882ac160f84d657868c08b40.gif?ex=6b2341e7&is=6b21f067&hm=36441192f857e4b57c560d79dd0f1092b8a1bf9be6dba5949417acc7c5c99cba&', 'https://cdn.discordapp.com/attachments/1582574784405831822/1582577771467509911/355eb9f108d324e1e00b94e1accb04cc.gif?ex=6b2341e7&is=6b21f067&hm=5f1a7790baabbfcb6a33932be9f902de6c5946347d80eb15fbc634e228dc9a2d&', 'https://cdn.discordapp.com/attachments/1582574784405831822/1582577771115454555/86a96c5247f67118843b44c690851a39.gif?ex=6b2341e7&is=6b21f067&hm=a115cefb0a6bf3b0416435725aef240e6630953b8a280ba53d08193f1d1c6ab3&', 'https://cdn.discordapp.com/attachments/1582574784405831822/1582577770637168740/8c43b4f8591b2d6f4ee836f378c20bae.gif?ex=6b2341e7&is=6b21f067&hm=143e219e4f538c9cffea9c45d234c17b2de5b4819132fe7598e147e2ab0692a7&', 'https://cdn.discordapp.com/attachments/1582574784405831822/1582577770246963351/tumblr_e7b77e39535f8ecf5be2fdfe8a9fac10_c1b12ef7_640.gif?ex=6b2341e7&is=6b21f067&hm=86684c8536103f190df02373efc412a8c920dd93864e4248442bb5194437cda4&', 'https://cdn.discordapp.com/attachments/1582574784405831822/1582577769856897114/1a639d3e422dde04af36fb846bd2d5c6.gif?ex=6b2341e7&is=6b21f067&hm=f7736d0a94d66ed1d3e604fc157a645316ddaae1f5d5f9e37bc2eb56cba51d80&'];

		// Get a random gif
		const randomGif = gifs[Math.floor(Math.random() * gifs.length)];

		// Get a random value
		const percentage = Math.floor(Math.random() * 101);
		const percentageBar = ['[ █ █ █ █ █ █ █ █ █ █ ]', '[ █ █ █ █ █ █ █ █ █ [] ]', '[ █ █ █ █ █ █ █ █ [] [] ]', '[ █ █ █ █ █ █ █ [] [] [] ]', '[ █ █ █ █ █ █ [] [] [] [] ]', '[ █ █ █ █ █ [] [] [] [] [] ]', '[ █ █ █ █ [] [] [] [] [] [] ]', '[ █ █ █ [] [] [] [] [] [] [] ]', '[ █ █ [] [] [] [] [] [] [] [] ]', '[ █ [] [] [] [] [] [] [] [] [] ]', '[ [] [] [] [] [] [] [] [] [] [] ]'];

		// Structure the final result
		const bar = percentageBar[percentage === 100 ? 0 : 11 - Math.floor((percentage / 10) + 1)];

		// Random phrases
		const phrases = ['O barbeiro já desistiu. Não existe mais nada para cortar.', 'O couro cabeludo tem mais protagonismo que o próprio rosto.', 'O vento não encontra resistência alguma nessa cabeça.', 'O shampoo é praticamente um investimento desnecessário.', 'A entrada já está virando estacionamento.', 'O cabelo está começando a abandonar o barco.', 'Já dá pra perceber alguns sinais de desmatamento.', 'O pente ainda é útil, mas está ficando entediado.', 'O cabelo está firme e forte, sem grandes ameaças.', 'A cabeleira está em plena atividade. Nenhum sinal de perigo.', 'Cabelo de sobra! O único problema é saber o que fazer com ele.'];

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
	    await interaction.followUp(`😞 ** ${phrase}**`);
	}
};