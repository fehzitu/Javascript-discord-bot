const { EmbedBuilder } = require('discord.js');

// This param must be an object
function createEmbed(embed) {
	// Create our embed
	const defaultEmbed = new EmbedBuilder()
	.setColor('Random')
	.setAuthor({
		name: 'System version: 0.0.1',
		iconURL: 'https://cdn.discordapp.com/avatars/1558343046934827042/c6c2762f101cacf892249f9729592e29.webp?size=2048',
		url: 'https://discord.com/oauth2/authorize?client_id=1558343046934827042'
	})
	.setTitle('Add me to your server!')
	.setURL('https://discord.com/oauth2/authorize?client_id=1558343046934827042')
	.setThumbnail('https://cdn.discordapp.com/avatars/1558343046934827042/c6c2762f101cacf892249f9729592e29.webp?size=2048')
	.setDescription('**Maybe i can help you and you can help me**')
	.addFields([{
		name: '**If you want to help me grow, please contact my administrators**',
		value: '[**b3LL / Kary**](https://discord.com/oauth2/authorize?client_id=1558343046934827042)'
	}])
	.setImage('https://cdn.discordapp.com/banners/1558343046934827042/1cf21ba9bcc0062f73883005c0e0052d.webp?size=2048')
	.setTimestamp()
	.setFooter({
		text: 'Updated',
		iconURL: 'https://cdn.discordapp.com/avatars/1558343046934827042/c6c2762f101cacf892249f9729592e29.webp?size=2048'
	});

	// Check embed
	if (embed == undefined || embed.length == 0) return defaultEmbed;

	// Embed details
	const title = embed[0].title || 'No title embed❓️';
	const desc = embed[0].desc || 'No description embed❓️';

	// Save our custom embed
	const customEmbed = new EmbedBuilder()
	.setTitle(title)
	.setDescription(desc)
	.setTimestamp()
	.setFooter({
		text: 'Updated',
		iconURL: 'https://cdn.discordapp.com/avatars/1558343046934827042/c6c2762f101cacf892249f9729592e29.webp?size=2048'
	});

	// Return our custom embed
	return customEmbed;
};

module.exports = { createEmbed };