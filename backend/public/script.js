function obtenerMonto() {
  const monto = parseFloat(document.getElementById('monto').value);
  if (!monto || monto <= 0) {
    alert('Ingresa un monto válido');
    return null;
  }
  return monto;
}

async function crearPago(monto) {
  const res = await fetch('/api/pago', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ monto })
  });

  if (!res.ok) {
    alert("Error creando el pago");
    return null;
  }

  return await res.json();
}
document.getElementById('btnPayphone').onclick = async () => {
  const monto = obtenerMonto();
  if (!monto) return;

  const data = await crearPago(monto);
  if (data) window.location.href = data.payWithPayPhone;
};

document.getElementById('btnCard').onclick = async () => {
  const monto = obtenerMonto();
  if (!monto) return;

  const data = await crearPago(monto);
  if (data) window.location.href = data.payWithCard;
};