let amigos = []

//Capturar el valor del imput
function agregarAmigo(){
    let nombres = document.getElementById('amigo').value;
    //Verificar si esta vacio
    if (nombres == ''){
        alert("Por favor, Inserte un nombre");
    } else {
        amigos.push(nombres);
        console.log("Lista de amigos:" , amigos);
        document.getElementById('amigo').value = '';
        actualizarLista();
    }
}

function actualizarLista(){
    let lista = document.getElementById('listaAmigos');
    //Limpiamos la lista
    lista.innerHTML = "";

    //Recorremos el array y creamos los li para cada amigo
    for (let i = 0; i < amigos.length; i++){
        let li = document.createElement("li");
        li.textContent = amigos[i];
        //Hace que agregue los li dentro del ul del html
        lista.appendChild(li);
    }
}

function sortearAmigo(){
    //validamos que exista amigos en el array
    if (amigos.length == 0){
        alert("No hay amigos para sortear");
        return;
    }
    //generamos nombre aleatorio
    const nombreAleatorio = Math.floor(Math.random() * amigos.length);
    //Obtenemos el nombre sorteado
    const amigoSorteado = amigos[nombreAleatorio];
    //Mostramos el resultado
    const resultadoAmigo = document.getElementById("resultado");
    resultadoAmigo.innerHTML = 'El amigo secreto es: ' + amigoSorteado;
}
// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
