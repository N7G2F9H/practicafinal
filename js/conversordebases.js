function convertir(){

    let numero = document.getElementById("numero").value;
    let origen = parseInt(document.getElementById("baseOrigen").value);
    let destino = parseInt(document.getElementById("baseDestino").value);

    if(numero === ""){
        alert("Ingrese un número");
        return;
    }

    let decimal = parseInt(numero, origen);

    if(isNaN(decimal)){
        alert("Número inválido para la base seleccionada");
        return;
    }

    let resultado = decimal.toString(destino).toUpperCase();

    document.getElementById("resultado").value = resultado;
}