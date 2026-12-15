const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
	data: new SlashCommandBuilder().setName('calvo').setDescription('Veja o quão calvo você é'),
	async execute(interaction) {
		// Anime bald character
		const gifs = ['https://cdn.discordapp.com/attachments/1582198810057375874/1582198959735185590/Saitama_One_Punch_Man_GIF_-_Saitama_One_Punch_Man_What_-_Discover__Share_GIFs.gif?ex=6b21e11b&is=6b208f9b&hm=55b884eb4923a1320ea9a36557283d5fe61fde8d87915cb7259dca41528d9bd8&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198959185723462/a4b54be2-7bd4-44c4-968f-94d2517c9206.gif?ex=6b21e11b&is=6b208f9b&hm=f10fd8728e5109e0b7c3e08c1c97ad0706add345200876ea1d59cc166cabb115&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198936964309063/68747470733a2f2f73332e616d617a6f6e6177732e636f6d2f776174747061642d6d656469612d736572766963652f53746f7279496d6167652f4262744d75366f2d7276374462413d3d2d3131352e313663346234383136636339616265373432313138373433303033322e676966.gif?ex=6b21e116&is=6b208f96&hm=e0c2449eb811137db3fe98f77fa42bcf56afae94d48a8c039a03fa725ad14b17&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198936163328111/170338.gif?ex=6b21e116&is=6b208f96&hm=fd0630f89b61ae826e09936e62cc8cbb1b7c2327dc0132400f3d6784a24cd02c&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198935684915442/68747470733a2f2f73332e616d617a6f6e6177732e636f6d2f776174747061642d6d656469612d736572766963652f53746f7279496d6167652f7a497252365334644a522d6a71773d3d2d3131352e313663346234366232323061376437353534323836333439393830332e676966.gif?ex=6b21e116&is=6b208f96&hm=930d88e9dcfb1a8642e7a28d22f571f423176b7cb919457732c9ca444e81dca0&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198935307685928/016be532-a918-4f25-9675-861cb6da0aa6.gif?ex=6b21e116&is=6b208f96&hm=304b14f94c079c6039e069007c1cfaedd8c8a9302563312f96dc6502d3450b10&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198934938583120/68747470733a2f2f73332e616d617a6f6e6177732e636f6d2f776174747061642d6d656469612d736572766963652f53746f727949...2f49643577366c796d742d662d37513d3d2d313137313334333433342e313663346235306561643938386262393235373933323334363730362e676966.gif?ex=6b21e115&is=6b208f95&hm=08f9a74bb11aa51963947ad2c31fd7fc351ae376c8b9ffc0b4c48060a0702fd5&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198907268501726/68747470733a2f2f73332e616d617a6f6e6177732e636f6d2f776174747061642d6d656469612d736572766963652f53746f727949...652f4c4867553769716c37644e4471673d3d2d313137313334333433342e3136633462353437383637643635336534333537373935393435302e676966.gif?ex=6b21e10f&is=6b208f8f&hm=5acf5fc4f98c4e5470008d61a69fca444c0827d47cd9f021ce2fcdc5f112214a&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198906710925452/tumblr_2bcb51f447b6a216fbedafdc602d5f1f_50f2fafc_500.gif?ex=6b21e10f&is=6b208f8f&hm=44a5760dfaebe4a1140b04d23695340230494a819385c9b0ef5624ab0e501c9e&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198906203283604/tumblr_eb69d90093dda7b98d338af134fe1940_19882672_500.gif.webp?ex=6b21e10f&is=6b208f8f&hm=623e5541bff902a9aa4c3bf091b97b31d8b6f9c7a25591f6d0418a0afbe0872f&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198904689004604/tumblr_7c483916e21dcafe38be9bb2228643ef_80052f12_500.gif?ex=6b21e10e&is=6b208f8e&hm=808347a197b1b2df9eeb3133b4a255a3a55e7dfbf3b360331604853e31c2325e&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198904211120259/tumblr_nxir587H221qlr8pbo1_500.gif?ex=6b21e10e&is=6b208f8e&hm=4510ef4ebf2bbdccb7f22cd76215f2f6017872904e345ef4c230c5758cd795e0&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198903640686682/tumblr_o05843AEoS1uxrx9mo1_500.gif.webp?ex=6b21e10e&is=6b208f8e&hm=39b273b0019b159cfa98501cdf36709355305c2c9338309ce2ccd357b80a6b63&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198903057682592/523203be-7510-49a3-af47-a4af065856ac.gif?ex=6b21e10e&is=6b208f8e&hm=ad16700214d270721c5c00d01ee029e4a1736c70ca83501cb30a4af44c307315&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198902625665105/tumblr_nwbz0azbjT1u3acego1_500.gif.webp?ex=6b21e10e&is=6b208f8e&hm=ac84b397313b2b3ce274291198435d44fd6fa75101ffe3a6fef08db0aae78c95&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198902000459786/tumblr_4d5d2dc2b8c8df7bfbb9b0cdbd67c39a_48d113dd_500.gif?ex=6b21e10e&is=6b208f8e&hm=93b1e9276608cf68f75a1fbee4a9f5b3f6a8a08625b34bab40828ba6f1702bbb&', 'https://cdn.discordapp.com/attachments/1582198810057375874/1582198901505654887/Fan_Art_Blog.gif?ex=6b21e10d&is=6b208f8d&hm=61627a48e7d00c79d6902ae0c63dc8c79d078c00a3ef265af2fcabed61fde39b&'];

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