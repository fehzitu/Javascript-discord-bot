function checkJson(path) {
	return console.log('check');
};

function saveJson(data, path) {
	return console.log('save');
};

function loadJson(path) {
	return console.log('load');
};

const jsonHandler = {
	check: checkJson,
	save: saveJson,
	load: loadJson
};

module.exports = { jsonHandler };