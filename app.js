// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// variables
// arreglos
// funciones
// eventos 
// objetos


const inputAmigos = document.getElementById("amigo");
// console.log(inputAmigos);
const listaAmigos = [];
const ulListaAmigos = document.getElementById("listaAmigos");
const ulResultado = document.getElementById("resultado");
// listaAmigos[0]= "Luis";
function agregarAmigo(){
    //    (inputAmigos.value == " ")
    if (!inputAmigos.value){
        alert("debes ingresar un nombre")
    }


    // console.log("hola")'
    listaAmigos.push(inputAmigos.value);
    ulListaAmigos.innerHTML += `<li>${inputAmigos.value}</li>`;
    // ulListaAmigos.innerHTML = ulListaAmigos.innerHTML + 
    // inputAmigos.value;



};

function sortearAmigo(){
    const random = Math.floor((Math.random() *listaAmigos.length));
    const amigoSecreto = listaAmigos[random];
    ulResultado.innerHTML = `<li>El amigo secreto es:${amigoSecreto}</li>`


}