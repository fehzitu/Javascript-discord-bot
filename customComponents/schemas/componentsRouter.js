const emptyRow = require('../discord/emptyRow.js');
const buttonRow = require('../discord/buttonRow.js');
const button = require('../discord/button.js');
const embed = require('../discord/embed.js');

function componentsRouter(client) {
	return Object.assign({}, emptyRow, {
		createButtonRow: buttonRow.createButtonRow(client)
	}, button, embed);
};

module.exports = { componentsRouter };