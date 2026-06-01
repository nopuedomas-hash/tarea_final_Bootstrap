let botoncircuitos = document.querySelector("#botoncircuitos");
let botonprecios = document.querySelector("#botonprecios");
let botonformulario = document.querySelector("#botonformulario");

let circuitos = document.querySelector("#circuitos");
let precios = document.querySelector("#precios");
let formulario = document.querySelector("#formulario");

botoncircuitos.addEventListener("click", enseñaCircuitos);
botonprecios.addEventListener("click", enseñaPrecios);
botonformulario.addEventListener("click", enseñaFormulario);

let rutacircuitos = botoncircuitos.getAttribute("class");

function enseñaCircuitos(){

circuitos.classList.toggle("oculto");

}

function enseñaPrecios(){

precios.classList.toggle("oculto");

}

function enseñaFormulario(){

formulario.classList.toggle("oculto");

}