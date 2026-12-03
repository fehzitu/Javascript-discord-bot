function check(path) {
	return console.log(path);
};

function save(path) {
	return console.log(path);
};

function load(path) {
	return console.log(path);
};

const jsonHandler = {
	check: check(),
	save: save(),
	load: load()
};

module.exports = { jsonHandler };