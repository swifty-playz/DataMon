<<<<<<< HEAD
const keyBlacklist = ['url', 'slot', 'game_index', 'effort', 'is_hidden'];
const keyWhitelist = ['level_learned_at', 'move_learn_method'];
const options = ['abilities', 'base_experience', 'forms', 'game_indices', 'height', 'id', 'location_area_encounters', 'moves', 'name', 'order', 'past_abilities', 'past_types', 'stats', 'types', 'weight', 'full data'];

export function pokeHTML() {
	document.body.innerHTML = ''; // Clears the screen

	//document.body.innerHTML += '<h1>DataMon</h1>';

	htmlImport('<h1>DataMon</h1>');

	htmlImport("<p>A tool designed for searching for specific pieces of data in one specific pokemon's database. Want Bidoof's weight? Type 'bidoof' then 'weight', and your will be granted. Don't know the key to type? Type 'full data' to get the full database of that pokemon to skim through it yourself.</p>");

	htmlImport('<input type="text" id="pokemonName" placeholder="Enter Pokemon name">');
	htmlImport('<button id="fetchMon">Fetch Pokemon</button><br>');

	htmlImport('<img src="" alt=="Pokemon Sprite" id="pokemonSprite" style="display: none">');
	htmlImport('<p id="nonMon" style="display: none"></p>');

	const select = document.createElement("select");
	select.id = "dropdown-id";
	select.className = "secStep";
	select.style.display = "none";
	for (const option of options) {
		const opt = document.createElement("option");
		opt.value = option;
		opt.textContent = option;
		opt.className = "secStep";
		opt.style.display = "none";
		select.appendChild(opt);
	}
	document.body.appendChild(select);

	const button = document.createElement("button");
	button.id = "fetchData";
	button.className = "secStep";
	button.style.display = "none";
	button.textContent = "Fetch Data";
	document.body.appendChild(button);

	const printedData = document.createElement("p");
	printedData.id = "printData";
	printedData.className = "secStep";
	printedData.style.display = "none";
	printedData.textContent = "Looking for data...";
	document.body.appendChild(printedData);

	document.getElementById("fetchMon")
  		.addEventListener("click", fetchMon);
	document.getElementById("fetchData")
		.addEventListener("click", fetchData);
}


function getOption() {
	let selectElement = document.querySelector('#dropdown-id');
	let output = selectElement.value;
	console.log(output);
	return output;
}


function htmlImport(element) {
	document.body.innerHTML += element;
}

async function fetchMon() {
	try {
		console.log("FetchMon");
		document.getElementById("nonMon").style.display = "none";

		const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
		const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

		if (!response.ok) {
			throw new Error("Could not fetch resource");
			document.getElementById("nonMon").style.display = "block";
			document.getElementById("nonMon").innerHTML = "Could not fetch resource";
		}
		
		const data = await response.json();

		const pokemonSprite = data.sprites.front_default;
		const imgElement = document.getElementById("pokemonSprite");

		imgElement.src = pokemonSprite;
		imgElement.style.display = "block";

		const secStep = document.getElementsByClassName('secStep');
		for (let element of secStep) {
			if (element instanceof HTMLInputElement || element instanceof HTMLSelectElement) {
				element.style.display = "inline-block";
			} else {
				element.style.display = "block";
			}
		}
	}
	catch(error) {
		console.error(error);
		document.getElementById("nonMon").innerHTML = error;
		document.getElementById("nonMon").style.display = "block";
	}
}


async function fetchData() {
	try {
		console.log("FetchData");
		document.getElementById("printData").innerHTML = "";
		const desiredData = getOption();

		const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
		const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

		if (!response.ok) {
			throw new Error("Could not fetch resource");
		}
		
		const data = await response.json();

		// If user input === "full data", it will output full data in console
		if (desiredData === "full data") {
			console.log(data);
			document.getElementById("printData").innerHTML = "Check console for data of this pokemon";

		// If user input is a command in the data, it will go through the process to render it
		} else if (desiredData in data) {
			let printData = document.getElementById("printData").textContent;
			printData = data[desiredData];
			if (Array.isArray(data[desiredData])) {
				for (let object of data[desiredData]) {
					getObjects(object);
					document.getElementById("printData").innerHTML += "<br>";
				}
			} else {
				console.log(data[desiredData]);
				document.getElementById("printData").innerHTML = data[desiredData];
			}
		} else {
			throw new Error("Could not fetch resource");
			document.getElementById("printData").innerHTML = "Could not fetch resource";
		}
	}
	catch(error) {
		console.error(error);
		document.getElementById("printData").innerHTML = error;
	}
}


function getObjects(object) {
	for (const [key, value] of Object.entries(object)) {
		if (checkIfObject(value)) {
			if (value !== null) {
				getObjects(value);
			}
		} else if (!checkIfObject(value)) {
			if (!checkBlacklist(key)) {
				if (!checkWhitelist(key)) {
					document.getElementById("printData").innerHTML += transformData(value, false, key);
				} else {
					document.getElementById("printData").innerHTML += transformData(value, true, key);
				}
			}
		}
	}
}


function checkIfObject(value) {
	if (typeof value === "object") {
		return true;
	} else {
		return false;
	}
}


function checkBlacklist(key) {
	if (keyBlacklist.includes(key)) {
		return true;
	} else {
		return false;
	}
}


function checkWhitelist(key) {
	if (keyWhitelist.includes(key)) {
		return true;
	} else {
		return false;
	}
}


