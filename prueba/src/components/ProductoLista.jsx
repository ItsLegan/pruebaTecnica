import { formatearPrecio } from '../utils/formato'

export default function ProductoLista({ productos, alEditar, alEliminar }) {
  if (productos.length === 0) {
    return <p className="tarjeta text-sm text-slate-500">No hay productos para mostrar.</p>
  }

  return (
    <div className="tarjeta overflow-x-auto p-0">
      <table className="w-full">
        <thead className="border-b border-slate-200 bg-slate-50">
          <tr>
            <th className="celda-cabecera">Producto</th>
            <th className="celda-cabecera">Categoría</th>
            <th className="celda-cabecera">Precio</th>
            <th className="celda-cabecera">Stock</th>
            <th className="celda-cabecera">Estado</th>
            <th className="celda-cabecera">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {productos.map((producto) => (
            <tr key={producto.id}>
              <td className="celda">
                <p className="font-medium text-blue-950">{producto.nombre}</p>
                <p className="text-xs text-slate-500">{producto.descripcion}</p>
              </td>
              <td className="celda">{producto.categoria}</td>
              <td className="celda">{formatearPrecio(producto.precio)}</td>
              <td className="celda">{producto.stock}</td>
              <td className="celda">
                <span
                  className={`rounded-full px-2 py-1 text-xs font-medium ${
                    producto.estado === 'activo'
                      ? 'bg-violet-100 text-violet-700'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {producto.estado === 'activo' ? 'Activo' : 'Inactivo'}
                </span>
              </td>
              <td className="celda">
                <div className="flex gap-2">
                  <button onClick={() => alEditar(producto)} className="boton-secundario">
                    Editar
                  </button>
                  <button onClick={() => alEliminar(producto)} className="boton-peligro">
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
