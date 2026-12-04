const emptyRow = require('../discord/emptyRow.js');
const buttonRow = require('../discord/buttonRow.js');
const button = require('../discord/button.js');
const embed = require('../discord/embed.js');
const modal = require('../discord/modal.js');

function componentsRouter(client) {
	return Object.assign({}, embed, button, modal, emptyRow, {
		createButtonRow: buttonRow.createButtonRow(client)
	}, {
		createModal: modal.createModal(client)
	});
};

module.exports = { componentsRouter };