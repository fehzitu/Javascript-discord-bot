const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

// Row components must be an non empty array
function createButtonRow() {
	console.log('Create row');
};

// Buttons must be an array of button option, each object will be an button
function createButton() {
	console.log('Create button');
};

module.exports = {
    createButtonRow,
    createButton
};