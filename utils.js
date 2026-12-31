export function htmlImport(element) {
	document.body.innerHTML += element;
}

export function addBackButton() {
	const backBtn = document.createElement("button");
	backBtn.textContent = "Back";
	backBtn.id = "back";
	backBtn.addEventListener("click", () => {
		location.reload();	// Reset back to index.html
	});
	document.body.appendChild(backBtn);
}
