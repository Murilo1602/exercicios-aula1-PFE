function cashback(){
    let valor = Number (document.getElementById('valor').value);
    let resultado = document.getElementById('resultado');
    let cash = 0;

    if(valor > 300 ){
        cash =  valor * 5/100;
    }

    let valoeComCash = valor-cash;

    resultado.innerHTML = `
    Cashback de R$ ${cash.toFixed(2)} <br> 
    Valor Líquido Final R$ ${valoeComCash.toFixed(2)}`;
};
