function abrirModal(nombre, precio) {
  document.getElementById("modal").style.display = "flex";
  document.getElementById("productoTitulo").innerText = nombre;
  document.getElementById("productoPrecio").innerText = "Precio: " + precio;
}

function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}
function comprar(producto, precio) {
  const mensaje = `Hola! Quiero comprar:\n\nProducto: ${producto}\nPrecio: ${precio}\n\nMétodos de pago disponibles?\nGracias!`;
  const url = `https://wa.me/5491127466575?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "fadeUp 1s ease forwards";
      observer.unobserve(entry.target);
    }
  });
});

document.querySelectorAll('.card, .stat-card, .category-card')
  .forEach(el => observer.observe(el));
