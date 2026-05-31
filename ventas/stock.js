const stock = [];
const STORAGE_KEY = "ventas_stock";

function initStock() {
  cargarStockLocal();
  mostrarProductos();
}

function guardarStockLocal() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stock));
}

function cargarStockLocal() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    return;
  }

  try {
    const parsed = JSON.parse(data);
    if (Array.isArray(parsed)) {
      stock.push(...parsed);
    }
  } catch (error) {
    console.warn("No se pudo cargar el stock guardado:", error);
  }
}

function mostrarPreviewImagen(event) {
  const preview = document.getElementById("previewImagen");
  const file = event.target.files[0];

  if (!file) {
    preview.hidden = true;
    delete event.target.dataset.url;
    return;
  }

  const reader = new FileReader();
  reader.onload = function () {
    preview.src = reader.result;
    preview.hidden = false;
    event.target.dataset.url = reader.result;
  };
  reader.readAsDataURL(file);
}

function agregarProducto() {
  const producto = document.getElementById("producto").value.trim();
  const cantidad = Number(document.getElementById("cantidad").value);
  const precio = Number(document.getElementById("precio").value);
  const imagen = document.getElementById("imagen").dataset.url || "";

  if (producto === "" || cantidad <= 0 || precio <= 0) {
    alert("Completa todos los campos correctamente.");
    return;
  }

  stock.push({ producto, cantidad, precio, imagen });
  guardarStockLocal();
  mostrarProductos();

  document.getElementById("producto").value = "";
  document.getElementById("cantidad").value = "";
  document.getElementById("precio").value = "";
  document.getElementById("imagen").value = "";
  document.getElementById("imagen").dataset.url = "";
  document.getElementById("previewImagen").hidden = true;
}

function mostrarProductos(lista = stock) {
  const tbody = document.getElementById("listaProductos");
  tbody.innerHTML = "";

  const items = lista === stock
    ? stock.map((item, index) => ({ item, index }))
    : lista;

  if (items.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6">No hay productos para mostrar.</td>
      </tr>
    `;
    document.getElementById("totalGeneral").innerText = "Total Stock: $0";
    return;
  }

  let totalGeneral = 0;

  items.forEach(({ item, index }) => {
    const total = item.cantidad * item.precio;
    totalGeneral += total;

    const imagenCell = item.imagen
      ? `<img class="thumb" src="${item.imagen}" alt="Foto de ${item.producto}">`
      : "-";

    const botonEliminarImagen = item.imagen
      ? `<button class="imagen-eliminar" onclick="eliminarImagen(${index})">Eliminar foto</button>`
      : "";

    tbody.innerHTML += `
      <tr>
        <td>${item.producto}</td>
        <td>${item.cantidad}</td>
        <td>$${item.precio.toFixed(2)}</td>
        <td>$${total.toFixed(2)}</td>
        <td>${imagenCell}</td>
        <td>
          <button class="eliminar" onclick="eliminarProducto(${index})">Eliminar</button>
          ${botonEliminarImagen}
        </td>
      </tr>
    `;
  });

  document.getElementById("totalGeneral").innerText = `Total Stock: $${totalGeneral.toFixed(2)}`;
}

function eliminarProducto(index) {
  stock.splice(index, 1);
  guardarStockLocal();
  mostrarProductos();
}

function eliminarImagen(index) {
  if (!stock[index] || !stock[index].imagen) {
    return;
  }

  if (!confirm("¿Eliminar la imagen de este producto?")) {
    return;
  }

  stock[index].imagen = "";
  guardarStockLocal();
  mostrarProductos();
}

function buscarProducto() {
  const termino = document.getElementById("buscar").value.trim().toLowerCase();

  if (termino === "") {
    mostrarProductos();
    return;
  }

  const resultados = stock
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => item.producto.toLowerCase().includes(termino));

  mostrarProductos(resultados);
}

function resetStock() {
  if (!confirm("¿Deseas vaciar todo el stock?")) {
    return;
  }

  stock.length = 0;
  guardarStockLocal();
  mostrarProductos();
  document.getElementById("buscar").value = "";
  document.getElementById("previewImagen").hidden = true;
}

window.addEventListener("load", initStock);
