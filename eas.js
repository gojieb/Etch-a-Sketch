const body = document.body;
const container = document.createElement("div");
const boxGrid = document.createElement("div");
const title = document.createElement("h1");
const btnGridCount = document.createElement("button");
const btnClear = document.createElement("button");
let gridCount = 16;

btnGridCount.textContent = "Set Grid Size";
btnClear.textContent = "Clear Grid";
title.textContent = "Etch-a-Sketch";
container.classList.add("container");
boxGrid.classList.add("boxGrid");
body.appendChild(container);
container.appendChild(title);
container.appendChild(btnGridCount);
container.appendChild(btnClear);
btnGridCount.style.marginBottom = "10px";
btnClear.style.marginBottom = "10px";
// boxGrid.style.height = "800px";
container.appendChild(boxGrid);

btnGridCount.addEventListener('click', () => {
    const lastGridCount = gridCount;
    gridCount = prompt("Enter grid size (max 128):");
    console.log(typeof (gridCount));
    if (isNaN(gridCount) || gridCount === null || gridCount > 128) {
        alert("not a valid value");
        gridCount = lastGridCount;
    } else {
        resetGrid();
    }
})

btnClear.addEventListener('click', resetGrid);

function randomColor(){
    const cRed = Math.floor(Math.random()*256);
    const cGreen = Math.floor(Math.random()*256);
    const cBlue = Math.floor(Math.random()*256);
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
    for (i = 1; i <= gridCount; i++) {
        const boxRow = document.createElement("div");
        boxRow.classList.add("boxRow");
        boxGrid.appendChild(boxRow);
        for (j = 1; j <= gridCount; j++) {
            let opacity = 0.1;
            const boxDiv = document.createElement("div");
            boxDiv.classList.add("boxDiv");
            boxRow.appendChild(boxDiv);
            boxDiv.addEventListener('mouseover', () => {
                opacity = opacity + 0.1;
                boxDiv.style.opacity = opacity;
                boxDiv.style.backgroundColor = "blue";
            })
        }
    }
}

createGrid();