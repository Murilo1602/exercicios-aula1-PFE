function multa(){
    let valor = Number (document.getElementById('valor').value);
    let dias = Number (document.getElementById('dias').value);
    let resultado = document.getElementById('resultado');
    let multa = 0;

    if(dias > 0 ){
        multa =  valor * 2/100;
    }

    let valorComMulta = valor+multa;

    resultado.innerHTML = `
    Multa de R$ ${multa.toFixed(2)} <br> 
    Valor Final R$ ${valorComMulta.toFixed(2)}
      `;
}