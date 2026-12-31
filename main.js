import { pokeHTML } from './pokemon.js';
import { digiHTML } from './digimon.js';

document.getElementById("pokemonBtn")
	.addEventListener("click", pokeHTML);

document.getElementById("digimonBtn")
	.addEventListener("click", digiHTML);
	
document.getElementById("yokaiwatchBtn")
	.addEventListener("click", () => {
		alert("Coming soon...");
	});
