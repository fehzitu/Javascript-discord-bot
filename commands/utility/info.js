const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder().setName('info').setDescription('Get some user info!'),
	async execute(interaction) {
		await interaction.reply(`>>> **👤 <@${interaction.user.id}>\n🪪 ${interaction.user.id}\n🏠 ${interaction.guild.name} [${interaction.guild.memberCount}]\n🎯 ${interaction.member.joinedAt.toLocaleString("pt-BR")}**`);
	}
};