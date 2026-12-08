// Require the necessary discord.js modules
const fs = require('node:fs');
const path = require('node:path');
const { Client, Collection, Events, GatewayIntentBits } = require('discord.js');
const { token } = require('./config.json');

// Create a new client instance with ALL discord intents
const client = new Client({intents: Object.values(GatewayIntentBits)});

// Importing all json files custom functions
const { jsonHandler } = require('./customComponents/schemas/jsonHandler.js');

// Importing all discord custom components
const { componentsRouter } = require('./customComponents/schemas/componentsRouter.js');

// Importing all pokemon schema components
const { pokemonStructure } = require('./customComponents/schemas/pokemonStructure.js');

// Set json custom functions on our bot
client.jsonHandler = jsonHandler;

// Buttons logic handler
client.buttonHandlers = new Map();

// Modals logic handler
client.modalHandlers = new Map();

// Set all custom components on our client
client.components = componentsRouter(client);

// Set all pokemon custom components on our client
client.pokemon = pokemonStructure(client);

// Use Js collections to save all commands as a list
client.commands = new Collection();

// Use collections to create cooldown system
client.cooldowns = new Collection();

// Commands path
const foldersPath = path.join(__dirname, 'commands');
const commandFolders = fs.readdirSync(foldersPath);

// Commands folder and files
for (const folder of commandFolders) {
	const commandsPath = path.join(foldersPath, folder);
	const commandFiles = fs.readdirSync(commandsPath).filter((file) => file.endsWith('.js'));
	for (const file of commandFiles) {
		const filePath = path.join(commandsPath, file);
		const command = require(filePath);
		// Set a new item in the Collection with the key as the command name and the value as the exported module
		if ('data' in command && 'execute' in command) {
			client.commands.set(command.data.name, command);
		} else {
			console.warn(`[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`);
		};
	}
};

// Events folder and files
const eventsPath = path.join(__dirname, 'events');
const eventFiles = fs.readdirSync(eventsPath).filter((file) => file.endsWith('.js'));
for (const file of eventFiles) {
	const filePath = path.join(eventsPath, file);
	const event = require(filePath);
	if (event.once) {
		client.once(event.name, (...args) => event.execute(...args));
	} else {
		client.on(event.name, (...args) => event.execute(...args));
	};
};

// Log in to Discord with your client's token
client.login(token).catch(err => {
    console.error(`Erro no login: ${err.message}`);
});