// Crear código aleatorio
const crearCodigoBtn = document.getElementById("crearCodigo");
const codigoGenerado = document.getElementById("codigoGenerado");


crearCodigoBtn.onclick = () => {
const code = Math.random().toString(36).substring(2, 7).toUpperCase();
codigoGenerado.value = code;
localStorage.setItem("miCodigo", code);
};


// Enviar confesión
const enviarBtn = document.getElementById("enviar");
enviarBtn.onclick = () => {
const codigo = document.getElementById("codigoInput").value;
const mensaje = document.getElementById("mensaje").value;


if (!codigo || !mensaje) return alert("Completa todo.");


let lista = JSON.parse(localStorage.getItem(codigo)) || [];
lista.push(mensaje);
localStorage.setItem(codigo, JSON.stringify(lista));


alert("Mensaje enviado.");
document.getElementById("mensaje").value = "";
};


// Ver mensajes
const verBtn = document.getElementById("verMensajes");
verBtn.onclick = () => {
const codigo = document.getElementById("codigoLeer").value;
const lista = JSON.parse(localStorage.getItem(codigo)) || [];


const ul = document.getElementById("listaMensajes");
ul.innerHTML = "";


lista.forEach(m => {
const li = document.createElement("li");
li.textContent = m;
ul.appendChild(li);
});
};
