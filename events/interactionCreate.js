const { Events, MessageFlags, Collection } = require('discord.js');

module.exports = {
	name: Events.InteractionCreate,
	async execute(interaction) {
	    // Get time to use cooldowns on interactions
	    const now = Date.now();
	    const { cooldowns } = interaction.client;

	    // Execute an action when client receives an chat input interaction
	    if (interaction.isChatInputCommand()) {
	    	// Get command name
		    const command = interaction.client.commands.get(interaction.commandName);
	
	        // Command error log
	    	if (!command) {
	    		console.error(`${interaction.commandName} não é um comando válido`);

	    		return;
	    	};
	
	        // Check cooldowns
		    if (!cooldowns.has(command.data.name)) {
		        cooldowns.set(command.data.name, new Collection());
		    };
	
	        // Get the timestamps to compare with cooldown
		    const timestamps = cooldowns.get(command.data.name);
		    const defaultCooldownDuration = 5;
		    const cooldownAmount = (command.cooldown ?? defaultCooldownDuration) * 1_000;
	
		    // Check cooldown
		    if (timestamps.has(interaction.user.id)) {
		        const expirationTime = timestamps.get(interaction.user.id) + cooldownAmount;

		        if (now < expirationTime) {
		            const expiredTimestamp = Math.round(expirationTime / 1_000);

		            return interaction.reply({
		                content: `Sem floodar /\`${command.data.name}\` agora espere <t:${expiredTimestamp}:R>.`,
		                flags: MessageFlags.Ephemeral
		            });
		        };
		    };
	
	        // Clear cooldown
		    timestamps.set(interaction.user.id, now);
		    setTimeout(() => timestamps.delete(interaction.user.id), cooldownAmount);
	    
	        // Command handler
	    	try {
	    		console.log(interaction.user.globalName, `usou: /${interaction.commandName}`);

	    		await command.execute(interaction);
	    	} catch (error) {
	    		console.error(error);

	    		if (interaction.replied || interaction.deferred) {
	    			await interaction.followUp({
	    				content: '[Erro] Tivemos problemas ao executar esse comando',
	    				flags: MessageFlags.Ephemeral,
	    			});
	    		} else {
	    			await interaction.reply({
	    				content: '[Erro] Tivemos problemas ao executar esse comando',
	    				flags: MessageFlags.Ephemeral,
	    			});
	    		};
	    	};
	    } else if (interaction.isButton()) {
	    	// Get button logic
	    	const logic = interaction.client.buttonHandlers.get(interaction.customId);

	    	if (!logic) await interaction.reply({
	    				content: 'Esse botão não tem lógica programada❗️',
	    				flags: MessageFlags.Ephemeral
	    			});

	    	// Button handler
	    	try {
	    		await logic(interaction);
	    	} catch (error) {
	    		console.error(error);
	    		if (interaction.replied || interaction.deferred) {
	    			await interaction.followUp({
	    				content: '[Erro] Tivemos problemas ao processar esse botão',
	    				flags: MessageFlags.Ephemeral
	    			});
	    		} else {
	    			await interaction.reply({
	    				content: '[Erro] Tivemos problemas ao processar esse botão',
	    				flags: MessageFlags.Ephemeral
	    			});
	    		};
	    	};
	    } else if (interaction.isModalSubmit()) {
	    	// Get modal logic
	    	const logic = interaction.client.modalHandlers.get(interaction.customId);

	    	// Default modal handler
			if (interaction.customId ==='defaultModal') {
				return interaction.reply({
					content: 'Enviamos para Agatha 👍',
					flags: MessageFlags.Ephemeral
				});
			};
		
			// Check modal logic
			if (!logic) {
				return interaction.reply({
					content: interaction.customId === 'noId'
						? 'Esse modal não tem um "id" válido ❓️'
						: 'Esse modal não tem lógica programada ❗️',
					flags: MessageFlags.Ephemeral
				});
			};
		
			// Modal handler
			try {
				await logic(interaction);
			} catch (error) {
				console.error(error);
		
				if (interaction.replied || interaction.deferred) {
					await interaction.followUp({
						content: '[Erro] Tivemos problemas ao processar esse modal',
						flags: MessageFlags.Ephemeral
					});
				} else {
					await interaction.reply({
						content: '[Erro] Tivemos problemas ao processar esse botão',
						flags: MessageFlags.Ephemeral
					});
				};
			};
	    };
	}
};