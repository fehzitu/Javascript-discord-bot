const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('calvo').setDescription('Veja o quão calvo você é'),
	async execute(interaction) {
		// Anime bald character
		const gifs = ['https://cdn.discordapp.com/attachments/1582198810057375874/1582409543823003708/68c2761a882ac160f84d657868c08b40.gif?ex=6b22a53a&is=6b2153ba&hm=c3caad51d7b42fdeccae29ec24d74fe897fc6c1fe572855f43b29ece8fc7ec02&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582409543160434828/355eb9f108d324e1e00b94e1accb04cc.gif?ex=6b22a53a&is=6b2153ba&hm=ff0a4ad5a990e70931c18432ac616e306de39456768682c0861a883880bbc2bd&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198959735185590/Saitama_One_Punch_Man_GIF_-_Saitama_One_Punch_Man_What_-_Discover__Share_GIFs.gif?ex=6b21e11b&is=6b208f9b&hm=55b884eb4923a1320ea9a36557283d5fe61fde8d87915cb7259dca41528d9bd8&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198959185723462/a4b54be2-7bd4-44c4-968f-94d2517c9206.gif?ex=6b21e11b&is=6b208f9b&hm=f10fd8728e5109e0b7c3e08c1c97ad0706add345200876ea1d59cc166cabb115&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198936964309063/68747470733a2f2f73332e616d617a6f6e6177732e636f6d2f776174747061642d6d656469612d736572766963652f53746f7279496d6167652f4262744d75366f2d7276374462413d3d2d3131352e313663346234383136636339616265373432313138373433303033322e676966.gif?ex=6b21e116&is=6b208f96&hm=e0c2449eb811137db3fe98f77fa42bcf56afae94d48a8c039a03fa725ad14b17&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198936163328111/170338.gif?ex=6b21e116&is=6b208f96&hm=fd0630f89b61ae826e09936e62cc8cbb1b7c2327dc0132400f3d6784a24cd02c&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198935684915442/68747470733a2f2f73332e616d617a6f6e6177732e636f6d2f776174747061642d6d656469612d736572766963652f53746f7279496d6167652f7a497252365334644a522d6a71773d3d2d3131352e313663346234366232323061376437353534323836333439393830332e676966.gif?ex=6b21e116&is=6b208f96&hm=930d88e9dcfb1a8642e7a28d22f571f423176b7cb919457732c9ca444e81dca0&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198935307685928/016be532-a918-4f25-9675-861cb6da0aa6.gif?ex=6b21e116&is=6b208f96&hm=304b14f94c079c6039e069007c1cfaedd8c8a9302563312f96dc6502d3450b10&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198934938583120/68747470733a2f2f73332e616d617a6f6e6177732e636f6d2f776174747061642d6d656469612d736572766963652f53746f727949...2f49643577366c796d742d662d37513d3d2d313137313334333433342e313663346235306561643938386262393235373933323334363730362e676966.gif?ex=6b21e115&is=6b208f95&hm=08f9a74bb11aa51963947ad2c31fd7fc351ae376c8b9ffc0b4c48060a0702fd5&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198907268501726/68747470733a2f2f73332e616d617a6f6e6177732e636f6d2f776174747061642d6d656469612d736572766963652f53746f727949...652f4c4867553769716c37644e4471673d3d2d313137313334333433342e3136633462353437383637643635336534333537373935393435302e676966.gif?ex=6b21e10f&is=6b208f8f&hm=5acf5fc4f98c4e5470008d61a69fca444c0827d47cd9f021ce2fcdc5f112214a&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198906710925452/tumblr_2bcb51f447b6a216fbedafdc602d5f1f_50f2fafc_500.gif?ex=6b21e10f&is=6b208f8f&hm=44a5760dfaebe4a1140b04d23695340230494a819385c9b0ef5624ab0e501c9e&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198906203283604/tumblr_eb69d90093dda7b98d338af134fe1940_19882672_500.gif.webp?ex=6b21e10f&is=6b208f8f&hm=623e5541bff902a9aa4c3bf091b97b31d8b6f9c7a25591f6d0418a0afbe0872f&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198904689004604/tumblr_7c483916e21dcafe38be9bb2228643ef_80052f12_500.gif?ex=6b21e10e&is=6b208f8e&hm=808347a197b1b2df9eeb3133b4a255a3a55e7dfbf3b360331604853e31c2325e&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198904211120259/tumblr_nxir587H221qlr8pbo1_500.gif?ex=6b21e10e&is=6b208f8e&hm=4510ef4ebf2bbdccb7f22cd76215f2f6017872904e345ef4c230c5758cd795e0&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198903640686682/tumblr_o05843AEoS1uxrx9mo1_500.gif.webp?ex=6b21e10e&is=6b208f8e&hm=39b273b0019b159cfa98501cdf36709355305c2c9338309ce2ccd357b80a6b63&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198903057682592/523203be-7510-49a3-af47-a4af065856ac.gif?ex=6b21e10e&is=6b208f8e&hm=ad16700214d270721c5c00d01ee029e4a1736c70ca83501cb30a4af44c307315&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198902625665105/tumblr_nwbz0azbjT1u3acego1_500.gif.webp?ex=6b21e10e&is=6b208f8e&hm=ac84b397313b2b3ce274291198435d44fd6fa75101ffe3a6fef08db0aae78c95&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198902000459786/tumblr_4d5d2dc2b8c8df7bfbb9b0cdbd67c39a_48d113dd_500.gif?ex=6b21e10e&is=6b208f8e&hm=93b1e9276608cf68f75a1fbee4a9f5b3f6a8a08625b34bab40828ba6f1702bbb&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198901505654887/Fan_Art_Blog.gif?ex=6b21e10d&is=6b208f8d&hm=61627a48e7d00c79d6902ae0c63dc8c79d078c00a3ef265af2fcabed61fde39b&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582409591160049675/tumblr_ccb8ec6149ee3bc9e44bc6fd9bb3f0b4_1b628a1a_540.gif?ex=6b22a546&is=6b2153c6&hm=928c727c131566a520d6f741a10e7f19737546b2b42669a6df0c7e899ffe60e2&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582409590711263332/avatar-the.gif?ex=6b22a546&is=6b2153c6&hm=a9e792cfe4a416d5daf5a4d243e7dc6a19d20ff3277a4b079bf03b35d330e025&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582409589993898114/tumblr_e7b77e39535f8ecf5be2fdfe8a9fac10_c1b12ef7_640.gif?ex=6b22a546&is=6b2153c6&hm=baf823bf75edc8436624b0a531100ab01492479ebb8c30984dca7c4028d58701&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582409545974554767/1a639d3e422dde04af36fb846bd2d5c6.gif?ex=6b22a53b&is=6b2153bb&hm=1256b1bd0493db0033f2c1b829c245eae9b8679944adc030babbdc52d62fbd70&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582409545102131423/8c43b4f8591b2d6f4ee836f378c20bae.gif?ex=6b22a53b&is=6b2153bb&hm=09129f143dd95596dcb77a4da5a26cb00c40ae5f41b157cce6797d4de3232b6d&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582409544322252952/86a96c5247f67118843b44c690851a39.gif?ex=6b22a53b&is=6b2153bb&hm=a2c412643a8a058667f91a6a1f7a0959bc46a6ed4d9856a649b2fa8bc6f6af96&'];

		// Get a random gif
		const randomGif = gifs[Math.floor(Math.random() * gifs.length)];

		// Get a random value
		const percentage = Math.floor(Math.random() * 101);
		const percentageBar = ['[ █ █ █ █ █ █ █ █ █ █ ]', '[ █ █ █ █ █ █ █ █ █ [] ]', '[ █ █ █ █ █ █ █ █ [] [] ]', '[ █ █ █ █ █ █ █ [] [] [] ]', '[ █ █ █ █ █ █ [] [] [] [] ]', '[ █ █ █ █ █ [] [] [] [] [] ]', '[ █ █ █ █ [] [] [] [] [] [] ]', '[ █ █ █ [] [] [] [] [] [] [] ]', '[ █ █ [] [] [] [] [] [] [] [] ]', '[ █ [] [] [] [] [] [] [] [] [] ]', '[ [] [] [] [] [] [] [] [] [] [] ]'];

		// Structure the final result
		let bar;
		if (percentage == 0) bar = percentageBar[11];
		if (percentage >= 1 && percentage <= 9) bar = percentageBar[10];
		if (percentage >= 10 && percentage <= 19) bar = percentageBar[9];
		if (percentage >= 20 && percentage <= 29) bar = percentageBar[8];
		if (percentage >= 30 && percentage <= 39) bar = percentageBar[7];
		if (percentage >= 40 && percentage <= 49) bar = percentageBar[6];
		if (percentage >= 50 && percentage <= 59) bar = percentageBar[5];
		if (percentage >= 60 && percentage <= 69) bar = percentageBar[4];
		if (percentage >= 70 && percentage <= 79) bar = percentageBar[3];
		if (percentage >= 80 && percentage <= 89) bar = percentageBar[2];
		if (percentage >= 90 && percentage <= 99) bar = percentageBar[1];
		if (percentage == 100) bar = percentageBar[0];

		// Create our default embed
		const embed = interaction.client.components.createEmbed({
			title: '**🔮 𝗧𝗘𝗦𝗧𝗘 𝗗𝗘 𝗖𝗔𝗟𝗩𝗜𝗖𝗜𝗘**',
			desc: `**b3LLziTuh é:\n${bar} ${percentage}% calvo**`
		});

		// Aditional itens to embed
		embed
		.setAuthor({
			name: 'Agatha.gg',
			iconURL: 'https://cdn.discordapp.com/attachments/1581338032831995976/1581817559496523776/game-controller.png?ex=6b207de6&is=6b1f2c66&hm=5a08126fbb878bd6ac8d31e8dbe7503f0bb41c06c0ba271397ac9689e850bea6&',
			url: 'https://discord.com/oauth2/authorize?client_id=1558343046934827042'
		})
		.setImage(randomGif)

		// Response
	    await interaction.reply({
	    	embeds: [embed]
	    });
	}
};