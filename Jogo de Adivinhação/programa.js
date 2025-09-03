//Definição do número secreto
    const numeroAdvinha = Math.floor(Math.random() * 100 ) + 1;

//Número de chances
let chances = 0;

function advinha(){

    //Receber o número chutado
    let numeroChutado = parseInt(document.getElementById("numeroChutado").value);

    //Validar se o número chutado está entre 1 e 100
    if (numeroChutado >= 1 && numeroChutado<= 100) {

        //Loop de Comparação e Chances
        if (chances < 5) {

            document.getElementById("chances"). textContent = `${chances + 1} de 5 tentativas usadas`;

            //Comparar o número chutado com o número secreto e retornar resultado
            if (numeroChutado < numeroAdvinha) {
                chances = chances + 1;
                document.getElementById("resultado"). textContent = `O número secreto é maior que ${numeroChutado}.`;

            } else if (numeroChutado > numeroAdvinha) {
                chances = chances + 1;
                document.getElementById("resultado"). textContent = `O número secreto é menor que ${numeroChutado}.`;

            } else {
                document.getElementById("resultado"). textContent = `Parabéns! Você acertou o número secreto!`;
                fim();
            }
        } else{
        document.getElementById("resultado").textContent = `Você atingiu o limite de ${chances} tentativas. O número secreto é ${numeroAdvinha}.`;
        fim();
        }
    } else {
        document.getElementById("resultado").textContent = `Você digitou ${numeroChutado}. O número deve ser inteiro e estar entre 0 e 100.`;
        fim();
    }    
}

function fim() {
    document.getElementById("chute").disabled = true;
    document.getElementById("botaoChutar").disabled = true;
    document.getElementById("chances"). textContent = " ";
    setTimeout(() => window.location.reload(), 6000);
}