const { EmbedBuilder } = require('discord.js');

// This param must be an object
function createEmbed(embed) {
	// Create our embed
	const defaultEmbed = new EmbedBuilder()
	.setColor('Random')
	.setAuthor({
		name: 'Versão: 0.0.1',
		iconURL: 'https://cdn.discordapp.com/avatars/1558343046934827042/c6c2762f101cacf892249f9729592e29.webp?size=2048',
		url: 'https://discord.com/oauth2/authorize?client_id=1558343046934827042'
	})
	.setTitle('Me adicione!')
	.setURL('https://discord.com/oauth2/authorize?client_id=1558343046934827042')
	.setThumbnail('https://cdn.discordapp.com/avatars/1558343046934827042/c6c2762f101cacf892249f9729592e29.webp?size=2048')
	.setDescription('**Talvez eu possa te ajudar**')
	.addFields([{
		name: '**Se quiser me ajudar a crescer de alguma maneira contate: [**b3LL / Kary**](https://discord.com/oauth2/authorize?client_id=1558343046934827042)**',
		value: '(Agradeço a ajuda!)'
	}])
	.setImage('https://cdn.discordapp.com/banners/1558343046934827042/1cf21ba9bcc0062f73883005c0e0052d.webp?size=2048')
	.setTimestamp()
	.setFooter({
		text: 'Atualizado',
		iconURL: 'https://cdn.discordapp.com/avatars/1558343046934827042/c6c2762f101cacf892249f9729592e29.webp?size=2048'
	});

	// Check embed
	if (embed == undefined || embed.length == 0) return defaultEmbed;

	// Embed details
	const title = embed[0].title || 'Embed sem título❓️';
	const desc = embed[0].desc || 'Embed sem descrição❓️';

	// Save our custom embed
	const customEmbed = new EmbedBuilder()
	.setTitle(title)
	.setDescription(desc)
	.setTimestamp()
	.setFooter({
		text: 'Atualizado',
		iconURL: 'https://cdn.discordapp.com/avatars/1558343046934827042/c6c2762f101cacf892249f9729592e29.webp?size=2048'
	});

	// Return our custom embed
	return customEmbed;
};

module.exports = { createEmbed };