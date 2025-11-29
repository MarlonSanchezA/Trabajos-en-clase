function recomendar(genero){
    let edad = document.getElementById("edad").value;
    let recomendacion = document.getElementById("recomendacion");

    switch(genero) {
        case 'drama':
            if(edad < 13){
                recomendacion.textContent = "El rey Leon";
            }
            else {
                if(edad <= 18){
                    recomendacion.textContent = "Forrest Gump";
                }
                else{
                    recomendacion.textContent = "El padrino";
                }
            }
        break;
        case 'comedia':
            if(edad < 13){
                recomendacion.textContent = "Mi pobre angelito";
            }
            else {
                if(edad <= 18){
                    recomendacion.textContent = "Pitufos";
                }
                else{
                    recomendacion.textContent = "Scary movie";
                }
            }
        break;
        case 'musical':
            if(edad < 13){
                recomendacion.textContent = "Sing";
            }
            else {
                if(edad <= 18){
                    recomendacion.textContent = "Frozen";
                }
                else{
                    recomendacion.textContent = "Cats";
                }
            }
        break;
        case 'crimen':
            if(edad < 13){
                recomendacion.textContent = "Zootopia";
            }
            else {
                if(edad <= 18){
                    recomendacion.textContent = "Ultima bala";
                }
                else{
                    recomendacion.textContent = "Mision imposible";
                }
            }
        break;
            default:
                recomendacion.textContent = "Genero no reconosido";

    }


}