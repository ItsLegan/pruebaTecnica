import { formatearPrecio } from '../utils/formato'

// items: [{ producto, cantidad }]
export default function Carrito({ items, total, alCambiarCantidad, alQuitar }) {
  if (items.length === 0) {
    return <p className="text-sm text-slate-500">Aún no has agregado productos.</p>
  }

  return (
    <div>
      <ul className="divide-y divide-slate-100">
        {items.map(({ producto, cantidad }) => (
          <li key={producto.id} className="flex items-center justify-between gap-3 py-3">
            <div>
              <p className="text-sm font-medium text-blue-950">{producto.nombre}</p>
              <p className="text-xs text-slate-500">{formatearPrecio(producto.precio)} c/u</p>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="1"
                step="1"
                value={cantidad}
                onChange={(evento) => alCambiarCantidad(producto.id, evento.target.value)}
                className="campo w-20"
                aria-label={`Cantidad de ${producto.nombre}`}
              />
              <button onClick={() => alQuitar(producto.id)} className="boton-peligro">
                Quitar
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex justify-between border-t border-slate-200 pt-4 font-semibold text-blue-950">
        <span>Total del pedido</span>
        <span>{formatearPrecio(total)}</span>
      </div>
    </div>
  )
}
