const SQUARE_COUNT = 3;

//First Square
const firstSquare = document.querySelector("#square");

//Create the other squares
for (let i = 1; i < SQUARE_COUNT; i++) {
    const newSquare = document.createElement("div");
    newSquare.classList.add("box");

    document.body.appendChild(newSquare);
}

//Get all the squares
const squares = document.querySelectorAll("#square.box");

//Position the squares
boxes.forEach((box, index) => {

    box.style.left = (225 + index * 100) + "px";
    box.style.top = "175px";

    //Add Laughing Man image
    const img = document.createElement("img");

    img.src = "laughing_man.jpg";
    img.style.width = "100%";
    img.style.height = "100%";
    img.style.objectFit = "cover";

    box.appendChild(img);

    //Change image on mouseover
    img.addEventListener("mouseover", () => {
        img.src = "Orochimaru.jpg";
    });

    //Restore image on mouseout
    img.addEventListener("mouseout", () => {
        img.src = "laughing_man.jpg";
    });

    //Change square background on mouseover
    box.addEventListener("mouseover", () => {
        box.style.backgroundColor = "blue";
    });

    box.addEventListener("mouseout", () => {
        box.style.backgroundColor = "red";
    });

});

//Change border color when a square hits a wall
function getColor() {
    const colors = ["red", "green", "blue", "yellow", "purple", "orange"];
    return colors[Math.floor(Math.random() * colors.length)];
}

let directions = Array.from(boxes).map(() => ({
    x: 2,
    y: 2
}));

function moveSquares() {

    boxes.forEach((box, index) => {

        let x = parseInt(box.style.left);
        let y = parseInt(box.style.top);

        const width = box.offsetWidth;
        const height = box.offsetHeight;

        x += directions[index].x;
        y += directions[index].y;

        //Check left and right walls
        if (x <= 0 || x + width >= window.innerWidth) {
            directions[index].x *= -1;
            box.style.borderColor = getColor();
        }

        //Check top and bottom walls
        if (y <= 0 || y + height >= window.innerHeight) {
            directions[index].y *= -1;
            box.style.borderColor = getColor();
        }

        box.style.left = x + "px";
        box.style.top = y + "px";
    });

    requestAnimationFrame(moveSquares);
}

moveSquares();