function transformData(value, bool, key) {
	if (bool === false) {
		return `${value} `;
	} else if (bool === true) {
		return `${key} ${value} `;
	}
	//console.log("test");
=======
const keyBlacklist = ['url', 'slot', 'game_index', 'effort', 'is_hidden'];
const keyWhitelist = ['level_learned_at', 'move_learn_method'];
const options = ['abilities', 'base_experience', 'forms', 'game_indices', 'height', 'id', 'location_area_encounters', 'moves', 'name', 'order', 'past_abilities', 'past_types', 'stats', 'types', 'weight', 'full data'];

export function pokeHTML() {
	document.body.innerHTML = ''; // Clears the screen

	//document.body.innerHTML += '<h1>DataMon</h1>';

	htmlImport('<h1>DataMon</h1>');

	htmlImport("<p>A tool designed for searching for specific pieces of data in one specific pokemon's database. Want Bidoof's weight? Type 'bidoof' then 'weight', and your will be granted. Don't know the key to type? Type 'full data' to get the full database of that pokemon to skim through it yourself.</p>");

	htmlImport('<input type="text" id="pokemonName" placeholder="Enter Pokemon name">');
	htmlImport('<button id="fetchMon">Fetch Pokemon</button><br>');

	htmlImport('<img src="" alt=="Pokemon Sprite" id="pokemonSprite" style="display: none">');
	htmlImport('<p id="nonMon" style="display: none"></p>');

	const select = document.createElement("select");
	select.id = "dropdown-id";
	select.className = "secStep";
	select.style.display = "none";
	for (const option of options) {
		const opt = document.createElement("option");
		opt.value = option;
		opt.textContent = option;
		opt.className = "secStep";
		opt.style.display = "none";
		select.appendChild(opt);
	}
	document.body.appendChild(select);

	const button = document.createElement("button");
	button.id = "fetchData";
	button.className = "secStep";
	button.style.display = "none";
	button.textContent = "Fetch Data";
	document.body.appendChild(button);

	const printedData = document.createElement("p");
	printedData.id = "printData";
	printedData.className = "secStep";
	printedData.style.display = "none";
	printedData.textContent = "Looking for data...";
	document.body.appendChild(printedData);

	document.getElementById("fetchMon")
  		.addEventListener("click", fetchMon);
	document.getElementById("fetchData")
		.addEventListener("click", fetchData);
}


function getOption() {
	let selectElement = document.querySelector('#dropdown-id');
	let output = selectElement.value;
	console.log(output);
	return output;
}


function htmlImport(element) {
	document.body.innerHTML += element;
}

async function fetchMon() {
	try {
		console.log("FetchMon");
		document.getElementById("nonMon").style.display = "none";

		const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
		const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

		if (!response.ok) {
			throw new Error("Could not fetch resource");
			document.getElementById("nonMon").style.display = "block";
			document.getElementById("nonMon").innerHTML = "Could not fetch resource";
		}
		
		const data = await response.json();

		const pokemonSprite = data.sprites.front_default;
		const imgElement = document.getElementById("pokemonSprite");

		imgElement.src = pokemonSprite;
		imgElement.style.display = "block";

		const secStep = document.getElementsByClassName('secStep');
		for (let element of secStep) {
			if (element instanceof HTMLInputElement || element instanceof HTMLSelectElement) {
				element.style.display = "inline-block";
			} else {
				element.style.display = "block";
			}
		}
	}
	catch(error) {
		console.error(error);
		document.getElementById("nonMon").innerHTML = error;
		document.getElementById("nonMon").style.display = "block";
	}
}


async function fetchData() {
	try {
		console.log("FetchData");
		document.getElementById("printData").innerHTML = "";
		const desiredData = getOption();

		const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
		const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

		if (!response.ok) {
			throw new Error("Could not fetch resource");
		}
		
		const data = await response.json();

		// If user input === "full data", it will output full data in console
		if (desiredData === "full data") {
			console.log(data);
			document.getElementById("printData").innerHTML = "Check console for data of this pokemon";

		// If user input is a command in the data, it will go through the process to render it
		} else if (desiredData in data) {
			let printData = document.getElementById("printData").textContent;
			printData = data[desiredData];
			if (Array.isArray(data[desiredData])) {
				for (let object of data[desiredData]) {
					getObjects(object);
					document.getElementById("printData").innerHTML += "<br>";
				}
			} else {
				console.log(data[desiredData]);
				document.getElementById("printData").innerHTML = data[desiredData];
			}
		} else {
			throw new Error("Could not fetch resource");
			document.getElementById("printData").innerHTML = "Could not fetch resource";
		}
	}
	catch(error) {
		console.error(error);
		document.getElementById("printData").innerHTML = error;
	}
}


function getObjects(object) {
	for (const [key, value] of Object.entries(object)) {
		if (checkIfObject(value)) {
			if (value !== null) {
				getObjects(value);
			}
		} else if (!checkIfObject(value)) {
			if (!checkBlacklist(key)) {
				if (!checkWhitelist(key)) {
					document.getElementById("printData").innerHTML += transformData(value, false, key);
				} else {
					document.getElementById("printData").innerHTML += transformData(value, true, key);
				}
			}
		}
	}
}


function checkIfObject(value) {
	if (typeof value === "object") {
		return true;
	} else {
		return false;
	}
}


function checkBlacklist(key) {
	if (keyBlacklist.includes(key)) {
		return true;
	} else {
		return false;
	}
}


function checkWhitelist(key) {
	if (keyWhitelist.includes(key)) {
		return true;
	} else {
		return false;
	}
}


function transformData(value, bool, key) {
	if (bool === false) {
		return `${value} `;
	} else if (bool === true) {
		return `${key} ${value} `;
	}
	//console.log("test");
>>>>>>> 42188acfadc65132d42146446b2351eb82407a35
}