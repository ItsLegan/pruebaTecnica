// Reglas de negocio de pedidos e inventario.
// Son funciones puras que no tocan la interfaz y lanzan Error con un mensaje claro si algo no es válido.

export const ESTADOS_PEDIDO = {
  pendiente: 'Pendiente',
  enPreparacion: 'En preparación',
  enCamino: 'En camino',
  entregado: 'Entregado',
  cancelado: 'Cancelado',
}

// Transiciones permitidas. Entregado y cancelado son estados finales.
// Solo se puede cancelar un pedido pendiente o en preparación.
const TRANSICIONES = {
  [ESTADOS_PEDIDO.pendiente]: [ESTADOS_PEDIDO.enPreparacion, ESTADOS_PEDIDO.cancelado],
  [ESTADOS_PEDIDO.enPreparacion]: [ESTADOS_PEDIDO.enCamino, ESTADOS_PEDIDO.cancelado],
  [ESTADOS_PEDIDO.enCamino]: [ESTADOS_PEDIDO.entregado],
  [ESTADOS_PEDIDO.entregado]: [],
  [ESTADOS_PEDIDO.cancelado]: [],
}

export function obtenerEstadosSiguientes(estadoActual) {
  return TRANSICIONES[estadoActual] ?? []
}

export function calcularTotal(items) {
  return items.reduce((suma, item) => suma + item.precio * item.cantidad, 0)
}

// items recibidos: [{ productoId, cantidad }]
function validarItems(productos, items) {
  if (items.length === 0) {
    throw new Error('El pedido debe tener al menos un producto.')
  }

  return items.map(({ productoId, cantidad }) => {
    const producto = productos.find((p) => p.id === productoId)
    const cantidadNumerica = Number(cantidad)

    if (!producto || producto.eliminado) {
      throw new Error('Uno de los productos ya no existe.')
    }
    if (producto.estado !== 'activo') {
      throw new Error(`"${producto.nombre}" está inactivo y no se puede pedir.`)
    }
    if (!Number.isInteger(cantidadNumerica) || cantidadNumerica <= 0) {
      throw new Error(`La cantidad de "${producto.nombre}" debe ser un entero mayor que cero.`)
    }
    if (cantidadNumerica > producto.stock) {
      throw new Error(
        `"${producto.nombre}" solo tiene ${producto.stock} unidades disponibles.`,
      )
    }

    // Se guarda una copia del nombre y precio para conservar el histórico.
    return {
      productoId: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad: cantidadNumerica,
    }
  })
}

function obtenerSiguienteId(pedidos) {
  return pedidos.reduce((mayor, pedido) => Math.max(mayor, pedido.id), 0) + 1
}

// Registra el pedido y descuenta el inventario. Devuelve { productos, pedidos } actualizados.
export function crearPedido({ productos, pedidos, cliente, direccion, items }) {
  const itemsValidados = validarItems(productos, items)

  const nuevoPedido = {
    id: obtenerSiguienteId(pedidos),
    cliente: cliente.trim(),
    direccion: direccion.trim(),
    items: itemsValidados,
    total: calcularTotal(itemsValidados),
    fecha: new Date().toISOString(),
    estado: ESTADOS_PEDIDO.pendiente,
    inventarioDevuelto: false,
  }

  const productosActualizados = productos.map((producto) => {
    const item = itemsValidados.find((i) => i.productoId === producto.id)
    return item ? { ...producto, stock: producto.stock - item.cantidad } : producto
  })

  return { productos: productosActualizados, pedidos: [...pedidos, nuevoPedido] }
}

// Suma al inventario las cantidades de un pedido (solo si existe el producto).
function restaurarInventario(productos, items) {
  return productos.map((producto) => {
    const item = items.find((i) => i.productoId === producto.id)
    return item ? { ...producto, stock: producto.stock + item.cantidad } : producto
  })
}

// Cambia el estado de un pedido. Si se cancela, devuelve el inventario una sola vez.
export function actualizarEstadoPedido({ productos, pedidos, pedidoId, nuevoEstado }) {
  const pedido = pedidos.find((p) => p.id === pedidoId)
  if (!pedido) throw new Error('El pedido no existe.')

  if (!obtenerEstadosSiguientes(pedido.estado).includes(nuevoEstado)) {
    throw new Error(`No se puede pasar de "${pedido.estado}" a "${nuevoEstado}".`)
  }

  const debeDevolverInventario =
    nuevoEstado === ESTADOS_PEDIDO.cancelado && !pedido.inventarioDevuelto

  const productosActualizados = debeDevolverInventario
    ? restaurarInventario(productos, pedido.items)
    : productos

  const pedidosActualizados = pedidos.map((p) =>
    p.id === pedidoId
      ? { ...p, estado: nuevoEstado, inventarioDevuelto: p.inventarioDevuelto || debeDevolverInventario }
      : p,
  )

  return { productos: productosActualizados, pedidos: pedidosActualizados }
}
