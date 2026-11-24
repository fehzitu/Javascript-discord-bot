const emptyRow = require('./emptyRow.js');
const buttonRow = require('./buttonRow.js');
const button = require('./button.js');
const embed = require('./embed.js');

function createComponents(client) {
	return Object.assign({}, emptyRow, {
		createButtonRow: buttonRow.createButtonRow(client)
	}, button, embed);
};

module.exports = { createComponents };