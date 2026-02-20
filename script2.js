function reajustar(){
    let valor = Number(document.getElementById('valor').value);
    let resultado = document.getElementById('resultado');
    let frete = 0;

    if(valor < 150){
        frete = 20;
    }

    let valorComFrete = valor+frete;

    resultado.innerHTML = `
    Frete de R$ ${frete.toFixed(2)} <br>
    Valor final R$ ${valorComFrete.toFixed(2)}
    `;
}