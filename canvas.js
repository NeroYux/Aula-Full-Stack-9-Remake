let canvas = document.getElementById("Canvas");

let ctx = canvas.getContext("2d");

function desenhar_quadrado(x, y, largura, altura, cor) {

    ctx.fillStyle = cor;

    ctx.fillRect(x, y, largura, altura);
}


function desenhar_linha(x1, y1, x2, y2, cor) {

    ctx.beginPath();

    ctx.strokeStyle = cor;

    ctx.moveTo(x1, y1);

    ctx.lineTo(x2, y2);

    ctx.stroke();
}


function desenhar_arco(x, y, raio,
inicio, fim, cor) {

    ctx.beginPath();

    ctx.strokeStyle = cor;

    ctx.arc(x, y, raio, inicio, fim);

    ctx.stroke();
}

function escrever(texto, x, y, cor) {

    ctx.fillStyle = cor;

    ctx.font = "30px Arial";

    ctx.fillText(texto, x, y);
}



escrever("Canvas", 100, 40, "black");



desenhar_quadrado(0, 0, 50, 50, "blue");

desenhar_quadrado(250, 0, 50, 50, "red");

desenhar_quadrado(0, 120, 25, 60, "cyan");

desenhar_quadrado(275, 120, 25, 60, "cyan");

desenhar_quadrado(110, 150, 40, 40, "red");

desenhar_quadrado(0, 240, 50, 60, "yellow");

desenhar_quadrado(250, 240, 50, 60, "black");



desenhar_linha(50, 50, 150, 150, "blue");

desenhar_linha(250, 50, 150, 150, "red");

desenhar_linha(150, 150, 150, 300, "black");

desenhar_linha(0, 150, 300, 150, "black");



desenhar_arco(
150,
150,
50,
0,
Math.PI,
"green"
);

desenhar_arco(
150,
150,
80,
0,
Math.PI,
"green"
);

desenhar_arco(
150,
300,
80,
Math.PI,
0,
"green"
);


ctx.beginPath();

ctx.fillStyle = "cyan";

ctx.arc(150, 115, 15, 0, Math.PI * 2);

ctx.fill();

ctx.beginPath();

ctx.fillStyle = "yellow";

ctx.arc(70, 220, 15, 0, Math.PI * 2);

ctx.fill();

ctx.beginPath();

ctx.fillStyle = "yellow";

ctx.arc(230, 220, 15, 0, Math.PI * 2);

ctx.fill();

ctx.beginPath();

ctx.fillStyle = "cyan";

ctx.arc(150, 300, 40, Math.PI, 0);

ctx.fill();
