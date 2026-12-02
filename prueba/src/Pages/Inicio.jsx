import { ESTADOS_PEDIDO } from '../services/pedidos'
import { obtenerProductosVisibles } from '../services/productos'
import { formatearNumeroPedido, formatearPrecio } from '../utils/formato'

function TarjetaResumen({ titulo, valor }) {
  return (
    <div className="tarjeta">
      <p className="text-sm text-slate-500">{titulo}</p>
      <p className="mt-1 text-3xl font-bold text-violet-700">{valor}</p>
    </div>
  )
}

export default function Inicio({ productos, pedidos }) {
  const productosVisibles = obtenerProductosVisibles(productos)
  const productosActivos = productosVisibles.filter((p) => p.estado === 'activo')
  const pedidosPendientes = pedidos.filter((p) => p.estado === ESTADOS_PEDIDO.pendiente)
  const pedidosEntregados = pedidos.filter((p) => p.estado === ESTADOS_PEDIDO.entregado)
  const ultimosPedidos = [...pedidos].reverse().slice(0, 5)

  return (
    <section>
      <h2 className="titulo-pagina">Resumen general</h2>

      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
        <TarjetaResumen titulo="Productos" valor={productosVisibles.length} />
        <TarjetaResumen titulo="Productos activos" valor={productosActivos.length} />
        <TarjetaResumen titulo="Pedidos" valor={pedidos.length} />
        <TarjetaResumen titulo="Pendientes" valor={pedidosPendientes.length} />
        <TarjetaResumen titulo="Entregados" valor={pedidosEntregados.length} />
      </div>

      <div className="tarjeta">
        <h3 className="mb-3 font-semibold text-blue-950">Últimos pedidos</h3>
        {ultimosPedidos.length === 0 ? (
          <p className="text-sm text-slate-500">Todavía no hay pedidos registrados.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {ultimosPedidos.map((pedido) => (
              <li key={pedido.id} className="flex justify-between py-2 text-sm">
                <span>
                  {formatearNumeroPedido(pedido.id)} · {pedido.cliente} · {pedido.estado}
                </span>
                <span className="font-medium">{formatearPrecio(pedido.total)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
