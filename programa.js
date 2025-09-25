//Sistema para converter por regra de 3 de litros para %
//-------------------------------------------------------
// Fórmula: (valorLitros * fundoEscalaPercent) / fundoEscalaLitros

function principal(){
    let valorLitros = Number(document.getElementById('valorLitros').value)
    let fundoEscalaPercent = Number(document.getElementById('fundoEscalaPercent').value)
    let fundoEscalaLitros  = Number(document.getElementById('fundoEscalaLitros').value)

    let valorPercentual = (valorLitros * fundoEscalaPercent) / fundoEscalaLitros

    console.log(`O valor percentual do volume de ${valorLitros} litros <br>`)
    console.log(`tem como resposta: ${valorPercentual} % <br>`)

    resposta.innerHTML = `O valor percentual do volume de ${valorLitros} litros <br>`
    resposta.innerHTML += `tem como resposta: ${valorPercentual} % <br>`
}
