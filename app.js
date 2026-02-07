const container = document.querySelector("#container")
const createBoxesButton = document.querySelector("#recreate-btn")
const numberInput = document.querySelector("input")

function launchDefaults() {
	createBoxes(16)
}

function createBoxes(boxesPerSide) {
	totalBoxes = boxesPerSide ** 2
	smallBoxWidth = 100 / boxesPerSide

	container.innerHTML = ""
	boxContainer = document.createElement("div")
	boxContainer.classList.add("box-container")
	boxContainer.addEventListener("mouseover", (e) => {
		let r = Math.floor(Math.random() * 256)
		let b = Math.floor(Math.random() * 256)
		let g = Math.floor(Math.random() * 256)
		e.target.style.backgroundColor = `rgb(${r}, ${b}, ${g})`;
		console.log(e.target)
	})
	boxContainer.addEventListener("mouseout", (e) => {
		e.target.style.backgroundColor = "white";
		console.log(e.target)
	})

	for(let i = 1; i <= totalBoxes; i++) {
		smallDiv = document.createElement("div")
		smallDiv.classList.add("small-div")
		smallDiv.style.width = `${smallBoxWidth}%`
		boxContainer.appendChild(smallDiv)
	}
	container.appendChild(boxContainer)
}

function checkValidity(input) {
	if (input >= 1 && input <= 100) {
		console.log(true)
		return true;
	}
	else {
		console.log(false)
		return false;
	}
}



createBoxesButton.addEventListener("click", () => {
	boxesNumber = +numberInput.value
	console.log(boxesNumber)
	valid = checkValidity(boxesNumber)
	if(valid === true) {
		createBoxes(boxesNumber)
	}
	else {
		alert("Enter A Number From 1 to 100")
		return;
	}
})

launchDefaults()
