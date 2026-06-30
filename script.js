const formulario = document.getElementById("formPokemon");
const tabla = document.getElementById("tablaDatos");

formulario.addEventListener("submit", function(e){

e.preventDefault();

limpiarErrores();

let valido = true;

let nombre = document.getElementById("nombre");
let descripcion = document.getElementById("descripcion");
let generacion = document.getElementById("generacion");
let terminos = document.getElementById("terminos");

let tipo = document.querySelector('input[name="tipo"]:checked');

if(nombre.value.trim()==""){

mostrarError(nombre,"Ingrese el nombre.");
valido=false;
}

if(descripcion.value.trim()==""){

mostrarError(descripcion,"Ingrese una descripción.");
valido=false;
}

if(tipo==null){

let error=document.querySelectorAll(".error")[2];
error.textContent="Seleccione un tipo.";
valido=false;
}

if(generacion.value==""){

mostrarError(generacion,"Seleccione una generación.");
valido=false;
}

if(!terminos.checked){

let error=document.querySelectorAll(".error")[4];
error.textContent="Debe aceptar los términos.";
valido=false;
}

if(valido){

let fila=`
<tr>
<td>${nombre.value}</td>
<td>${descripcion.value}</td>
<td>${tipo.value}</td>
<td>${generacion.value}</td>
</tr>
`;

tabla.innerHTML += fila;

formulario.reset();
}

});

function mostrarError(input,mensaje){

input.classList.add("invalido");
input.nextElementSibling.textContent=mensaje;

}

function limpiarErrores(){

let errores=document.querySelectorAll(".error");

errores.forEach(function(e){

e.textContent="";

});

let campos=document.querySelectorAll("input[type=text], textarea, select");

campos.forEach(function(c){

c.classList.remove("invalido");

});

}