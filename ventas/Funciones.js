let cajaAbierta = false;
let productos = [];
let descuentoActual = 0;
const IVA = 0.19;

    function actualizarEstado() {
    const estadoTexto = cajaAbierta ? "🟢 Caja abierta" : "🔴 Caja cerrada";
    document.getElementById("mensaje").innerText = estadoTexto;
    document.getElementById("estadocaja").innerText = estadoTexto;
}

function calcularSubtotal() {
    return productos.reduce((total, producto) => total + producto.precio, 0);
}

function calcularTotal() {
    const subtotal = calcularSubtotal();
    return subtotal * (1 - descuentoActual / 100);
}

function actualizarLista() {
    const lista = document.getElementById("listaProductos");

    if (productos.length === 0) {
        lista.innerHTML = "No hay productos aún";
    } else {
        lista.innerHTML = productos.map((producto, index) => `
            <div class="producto">
                <strong>${index + 1}. ${producto.nombre}</strong>
                - $${producto.precio.toFixed(2)}
            </div>
        `).join("");
    }

    actualizarTotal();
    actualizarIVA();
}

function actualizarTotal() {
    const subtotal = calcularSubtotal();
    const total = calcularTotal();
    const descuentoTexto = descuentoActual > 0 ? ` - ${descuentoActual}% desc.` : "";

    document.getElementById("total").innerText =
        `Total: $${total.toFixed(2)} (Subtotal: $${subtotal.toFixed(2)})${descuentoTexto}`;
}

function actualizarIVA() {
    const total = calcularTotal();
    document.getElementById("iva").innerText = `IVA ${Math.round(IVA * 100)}%: $${(total * IVA).toFixed(2)}`;
}

function abrirCaja() {
    if (cajaAbierta) {
        alert("La caja ya está abierta.");
        return;
    }

    cajaAbierta = true;
    actualizarEstado();
}

function cerrarCaja() {
    if (!cajaAbierta) {
        alert("La caja ya está cerrada.");
        return;
    }

    cajaAbierta = false;
    actualizarEstado();
}

function agregarProducto() {
    if (!cajaAbierta) {
        alert("Primero debes abrir la caja.");
        return;
    }

    const nombre = document.getElementById("nombre").value.trim();
    const precio = Number(document.getElementById("precio").value);

    if (nombre === "" || isNaN(precio) || precio <= 0) {
        alert("Completa los datos correctamente.");
        return;
    }

    productos.push({ nombre, precio });
    document.getElementById("nombre").value = "";
    document.getElementById("precio").value = "";

    actualizarLista();
}

function eliminarUltimoProducto() {
    if (!cajaAbierta) {
        alert("Primero debes abrir la caja.");
        return;
    }

    if (productos.length === 0) {
        alert("No hay productos para eliminar.");
        return;
    }

    productos.pop();
    actualizarLista();
}

function aplicarDescuento(descuento = 10) {
    if (!cajaAbierta) {
        alert("Primero debes abrir la caja.");
        return;
    }

    if (productos.length === 0) {
        alert("No hay productos para aplicar descuento.");
        return;
    }

    descuentoActual = descuento;
    actualizarLista();
    alert(`Se aplicó un ${descuento}% de descuento.`);
}

function calcularIVA() {
    if (!cajaAbierta) {
        alert("Primero debes abrir la caja.");
        return;
    }

    if (productos.length === 0) {
        alert("No hay productos para calcular IVA.");
        return;
    }

    actualizarIVA();
    alert(`IVA ${Math.round(IVA * 100)}% calculado.`);
}

function resetCaja() {
    cajaAbierta = false;
    productos = [];
    descuentoActual = 0;
    document.getElementById("nombre").value = "";
    document.getElementById("precio").value = "";
    actualizarLista();
    actualizarEstado();
}

function mostrarResumen() {
    if (productos.length === 0) {
        alert("No hay productos en la caja.");
        return;
    }

    const detalle = productos.map((producto, index) =>
        `${index + 1}. ${producto.nombre} - $${producto.precio.toFixed(2)}`
    ).join("\n");

    const subtotal = calcularSubtotal();
    const total = calcularTotal();
    const iva = total * IVA;

    alert(`Resumen de la venta:\n${detalle}\n\nSubtotal: $${subtotal.toFixed(2)}\nDescuento: ${descuentoActual}%\nTotal: $${total.toFixed(2)}\nIVA: $${iva.toFixed(2)}`);
}

window.onload = function () {
    actualizarEstado();
    actualizarLista();
};
