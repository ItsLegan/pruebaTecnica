import { useState } from 'react'
import Carrito from '../components/Carrito'
import TarjetaProducto from '../components/TarjetaProducto'
import { calcularTotal } from '../services/pedidos'
import { obtenerProductosDisponibles } from '../services/productos'
import { validarDatosCliente } from '../utils/validaciones'

export default function CrearPedido({ productos, alCrearPedido }) {
  const [cliente, setCliente] = useState('')
  const [direccion, setDireccion] = useState('')
  // Carrito: { [productoId]: cantidad }
  const [cantidades, setCantidades] = useState({})
  const [errores, setErrores] = useState({})
  const [mensajeError, setMensajeError] = useState('')
  const [mensajeExito, setMensajeExito] = useState('')

  const productosDisponibles = obtenerProductosDisponibles(productos)

  // Productos del carrito que aún existen en el catálogo, con su cantidad.
  const itemsCarrito = Object.entries(cantidades)
    .map(([productoId, cantidad]) => ({
      producto: productos.find((p) => p.id === productoId),
      cantidad,
    }))
    .filter((item) => item.producto)

  const total = calcularTotal(
    itemsCarrito.map(({ producto, cantidad }) => ({
      precio: producto.precio,
      cantidad: Number(cantidad) || 0,
    })),
  )

  function agregarAlCarrito(producto) {
    setMensajeExito('')
    setMensajeError('')
    setCantidades((anterior) => {
      const actual = Number(anterior[producto.id]) || 0
      return { ...anterior, [producto.id]: Math.min(actual + 1, producto.stock) }
    })
  }

  function cambiarCantidad(productoId, valor) {
    setCantidades((anterior) => ({ ...anterior, [productoId]: valor }))
  }

  function quitarDelCarrito(productoId) {
    setCantidades((anterior) => {
      const resto = { ...anterior }
      delete resto[productoId]
      return resto
    })
  }

  function confirmarPedido() {
    setMensajeExito('')
    setMensajeError('')

    const erroresCliente = validarDatosCliente(cliente, direccion)
    setErrores(erroresCliente)
    if (Object.keys(erroresCliente).length > 0) return

    try {
      alCrearPedido({
        cliente,
        direccion,
        items: itemsCarrito.map(({ producto, cantidad }) => ({
          productoId: producto.id,
          cantidad,
        })),
      })
      setCliente('')
      setDireccion('')
      setCantidades({})
      setMensajeExito('Pedido registrado correctamente.')
    } catch (error) {
      setMensajeError(error.message)
    }
  }

  return (
    <section>
      <h2 className="titulo-pagina">Realizar pedido</h2>

      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <div className="tarjeta mb-6 grid gap-4">
            <div>
              <label className="etiqueta" htmlFor="cliente">Nombre del cliente</label>
              <input id="cliente" value={cliente} onChange={(e) => setCliente(e.target.value)}
                className="campo" placeholder="Nombre completo" />
              {errores.cliente && <p className="mensaje-error">{errores.cliente}</p>}
            </div>
            <div>
              <label className="etiqueta" htmlFor="direccion">Dirección de entrega</label>
              <input id="direccion" value={direccion} onChange={(e) => setDireccion(e.target.value)}
                className="campo" placeholder="Dirección del cliente" />
              {errores.direccion && <p className="mensaje-error">{errores.direccion}</p>}
            </div>
          </div>

          <h3 className="mb-3 font-semibold text-blue-950">Productos disponibles</h3>
          {productosDisponibles.length === 0 ? (
            <p className="tarjeta text-sm text-slate-500">No hay productos activos.</p>
          ) : (
            <div className="grid gap-3">
              {productosDisponibles.map((producto) => (
                <TarjetaProducto key={producto.id} producto={producto} alAgregar={agregarAlCarrito} />
              ))}
            </div>
          )}
        </div>

        <div className="tarjeta h-fit">
          <h3 className="mb-3 font-semibold text-blue-950">Carrito</h3>
          <Carrito
            items={itemsCarrito}
            total={total}
            alCambiarCantidad={cambiarCantidad}
            alQuitar={quitarDelCarrito}
          />

          {mensajeError && (
            <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{mensajeError}</p>
          )}
          {mensajeExito && (
            <p className="mt-4 rounded-lg bg-violet-50 p-3 text-sm text-violet-700">{mensajeExito}</p>
          )}

          <button onClick={confirmarPedido} className="boton-primario mt-4 w-full">
            Confirmar pedido
          </button>
        </div>
      </div>
    </section>
  )
}
