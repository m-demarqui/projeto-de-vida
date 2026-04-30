/// Data atual
const hoje = new Date();

// Meta: daqui a 10 meses
const dataFinal = new Date();
dataFinal.setMonth(dataFinal.getMonth() + 10);

function atualizarContador() {
    const agora = new Date();

    const diferenca = dataFinal - agora;

    if (diferenca <= 0) {
        document.querySelector(".contador").innerHTML =
            "<h2>🎉 Você alcançou seus objetivos!</h2>";
        return;
    }

    const segundosTotais = Math.floor(diferenca / 1000);

    const meses = Math.floor(segundosTotais / (60 * 60 * 24 * 30));
    const dias = Math.floor((segundosTotais % (60 * 60 * 24 * 30)) / (60 * 60 * 24));
    const horas = Math.floor((segundosTotais % (60 * 60 * 24)) / (60 * 60));
    const segundos = Math.floor((segundosTotais % (60 * 60)) % 60);

    document.getElementById("meses").innerText = meses;
    document.getElementById("dias").innerText = dias;
    document.getElementById("horas").innerText = horas;
    document.getElementById("segundos").innerText = segundos;
}

setInterval(atualizarContador, 1000);

atualizarContador();