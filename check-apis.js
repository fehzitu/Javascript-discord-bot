// Our apis
const apis = [/*{ name: 'Pokemon V2', key: 'https://pokeapi.co/api/v2/pokemon/1'}*/];

// Check api main function
async function getApiData(apis) {
	// Check api list
	if (apis.length == 0) {
		return console.log('Lista de api vazia, finalizando checagem!');
	};

	// Execute some functions for all apis
	apis.forEach(async (api) => {
		// Check log
		console.log(`Checando api: "${api.name}"`);
	
		// Get api data
		const apiRes = await fetch(api.key);
	
		// Check api response
		await apiRes.status == 200 && await apiRes.ok? console.log(`"${api.name}" está online e respondendo`): console.log(`Sem resposta de: "${api.name}"`);
	});
};

// Execute
getApiData(apis);