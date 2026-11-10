// importing all custom components
const components = require('./customComponents/components');

module.exports = (client) => {
    // set all components into the client
    client.components = components;

    // log
    console.log('Starting importing all components');
};