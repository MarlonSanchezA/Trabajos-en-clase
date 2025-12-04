let array = [10, 8, 7, 4, 9];

function agregarNota() {
    let input = document.getElementById("notaInput");
    let nuevaNota = parseFloat(input.value);

    if (!isNaN(nuevaNota) && nuevaNota >= 0 && nuevaNota <= 10) {
        array.push(nuevaNota);
        input.value = "";
        listarNotas();
    } else {
        alert("Por favor, ingresa una nota válida entre 0 y 10.");
    }
}

function listarNotas() {
    let lista = document.getElementById("listaNotas");
    lista.innerHTML = "";

    for (let nota of array) {
        let item = document.createElement("li");
        item.innerText = nota;
        lista.appendChild(item);
    }
}

function calcularPromedio() {
    let suma = 0;
    for (let nota of array) {
        suma += nota;
    }
    let promedio = suma / array.length;
    document.getElementById("promedio").innerText = promedio.toFixed(2);
}

function notaMasAlta() {
    let notaAlta = Math.max(...array);
    document.getElementById("nota").innerText = notaAlta;
}

function hayAplazo() {
    let aplazo = array.some(nota => nota < 6);
    document.getElementById("aplazo").innerText = aplazo ? "Sí" : "No";
}

window.onload = listarNotas;
