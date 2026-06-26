var precio = 400000;

var precioSpan = document.querySelector(".precio-inicial");
var totalSpan = document.querySelector("#total");
var valorTotal = document.querySelector(".valor-total");

precioSpan.innerHTML = precio;

function actualizarTotal() {
    var cantidad = Number(totalSpan.innerHTML);
    valorTotal.innerHTML = precio * cantidad;
}