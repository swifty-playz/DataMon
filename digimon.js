<<<<<<< HEAD
const keyBlacklist = ['id', 'image', 'url', 'translation', 'language', 'origin'];
const keyWhitelist = ['condition', 'description', 'skill'];
const options = ['attributes', 'descriptions', 'fields', 'id', 'levels', 'name', 'nextEvolutions', 'priorEvolutions', 'releaseDate', 'skills', 'types', 'xAntibody', 'full data'];

export function digiHTML() {
	document.body.innerHTML = ''; // Clears the screen

	//document.body.innerHTML += '<h1>DataMon</h1>';

	htmlImport('<h1>DataMon</h1>');

	htmlImport("<p>A tool designed for searching for specific pieces of data in one specific digimon's database.</p>");

	htmlImport('<input type="text" id="digimonName" placeholder="Enter Digimon name">');
	htmlImport('<button id="fetchMon">Fetch Digimon</button><br>');

	htmlImport('<img src="" alt=="Digimon Sprite" id="digimonSprite" style="display: none">');
	htmlImport('<p id="nonMon" style="display: none"></p>');

	//htmlImport('<input type="text" id="digimonData" placeholder="Enter desired data" style="display:none" class="secStep">');
	//htmlImport('<button id="fetchData" style="display: none" class="secStep">Fetch Data</button><br>');

	//htmlImport('<p class="secStep" id="printData" style="display:none">Looking for data...</p>');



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

		const digimonName = document.getElementById("digimonName").value.toLowerCase();
		const response = await fetch(`https://digi-api.com/api/v1/digimon/${digimonName}`);

		if (!response.ok) {
			throw new Error("Could not fetch resource");
			document.getElementById("nonMon").style.display = "block";
			document.getElementById("nonMon").innerHTML = "Could not fetch resource";
		}
		
		const data = await response.json();

		const imgUrl = data.images[0].href;
		const imgElement = document.getElementById("digimonSprite");

		imgElement.src = imgUrl;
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

		const digimonName = document.getElementById("digimonName").value.toLowerCase();
		const response = await fetch(`https://digi-api.com/api/v1/digimon/${digimonName}`);

		if (!response.ok) {
			throw new Error("Could not fetch resource");
		}
		
		const data = await response.json();

		// If user input === "full data", it will output full data in console
		if (desiredData === "full data") {
			console.log(data);
			document.getElementById("printData").innerHTML = "Check console for data of this digimon";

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
		if (value === "" || value === 'undefined' || value === null) {
			return "";
		} else {
			return `${key} ${value} `;
		}
	}
=======
const keyBlacklist = ['id', 'image', 'url', 'translation', 'language', 'origin'];
const keyWhitelist = ['condition', 'description', 'skill'];
const options = ['attributes', 'descriptions', 'fields', 'id', 'levels', 'name', 'nextEvolutions', 'priorEvolutions', 'releaseDate', 'skills', 'types', 'xAntibody', 'full data'];

export function digiHTML() {
	document.body.innerHTML = ''; // Clears the screen

	//document.body.innerHTML += '<h1>DataMon</h1>';

	htmlImport('<h1>DataMon</h1>');

	htmlImport("<p>A tool designed for searching for specific pieces of data in one specific digimon's database.</p>");

	htmlImport('<input type="text" id="digimonName" placeholder="Enter Digimon name">');
	htmlImport('<button id="fetchMon">Fetch Digimon</button><br>');

	htmlImport('<img src="" alt=="Digimon Sprite" id="digimonSprite" style="display: none">');
	htmlImport('<p id="nonMon" style="display: none"></p>');

	//htmlImport('<input type="text" id="digimonData" placeholder="Enter desired data" style="display:none" class="secStep">');
	//htmlImport('<button id="fetchData" style="display: none" class="secStep">Fetch Data</button><br>');

	//htmlImport('<p class="secStep" id="printData" style="display:none">Looking for data...</p>');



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

		const digimonName = document.getElementById("digimonName").value.toLowerCase();
		const response = await fetch(`https://digi-api.com/api/v1/digimon/${digimonName}`);

		if (!response.ok) {
			throw new Error("Could not fetch resource");
			document.getElementById("nonMon").style.display = "block";
			document.getElementById("nonMon").innerHTML = "Could not fetch resource";
		}
		
		const data = await response.json();

		const imgUrl = data.images[0].href;
		const imgElement = document.getElementById("digimonSprite");

		imgElement.src = imgUrl;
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

		const digimonName = document.getElementById("digimonName").value.toLowerCase();
		const response = await fetch(`https://digi-api.com/api/v1/digimon/${digimonName}`);

		if (!response.ok) {
			throw new Error("Could not fetch resource");
		}
		
		const data = await response.json();

		// If user input === "full data", it will output full data in console
		if (desiredData === "full data") {
			console.log(data);
			document.getElementById("printData").innerHTML = "Check console for data of this digimon";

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
		if (value === "" || value === 'undefined' || value === null) {
			return "";
		} else {
			return `${key} ${value} `;
		}
	}
>>>>>>> 42188acfadc65132d42146446b2351eb82407a35
}