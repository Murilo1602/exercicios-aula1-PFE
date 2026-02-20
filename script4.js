function reajustar(){
    let valor = Number(document.getElementById('valor').value);
    let resultado = document.getElementById('resultado');
    let taxa = 0;

    if(valor > 100){
        taxa = valor * 10/100;
    }

    let valorComTaxa = valor+taxa;

    resultado.innerHTML = `
    Taxa de R$ ${taxa.toFixed(2)} <br>
    Valor final R$ ${valorComTaxa.toFixed(2)}
    `;
}