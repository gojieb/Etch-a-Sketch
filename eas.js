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

const boxGrid = document.createElement("div");
let gridCount = 16;

title.textContent = "Etch-a-Sketch";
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
btnContainer.appendChild(btnOpacity);

btnContainer.appendChild(btnClear);
// btnGridCount.style.marginBottom = "10px";
// btnClear.style.marginBottom = "10px";
container.appendChild(boxGrid);

btnGridCount.addEventListener('click', () => {
    const lastGridCount = gridCount;
    gridCount = prompt("Enter grid size (min 3, max 128):");
    console.log(typeof (gridCount));
    if (isNaN(gridCount) || gridCount < 3 || gridCount > 128) {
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

    }
})

function changeColor(boxColor) {

}

function randomColor() {
    const cRed = Math.floor(Math.random() * 256);
    const cGreen = Math.floor(Math.random() * 256);
    const cBlue = Math.floor(Math.random() * 256);
    const randColor = `rgb(${cRed},${cGreen},${cBlue})`;
    return randColor;
}

function resetGrid() {
    const boxRows = container.getElementsByClassName("boxRow");
    console.log(boxRows.length);
    while (boxRows.length > 0) {
        let boxRow = boxRows[0];
        boxRow.parentNode.removeChild(boxRow);
    }
    createGrid();
}

function createGrid() {
    let boxOpacity = 0;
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
    boxGrid.addEventListener('mouseover', (e) => {
        const blankColor = "rgb(255, 255, 255)";
        const bgColor = window.getComputedStyle(e.target).backgroundColor;
        boxOpacity = window.getComputedStyle(e.target).opacity;
        console.log("boxOpacity " + boxOpacity);
        if (e.target.matches(".boxDiv")) {
            console.log("boxDiv hovered");
            console.log(bgColor);
            if (opacityToggle && bgColor === blankColor) {
                boxOpacity = 0.2;
            } else if (opacityToggle && bgColor !== blankColor){
                boxOpacity = parseFloat(boxOpacity) + 0.2;
                console.log("change boxOpacity " + boxOpacity);
            } else {
                boxOpacity = 1;
            }
            e.target.style.opacity = boxOpacity;
            e.target.style.backgroundColor = boxColor;
        }
    })
}

createGrid();