function alteraTexto() {
    const texto = document.getElementById('texto');//podem ser aspas simples ou duplas
    texto.textContent = "Alterei texto uhuhuhuhu!";
}
function calcular(){
    const valor1 = document.getElementById('vl1').value;
    const valor2 = document.getElementById('vl2').value;

    let soma = parseInt(valor1) + parseInt(valor2);

    alert(soma);
}

function mostrarNome(){
    const nome = document.getElementById('name').value;
    alert ("Seja bem vindo " + nome);
}
