function reajustar(){
    let valor = Number(document.getElementById('valor').value);
    let resultado = document.getElementById('resultado');
    let desconto = 0;

    if(valor > 200){
        desconto = valor * 5/100;
    }

    let valorComDesconto = valor-desconto;

    resultado.innerHTML = `
    Desconto de R$ ${desconto.toFixed(2)} <br>
    Valor final R$ ${valorComDesconto.toFixed(2)}
    `;
}