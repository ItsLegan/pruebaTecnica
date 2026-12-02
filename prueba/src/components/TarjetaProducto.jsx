import { formatearPrecio } from '../utils/formato'

export default function TarjetaProducto({ producto, alAgregar }) {
  const sinStock = producto.stock === 0

  return (
    <div className="tarjeta flex items-center justify-between gap-3">
      <div>
        <p className="font-medium text-blue-950">{producto.nombre}</p>
        <p className="text-sm text-slate-500">
          {formatearPrecio(producto.precio)} · Stock: {producto.stock}
        </p>
      </div>
      <button onClick={() => alAgregar(producto)} disabled={sinStock} className="boton-primario">
        {sinStock ? 'Agotado' : 'Agregar'}
      </button>
    </div>
  )
}
