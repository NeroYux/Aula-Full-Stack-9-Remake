let numeroSecreto = Math.floor(Math.random() * 100);

function verificarNumero() {

    let valorUsuario =
        document.getElementById("numero").value;

    let resultado =
        document.getElementById("resultado");

    let caixa =
        document.getElementById("caixa-jogo");

    if (valorUsuario == numeroSecreto) {

        resultado.innerHTML =
            "Parabéns! Você acertou!";

        resultado.style.color = "lime";

        caixa.style.setProperty(
            "background-color",
            "rgba(0, 100, 0, 0.8)"
        );

        caixa.style.borderColor = "lime";
    }

    else if (valorUsuario > numeroSecreto) {

        resultado.innerHTML =
            "O número é MENOR.";

        resultado.style.color = "white";

        caixa.style.setProperty(
            "background-color",
            "rgba(120, 0, 0, 0.75)"
        );

        caixa.style.borderColor = "red";
    }

    else {

        resultado.innerHTML =
            "O número é MAIOR.";

        resultado.style.color = "white";

        caixa.style.setProperty(
            "background-color",
            "rgba(120, 0, 0, 0.75)"
        );

        caixa.style.borderColor = "red";
    }
}