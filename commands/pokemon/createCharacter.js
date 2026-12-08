const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	cooldown: 5,
	data: new SlashCommandBuilder()
        .setName('create_character')
        .setDescription('Create your pokemon character'),
    async execute(interaction) {
        const { modal, logic } = interaction.client.components.createModal({
            title: 'Create your Pokémon',
            id: 'createPokemon',
            fields: [
                {
                    id: 'pokemonName',
                    label: 'Pokemon name',
                    placeholder: 'Pikachu'
                },
                {
                    id: 'pokemonDescription',
                    label: 'Description',
                    placeholder: 'Describe your Pokémon...',
                    style: 'long',
                    required: false
                }
            ],
            logic: async (interaction) => {
                const name = interaction.fields.getTextInputValue('pokemonName');
                const description = interaction.fields.getTextInputValue('pokemonDescription');

                console.log(name, description);

                await interaction.reply({
                    content: `Your Pokémon ${name} was created!`,
                    ephemeral: true
                });
            }
        });

        interaction.client.modalHandlers.set(modal.data.custom_id, logic);

        await interaction.showModal(modal);
    }
};