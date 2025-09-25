
let resposta=document.getElementById('resposta')



function principal(){
    let velkmph = Number(document.getElementById('velkmph').value)

    velms=velkmph / 3.6

    console.log(`A conversão de ${velkmph} Km/h para m/s é: ${velms} m/s`)
        resposta.innerHTML = ``
        resposta.innerHTML += `A conversão de ${velkmph} km/h para m/s é: ${velms} m/s <br>`
}

