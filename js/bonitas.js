


    const mostrar = () =>  {

    //Localizar las id
    let input = document.getElementById("palabra");
    let cajaResultado = document.getElementById("resultado");

    // 2. Se extrae  el texto y lo preparamos (limpio y en minúsculas)

    let valor = input.value.toLowerCase().trim();

    // 3. Comprobar las dos reglas del ejercicio

    // Regla 1: 9 letras y empieza por 'h'

    // Regla 2: 5 letras y empieza por 'p'
    if ((valor.length === 9 && valor[0] === 'h') || 
        (valor.length === 5 && valor[0] === 'p')) {
        
        cajaResultado.innerText = "¡Es una palabra bonita! ✨";
        
    } else {
        cajaResultado.innerText = "No es una palabra bonita. ❌";
       
    }
}


