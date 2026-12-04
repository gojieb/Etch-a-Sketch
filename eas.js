const body = document.body;
const container = document.createElement("div");
body.appendChild(container);

function createGrid (){
    for (i = 1; i <= 16; i++){
        for (j = 1; j<= 16; j++){
            const boxDiv = document.createElement("div");
            container.appendChild(boxDiv);
            boxDiv.textContent = `${i},${j}`;
        }
    }
}

createGrid();