/*
// Our apis
const apis = [{ name: 'Pokemon V2', key: 'https://pokeapi.co/api/v2/pokemon/1'}];

// Check api main function
async function getApiData(apis) {
	// Execute some functions for all apis
	apis.forEach(async (api) => {
		// Check log
		console.log(`Checking "${api.name}" api status`);
	
		// Get api data
		const apiRes = await fetch(api.key);
	
		// Check api response
		await apiRes.status == 200 && await apiRes.ok? console.log(`"${api.name}" is online and responding`): console.log(`"${api.name}" isn't responding`);
	});
};

// Execute
getApiData(apis);
*/

console.log('Api check OFF for testing');