document.addEventListener("DOMContentLoaded", () => {

  const carrito = [];

  const botones = document.querySelectorAll(".btn-agregar");
  const contador = document.querySelector(".contador");
  const lista = document.getElementById("lista-carrito");
  const total = document.getElementById("total");
  const popup = document.querySelector(".carrito-popup");
  const iconoCarrito = document.querySelector(".carrito");

  // Mostrar carrito
  iconoCarrito.addEventListener("click", () => {
    popup.style.display = popup.style.display === "block" ? "none" : "block";
  });

  botones.forEach(btn => {
    btn.addEventListener("click", (e) => {

      const producto = e.target.closest(".producto");

      const info = {
        id: producto.dataset.id,
        nombre: producto.querySelector("h3").textContent,
        precio: parseInt(producto.querySelector(".precio").textContent.replace(/\./g, '')),
        img: producto.querySelector("img").src,
        cantidad: 1
      };

      const existe = carrito.find(p => p.id === info.id);

      if (existe) {
        existe.cantidad++;
      } else {
        carrito.push(info);
      }

      actualizarCarrito();
    });
  });

  function actualizarCarrito() {

    lista.innerHTML = "";

    let totalPrecio = 0;
    let totalCantidad = 0;

    carrito.forEach(p => {

      const li = document.createElement("li");
      li.innerHTML = `
        <img src="${p.img}" width="40">
        ${p.nombre} x${p.cantidad} - $${p.precio * p.cantidad}
      `;

      lista.appendChild(li);

      totalPrecio += p.precio * p.cantidad;
      totalCantidad += p.cantidad;
    });

    total.textContent = "Total: $" + totalPrecio;
    contador.textContent = totalCantidad;
  }

});