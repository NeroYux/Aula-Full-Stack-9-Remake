let canvas =
document.getElementById("animationCanvas");

let ctx =
canvas.getContext("2d");

let imagem = new Image();

imagem.src = "https://media.tenor.com/RMHL7iHMtGcAAAAi/cyrene-lick.gif";

let x = 150;
let y = 150;

let tamanho = 50;

canvas.addEventListener(
    "mousemove",

    function(event) {

        let rect =
        canvas.getBoundingClientRect();

        x =
        event.clientX - rect.left;

        y =
        event.clientY - rect.top;
    }
);


function desenhar() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    if (x < tamanho / 2) {

        x = tamanho / 2;
    }

    if (x > canvas.width - tamanho / 2) {

        x =
        canvas.width - tamanho / 2;
    }

    if (y < tamanho / 2) {

        y = tamanho / 2;
    }

    if (y > canvas.height - tamanho / 2) {

        y =
        canvas.height - tamanho / 2;
    }

    ctx.drawImage(
        imagem,

        x - tamanho / 2,
        y - tamanho / 2,

        tamanho,
        tamanho
    );



    requestAnimationFrame(
        desenhar
    );
}

imagem.onload = desenhar;