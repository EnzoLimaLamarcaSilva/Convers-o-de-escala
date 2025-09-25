let reposta = document.getElementById('resposta')






function principal(){
    let nota1 = Number(document.getElementById('nota1').value)
    let nota2 = Number(document.getElementById('nota2').value)
    let nota3 = Number(document.getElementById('nota3').value)
    let media = (nota1 + nota2 + nota3) / 3.0
    console.log(`As notas do aluno são: ${nota1} ${nota2} ${nota3}`)
    console.log(`A média do aluno é: ${media.toFixed(2)}`)

    reposta.innerHTML = ``
    reposta.innerHTML+= `As notas do alunos são: ${nota1}, ${nota2}, ${nota3}<br>`
    reposta.innerHTML+= `A média do aluno é: ${media.toFixed(2)}`
}

