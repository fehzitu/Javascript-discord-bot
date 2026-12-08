const { ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } = require('discord.js');

// Create a modal to show
function createModal(client) {
    return function(modal) {
        // Default modal
        const defaultModal = new ModalBuilder()
        .setCustomId('defaultModal')
        .setTitle(`Agatha.gg ${client.guilds.cache.reduce((total, guild) => total + guild.memberCount, 0).toLocaleString('pt-BR')} users!`);

        // Default modal input
        const defaultInput = new TextInputBuilder()
        .setCustomId('defaultModalLabel')
        .setLabel('Say something to Agatha here:')
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

        // Adding default modal components
        defaultModal.addComponents(
            new ActionRowBuilder().addComponents(defaultInput)
        );

        // Default modal logic
        const defaultLogic = async (interaction) => {
            const content = interaction.fields.getTextInputValue('defaultModalLabel');

            await interaction.reply({
                content: 'What you said was sent to Agatha',
                ephemeral: true
            });

            console.log(interaction.user.globalName, `said: ${content}`);
        };

        // Check if modal is empty or undefined
        if (
            !modal ||
            (Array.isArray(modal) && modal.length === 0) ||
            (typeof modal === 'object' && !Array.isArray(modal) && Object.keys(modal).length === 0)
        ) {
            return {
                modal: defaultModal,
                logic: defaultLogic
            };
        };

        // Modal details
        let title = modal.title || 'No title modal';
        const id = modal.id || 'noId';

        if (!modal.id) title = 'No id modal';

        if (!modal.title && !modal.id) {
            title = 'No title and id modal';
        };

        // Final modal
        const finalModal = new ModalBuilder()
        .setCustomId(id)
        .setTitle(title);

        // Default custom input
        const customInput = new TextInputBuilder()
        .setCustomId('defaultInput')
        .setLabel('Say anything:')
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

        // Modal fields
        if (Array.isArray(modal.fields) && modal.fields.length > 0) {
            const tempComponents = [];

            modal.fields.slice(0, 5).forEach((field, index) => {
                // Field details
                const fieldId = field.id || `field_${index + 1}`;
                const fieldLabel = field.label || 'Say anything:';

                // Input style
                const inputStyle = field.style === 'long'
                    ? TextInputStyle.Paragraph
                    : TextInputStyle.Short;

                // Create input
                const input = new TextInputBuilder()
                .setCustomId(fieldId)
                .setLabel(fieldLabel)
                .setPlaceholder(field.placeholder || '')
                .setStyle(inputStyle)
                .setRequired(field.required ?? true);

                if (field.minLength !== undefined) {
                    input.setMinLength(field.minLength);
                };

                if (field.maxLength !== undefined) {
                    input.setMaxLength(field.maxLength);
                };

                tempComponents.push(
                    new ActionRowBuilder().addComponents(input)
                );
            });

            finalModal.addComponents(...tempComponents);
        } else {
            // Adding default custom input
            finalModal.addComponents(
                new ActionRowBuilder().addComponents(customInput)
            );
        };

        // Return custom modal
        return {
            modal: finalModal,
            logic: typeof modal.logic === 'function' ? modal.logic : null
        };
    };
};

module.exports = { createModal };