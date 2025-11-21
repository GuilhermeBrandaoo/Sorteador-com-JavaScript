function sorteio() {
    const min = Math.ceil(document.querySelector("#min").value)
    const max = Math.floor(document.querySelector("#max").value)
    const numeroSorteado = document.querySelector(".numero")
    
    if (max > min) {
        const resultado = Math.floor(Math.random() * (max - min) + min);

        numeroSorteado.textContent = "Número sorteado: "+ resultado
    } else {
        alert("ATENÇÃO: O número máximo deve ser maior que o número mínino")
    }
}

sorteio()