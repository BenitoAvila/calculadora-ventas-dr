const form = document.getElementById("form");
const btnReset = document.getElementById("btnReset");

const fields = {
  nombre: document.getElementById("nombre"),
  precioProveedor: document.getElementById("precioProveedor"),
  envio: document.getElementById("envio"),
  publicidad: document.getElementById("publicidad"),
  otrosGastos: document.getElementById("otrosGastos"),
  devolucion: document.getElementById("devolucion"),
  tasaDevolucion: document.getElementById("tasaDevolucion"),
  margen: document.getElementById("margen")
};

const results = {
  precio: document.getElementById("rPrecio"),
  producto: document.getElementById("rProducto"),
  costoTotal: document.getElementById("rCostoTotal"),
  ganancia: document.getElementById("rGanancia"),
  margenReal: document.getElementById("rMargenReal"),
  roi: document.getElementById("rRoi"),
  devolucion: document.getElementById("rDevolucion"),
  warnBox: document.getElementById("warnBox"),
  warn: document.getElementById("rWarn")
};

const moneyFormatter = new Intl.NumberFormat("es-DO", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

function numberValue(input) {
  const value = Number.parseFloat(input.value);
  return Number.isFinite(value) ? Math.max(0, value) : 0;
}

function calculate() {
  const precioProveedor = numberValue(fields.precioProveedor);
  const envio = numberValue(fields.envio);
  fields.devolucion.value = String(envio);
  const publicidad = numberValue(fields.publicidad);
  const otrosGastos = numberValue(fields.otrosGastos);
  const tasaDevolucion = numberValue(fields.tasaDevolucion);
  const margenDeseado = numberValue(fields.margen);

  const tasaDevolucionLimitada = Math.min(tasaDevolucion, 100);
  const margenLimitado = Math.min(margenDeseado, 99);
  const costoDevolucionProrrateado =
    envio * (tasaDevolucionLimitada / 100);

  const costoTotal =
    precioProveedor +
    envio +
    publicidad +
    otrosGastos +
    costoDevolucionProrrateado;

  let precioVenta = 0;
  let ganancia = 0;
  let margenReal = 0;
  let roi = 0;

  if (margenLimitado < 100) {
    precioVenta = costoTotal / (1 - margenLimitado / 100);
  }

  ganancia = precioVenta - costoTotal;

  if (precioVenta > 0) {
    margenReal = (ganancia / precioVenta) * 100;
  }

  if (costoTotal > 0) {
    roi = (ganancia / costoTotal) * 100;
  }

  const nombre = fields.nombre.value.trim();
  results.precio.textContent = moneyFormatter.format(precioVenta);
  results.producto.textContent = nombre || "Producto sin nombre";
  results.costoTotal.textContent = moneyFormatter.format(costoTotal);
  results.ganancia.textContent = moneyFormatter.format(ganancia);
  results.margenReal.textContent = `${margenReal.toFixed(2)}%`;
  results.roi.textContent = `${roi.toFixed(2)}%`;
  results.devolucion.textContent = moneyFormatter.format(costoDevolucionProrrateado);

  results.warnBox.hidden = true;

  if (costoTotal <= 0) {
    results.warnBox.hidden = false;
    results.warn.textContent =
      "Ingresa al menos un costo para calcular el precio de venta.";
  } else if (margenDeseado >= 100) {
    results.warnBox.hidden = false;
    results.warn.textContent =
      "El margen debe ser menor de 100%. Se usó el máximo permitido de 99%.";
  } else if (tasaDevolucion > 100) {
    results.warnBox.hidden = false;
    results.warn.textContent =
      "La tasa de devolución no puede superar 100%. Se usó 100%.";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  calculate();
});

Object.values(fields).forEach((field) => {
  field.addEventListener("input", calculate);
});

btnReset.addEventListener("click", () => {
  form.reset();
  calculate();
});

calculate();
