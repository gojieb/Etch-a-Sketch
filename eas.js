const body = document.body;
const title = document.createElement("h1");
const container = document.createElement("div");

const btnContainer = document.createElement("div");
const btnGridCount = document.createElement("button");
const btnClear = document.createElement("button");
const btnOpacity = document.createElement("button");

const btnColorContainer = document.createElement("div");
const btnBlack = document.createElement("button");
const btnRed = document.createElement("button");
const btnGreen = document.createElement("button");
const btnBlue = document.createElement("button");
const btnRand = document.createElement("button");
btnColorContainer.textContent = "Set Color: ";
btnBlack.textContent = "black";
btnRed.textContent = "red";
btnGreen.textContent = "green";
btnBlue.textContent = "blue";
btnRand.textContent = "random";
btnGridCount.textContent = "Set Grid Size";
btnClear.textContent = "Clear Grid";
btnOpacity.textContent = "Soft Coloring: OFF";
btnOpacity.style.width = "128px";

const boxGrid = document.createElement("div");
let gridCount = 16;

title.textContent = "Etch a Sketch";
container.classList.add("container");
boxGrid.classList.add("boxGrid");
body.appendChild(container);
container.appendChild(title);
container.appendChild(btnContainer);
btnContainer.classList.add("btnContainer");
btnContainer.appendChild(btnGridCount);
btnContainer.appendChild(btnColorContainer);
btnColorContainer.appendChild(btnBlack);
btnColorContainer.appendChild(btnRed);
btnColorContainer.appendChild(btnGreen);
btnColorContainer.appendChild(btnBlue);
btnColorContainer.appendChild(btnRand);
btnBlack.classList.add("buttonColor");
btnContainer.appendChild(btnOpacity);

btnContainer.appendChild(btnClear);
container.appendChild(boxGrid);


//button listeners

btnGridCount.addEventListener('click', () => {
    const lastGridCount = gridCount;
    gridCount = prompt("Enter grid size (min 3, max 100):");
    if (isNaN(gridCount) || gridCount < 3 || gridCount > 100) {
        //limit minimum size to 8x8
        //fixed error if user clicked ok or enter without any input
        alert("not a valid value");
        gridCount = lastGridCount;
    } else {
        resetGrid();
    }
})

let opacityToggle = false;
btnOpacity.addEventListener('click', () => {
    if (opacityToggle) {
        opacityToggle = false;
        btnOpacity.textContent = "Soft Coloring: OFF";
    } else {
        opacityToggle = true;
        btnOpacity.textContent = "Soft Coloring: ON";
    }
})

btnClear.addEventListener('click', resetGrid);

let boxColor = "black";
btnColorContainer.addEventListener('click', (e) => {
    if (e.target !== e.currentTarget) {
        const colorButtons = btnColorContainer.getElementsByClassName("buttonColor");
        for (i = 0; i < colorButtons.length; i++){
            colorButtons[i].classList.remove("buttonColor");
        }
        e.target.classList.add("buttonColor");
        switch (e.target.textContent) {
            case "black":
                boxColor = "black";
                break;
            case "red":
                boxColor = "red";
                break;
            case "green":
                boxColor = "green";
                break;
            case "blue":
                boxColor = "blue";
                break;
            case "random":
                boxColor = "random";
                break;
        }
    }
})

boxGrid.addEventListener('mouseover', (e) => {
    const blankColor = "rgb(255, 255, 255)";
    const bgColor = window.getComputedStyle(e.target).backgroundColor;
    let boxOpacity = window.getComputedStyle(e.target).opacity;
    if (e.target.matches(".boxDiv")) {
        if (opacityToggle && bgColor === blankColor) {
            boxOpacity = parseFloat(0.2);
        } else if (opacityToggle && bgColor !== blankColor) {
            boxOpacity = parseFloat(boxOpacity) + 0.2;
        } else {
            boxOpacity = 1;
        }
        e.target.style.opacity = boxOpacity;

        if (boxColor === "random") {
            e.target.style.backgroundColor = randomColor();
        } else {
            e.target.style.backgroundColor = boxColor;
        }
    }
})


//functions

function randomColor() {
    const cRed = Math.floor(Math.random() * 256);
    const cGreen = Math.floor(Math.random() * 256);
    const cBlue = Math.floor(Math.random() * 256);
    const randColor = `rgb(${cRed},${cGreen},${cBlue})`;
    return randColor;
}

function resetGrid() {
    const boxRows = container.getElementsByClassName("boxRow");
    console.log(`grid size: ${gridCount}`);
    while (boxRows.length > 0) {
        let boxRow = boxRows[0];
        boxRow.parentNode.removeChild(boxRow);
    }
    createGrid();
}

function createGrid() {
    for (i = 1; i <= gridCount; i++) {
        const boxRow = document.createElement("div");
        boxRow.classList.add("boxRow");
        boxGrid.appendChild(boxRow);

        for (j = 1; j <= gridCount; j++) {
            const boxDiv = document.createElement("div");
            boxDiv.classList.add("boxDiv");
            boxRow.appendChild(boxDiv);
            boxDiv.style.backgroundColor = "white";
        }
    }
}

createGrid();