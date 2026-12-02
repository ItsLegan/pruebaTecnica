import { formatearFecha, formatearNumeroPedido, formatearPrecio } from '../utils/formato'
import { obtenerEstadosSiguientes } from '../services/pedidos'

export default function PedidoTabla({ pedidos, pedidoSeleccionadoId, alSeleccionar, alCambiarEstado }) {
  if (pedidos.length === 0) {
    return <p className="tarjeta text-sm text-slate-500">Todavía no hay pedidos registrados.</p>
  }

  return (
    <div className="tarjeta overflow-x-auto p-0">
      <table className="w-full">
        <thead className="border-b border-slate-200 bg-slate-50">
          <tr>
            <th className="celda-cabecera">Pedido</th>
            <th className="celda-cabecera">Cliente</th>
            <th className="celda-cabecera">Total</th>
            <th className="celda-cabecera">Estado</th>
            <th className="celda-cabecera">Cambiar estado</th>
            <th className="celda-cabecera"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {pedidos.map((pedido) => {
            const estadosSiguientes = obtenerEstadosSiguientes(pedido.estado)
            return (
              <tr
                key={pedido.id}
                className={pedido.id === pedidoSeleccionadoId ? 'bg-violet-50' : ''}
              >
                <td className="celda font-medium text-blue-950">
                  {formatearNumeroPedido(pedido.id)}
                </td>
                <td className="celda">{pedido.cliente}</td>
                <td className="celda">{formatearPrecio(pedido.total)}</td>
                <td className="celda">{pedido.estado}</td>
                <td className="celda">
                  {estadosSiguientes.length === 0 ? (
                    <span className="text-xs text-slate-400">Estado final</span>
                  ) : (
                    <select
                      value=""
                      onChange={(evento) => alCambiarEstado(pedido.id, evento.target.value)}
                      className="campo w-44"
                      aria-label={`Cambiar estado del pedido ${pedido.id}`}
                    >
                      <option value="" disabled>Seleccionar...</option>
                      {estadosSiguientes.map((estado) => (
                        <option key={estado} value={estado}>{estado}</option>
                      ))}
                    </select>
                  )}
                </td>
                <td className="celda">
                  <button onClick={() => alSeleccionar(pedido.id)} className="boton-secundario">
                    Ver detalle
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export function PedidoDetalle({ pedido, alCerrar }) {
  return (
    <div className="tarjeta mt-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-blue-950">
          Pedido {formatearNumeroPedido(pedido.id)}
        </h2>
        <button onClick={alCerrar} className="boton-secundario">Cerrar</button>
      </div>

      <dl className="mb-4 grid gap-2 text-sm md:grid-cols-2">
        <div><dt className="inline font-medium">Cliente: </dt><dd className="inline">{pedido.cliente}</dd></div>
        <div><dt className="inline font-medium">Dirección: </dt><dd className="inline">{pedido.direccion}</dd></div>
        <div><dt className="inline font-medium">Fecha: </dt><dd className="inline">{formatearFecha(pedido.fecha)}</dd></div>
        <div><dt className="inline font-medium">Estado: </dt><dd className="inline">{pedido.estado}</dd></div>
      </dl>

      <table className="w-full">
        <thead className="border-b border-slate-200">
          <tr>
            <th className="celda-cabecera">Producto</th>
            <th className="celda-cabecera">Precio</th>
            <th className="celda-cabecera">Cantidad</th>
            <th className="celda-cabecera">Subtotal</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {pedido.items.map((item) => (
            <tr key={item.productoId}>
              <td className="celda">{item.nombre}</td>
              <td className="celda">{formatearPrecio(item.precio)}</td>
              <td className="celda">{item.cantidad}</td>
              <td className="celda">{formatearPrecio(item.precio * item.cantidad)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="mt-4 text-right font-semibold text-blue-950">
        Total: {formatearPrecio(pedido.total)}
      </p>
    </div>
  )
}
