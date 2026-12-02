// Devuelve un objeto con los errores por campo. Si está vacío, los datos son válidos.
export function validarProducto(datos) {
  const errores = {}

  if (!datos.nombre.trim()) errores.nombre = 'El nombre es obligatorio.'
  if (!datos.descripcion.trim()) errores.descripcion = 'La descripción es obligatoria.'
  if (!datos.categoria.trim()) errores.categoria = 'La categoría es obligatoria.'

  const precio = Number(datos.precio)
  if (datos.precio === '' || Number.isNaN(precio) || precio <= 0) {
    errores.precio = 'El precio debe ser mayor que cero.'
  }

  const stock = Number(datos.stock)
  if (datos.stock === '' || !Number.isInteger(stock) || stock < 0) {
    errores.stock = 'La cantidad debe ser un entero igual o mayor que cero.'
  }

  return errores
}

export function validarDatosCliente(cliente, direccion) {
  const errores = {}
  if (!cliente.trim()) errores.cliente = 'El nombre del cliente es obligatorio.'
  if (!direccion.trim()) errores.direccion = 'La dirección de entrega es obligatoria.'
  return errores
}
