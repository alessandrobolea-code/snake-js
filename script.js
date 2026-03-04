const COLS = 32;
const quadrati = Array.from(document.getElementsByClassName("quadrato"));
const ROWS = quadrati.length / COLS;
const grid = Array.from({ length: COLS }, (_, col) =>
    quadrati.filter((_, i) => i % COLS === col),
);
const coordinate = document.getElementById("coordinate");
const test = document.getElementById("test");

let velocita = 500;
let x = 0;
let y = 0;

let xmela;
let ymela;

let serpente = [grid[x][y]];
let direzione = 0;
let prossimadir = [];
let lunghezza = 4;

while (document.querySelectorAll(".mela").length === 0) {
    xmela = Math.floor(Math.random() * 32);
    ymela = Math.floor(Math.random() * 16);
    grid[xmela][ymela].classList.add("mela");
}

grid[x][y].classList.toggle("serpente");

document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" && direzione !== 2) {
        prossimadir.push(0);
    } else if (e.key === "ArrowDown" && direzione !== 3) {
        prossimadir.push(1);
    } else if (e.key === "ArrowLeft" && direzione !== 0) {
        prossimadir.push(2);
    } else if (e.key === "ArrowUp" && direzione !== 1) {
        prossimadir.push(3);
    }
});

setInterval(() => {
    direzione = prossimadir.shift() ?? direzione;
    switch (direzione) {
        case 0:
            x++;
            break;
        case 1:
            y++;
            break;
        case 2:
            x--;
            break;
        case 3:
            y--;
            break;
    }

    if (x > 31 || x < 0 || y > 15 || y < 0 || serpente.includes(grid[x][y])) {
        document.querySelectorAll(".serpente").forEach((el) => {
            el.classList.remove("serpente");
        });
        x = 0;
        y = 0;
        direzione = 0;
        lunghezza = 4;
        serpente = [grid[x][y]];
        grid[x][y].classList.add("serpente");
    }

    grid[x][y].classList.add("serpente");
    serpente.push(grid[x][y]);
    if (serpente.length > lunghezza) {
        serpente[0].classList.remove("serpente");
        serpente.shift();
    }
    if (grid[x][y] === grid[xmela][ymela]) {
        grid[xmela][ymela].classList.remove("mela");
        lunghezza++;
        xmela = Math.floor(Math.random() * 32);
        ymela = Math.floor(Math.random() * 16);
        grid[xmela][ymela].classList.add("mela");
    }
    coordinate.textContent = `${x}|${y}`;
}, 200);
