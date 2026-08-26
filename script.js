const productos = [
  { id: 1, nombre: "Jordan Jumpman", precio: 120 },
  { id: 2, nombre: "Balón Spalding", precio: 35 },
  { id: 3, nombre: "Camiseta Lakers", precio: 60 },
];

function obtenerCarrito() {
  return JSON.parse(localStorage.getItem("carrito")) || {};
}

function guardarCarrito(carrito) {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function cambiarCantidad(id, delta) {
  const carrito = obtenerCarrito();
  carrito[id] = (carrito[id] || 0) + delta;
  if (carrito[id] <= 0) delete carrito[id];
  guardarCarrito(carrito);

  const span = document.getElementById(`cantidad-${id}`);
  if (span) span.textContent = carrito[id] || 0;

  if (document.getElementById("carrito-body")) renderTabla("carrito");
}

function eliminarProducto(id) {
  const carrito = obtenerCarrito();
  delete carrito[id];
  guardarCarrito(carrito);
  renderTabla("carrito");
}

function vaciarCarrito() {
  localStorage.removeItem("carrito");
  renderTabla("carrito");
}

// Una sola función para pintar tanto el carrito como la factura
function renderTabla(tipo) {
  const esCarrito = tipo === "carrito";
  const carrito = obtenerCarrito();
  const tbody = document.getElementById(esCarrito ? "carrito-body" : "factura-body");
  const totalSpan = document.getElementById(esCarrito ? "total" : "factura-total");
  if (!tbody) return;

  const ids = Object.keys(carrito);
  tbody.innerHTML = "";
  let total = 0;

  if (ids.length === 0) {
    const colspan = esCarrito ? 5 : 4;
    tbody.innerHTML = `<tr><td colspan="${colspan}" class="carrito-vacio">Tu carrito está vacío</td></tr>`;
  }

  ids.forEach((id) => {
    const prod = productos.find((p) => p.id == id);
    if (!prod) return;
    const cantidad = carrito[id];
    const subtotal = prod.precio * cantidad;
    total += subtotal;

    tbody.innerHTML += `
      <tr>
        <td>${prod.nombre}</td>
        <td>$${prod.precio}</td>
        <td>${cantidad}</td>
        <td>$${subtotal}</td>
        ${esCarrito ? `<td><button class="btn-eliminar" onclick="eliminarProducto(${id})" aria-label="Eliminar ${prod.nombre} del carrito">✕</button></td>` : ""}
      </tr>
    `;
  });

  if (totalSpan) totalSpan.textContent = total.toFixed(2);
}

function inicializarCarrusel() {
  const slides = document.querySelectorAll(".slide");
  if (!slides.length) return;

  const prevBtn = document.querySelector(".carrusel-btn.prev");
  const nextBtn = document.querySelector(".carrusel-btn.next");
  const dots = document.querySelectorAll(".carrusel-dots .dot");
  let current = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => slide.classList.toggle("active", i === index));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
    current = index;
  }

  prevBtn.addEventListener("click", () => showSlide((current - 1 + slides.length) % slides.length));
  nextBtn.addEventListener("click", () => showSlide((current + 1) % slides.length));
  dots.forEach((dot, i) => dot.addEventListener("click", () => showSlide(i)));

  setInterval(() => showSlide((current + 1) % slides.length), 4000);
}

function inicializarAuthButtons() {
  const btnLogin = document.getElementById("btn-login");
  const btnRegister = document.getElementById("btn-register");
  if (btnLogin) btnLogin.addEventListener("click", () => alert("Aquí va la funcionalidad para iniciar sesión."));
  if (btnRegister) btnRegister.addEventListener("click", () => alert("Aquí va la funcionalidad para registrarse."));
}

function sincronizarContadoresProductos() {
  const carrito = obtenerCarrito();
  document.querySelectorAll('[id^="cantidad-"]').forEach((span) => {
    const id = span.id.split("-")[1];
    span.textContent = carrito[id] || 0;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  sincronizarContadoresProductos();

  if (document.getElementById("carrito-body")) {
    renderTabla("carrito");
    const btnVaciar = document.getElementById("btn-vaciar");
    if (btnVaciar) btnVaciar.addEventListener("click", vaciarCarrito);
  }

  if (document.getElementById("factura-body")) renderTabla("factura");

  inicializarCarrusel();
  inicializarAuthButtons();
});
