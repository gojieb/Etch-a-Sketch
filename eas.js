const body = document.body;
const container = document.createElement("div");
const boxGrid = document.createElement("div");
const title = document.createElement("h1");
title.textContent = "Etch-a-Sketch";
container.classList.add("container");
boxGrid.classList.add("boxGrid");
body.appendChild(container);
container.appendChild(title);
container.appendChild(boxGrid);

function createGrid (){
    for (i = 1; i <= 16; i++){
        const boxRow = document.createElement("div");
        boxRow.classList.add("boxRow");
        boxGrid.appendChild(boxRow);
        for (j = 1; j<= 16; j++){
            const boxDiv = document.createElement("div");
            boxDiv.classList.add("boxDiv");
            boxRow.appendChild(boxDiv);
            // boxDiv.textContent = `${i},${j}`;
            boxDiv.addEventListener('mouseover', ()=>{
                boxDiv.style.backgroundColor="blue";
            })
        }
    }
}

createGrid();