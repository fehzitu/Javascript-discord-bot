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
	.setImage('https://cdn.discordapp.com/banners/1558343046934827042/1cf21ba9bcc0062f73883005c0e0052d.webp?size=2048')
	.setTimestamp()
	.setFooter({
		text: 'Atualizado',
		iconURL: 'https://cdn.discordapp.com/avatars/1558343046934827042/c6c2762f101cacf892249f9729592e29.webp?size=2048'
	});

	// Check embed
	if (embed == 'default' || embed == undefined) return defaultEmbed;

	// Embed details
	const title = embed.title || 'Embed sem título❓️';
	const desc = embed.desc || 'Embed sem descrição❓️';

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

// Embed component example //
/*
const defaultEmbed = client.components.createEmbed('default');

const embed = client.components.createEmbed({
	title: 'embedTitleHere',
	desc: 'embedDescriptionHere'
});
*/