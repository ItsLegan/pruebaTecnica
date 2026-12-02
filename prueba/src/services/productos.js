// Funciones puras: reciben la lista actual y devuelven la lista nueva.

export const ESTADOS_PRODUCTO = ['activo', 'inactivo']

function limpiarDatos(datos) {
  return {
    nombre: datos.nombre.trim(),
    descripcion: datos.descripcion.trim(),
    categoria: datos.categoria.trim(),
    precio: Number(datos.precio),
    stock: Number(datos.stock),
    estado: datos.estado,
  }
}

export function agregarProducto(productos, datos) {
  const nuevoProducto = {
    id: crypto.randomUUID(),
    ...limpiarDatos(datos),
    eliminado: false,
  }
  return [...productos, nuevoProducto]
}

export function actualizarProducto(productos, id, datos) {
  return productos.map((producto) =>
    producto.id === id ? { ...producto, ...limpiarDatos(datos) } : producto,
  )
}

// Eliminación lógica: el producto se oculta pero no se borra,
// así los pedidos históricos conservan su información.
export function eliminarProducto(productos, id) {
  return productos.map((producto) =>
    producto.id === id ? { ...producto, eliminado: true, estado: 'inactivo' } : producto,
  )
}

export function obtenerProductosVisibles(productos) {
  return productos.filter((producto) => !producto.eliminado)
}

export function obtenerProductosDisponibles(productos) {
  return productos.filter((producto) => !producto.eliminado && producto.estado === 'activo')
}
