export function formatearPrecio(valor) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(valor)
}

export function formatearFecha(fechaIso) {
  return new Date(fechaIso).toLocaleString('es-CO', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

export function formatearNumeroPedido(id) {
  return `#${String(id).padStart(3, '0')}`
}
