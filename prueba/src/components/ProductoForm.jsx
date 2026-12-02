import { useState } from 'react'
import { validarProducto } from '../utils/validaciones'

const formularioVacio = {
  nombre: '',
  descripcion: '',
  categoria: '',
  precio: '',
  stock: '',
  estado: 'activo',
}

// Si recibe productoEnEdicion, funciona como formulario de edición.
export default function ProductoForm({ productoEnEdicion, alGuardar, alCancelar }) {
  const [datos, setDatos] = useState(
    productoEnEdicion ? { ...productoEnEdicion } : formularioVacio,
  )
  const [errores, setErrores] = useState({})

  function manejarCambio(evento) {
    const { name, value } = evento.target
    setDatos((anterior) => ({ ...anterior, [name]: value }))
  }

  function manejarEnvio(evento) {
    evento.preventDefault()
    const erroresEncontrados = validarProducto(datos)
    setErrores(erroresEncontrados)
    if (Object.keys(erroresEncontrados).length > 0) return

    alGuardar(datos)
    if (!productoEnEdicion) setDatos(formularioVacio)
  }

  return (
    <form onSubmit={manejarEnvio} className="tarjeta mb-6 grid gap-4 md:grid-cols-2" noValidate>
      <h2 className="text-lg font-semibold text-blue-950 md:col-span-2">
        {productoEnEdicion ? 'Editar producto' : 'Nuevo producto'}
      </h2>

      <div>
        <label className="etiqueta" htmlFor="nombre">Nombre</label>
        <input id="nombre" name="nombre" value={datos.nombre} onChange={manejarCambio}
          className="campo" placeholder="Ej. Arroz Diana 500 g" />
        {errores.nombre && <p className="mensaje-error">{errores.nombre}</p>}
      </div>

      <div>
        <label className="etiqueta" htmlFor="categoria">Categoría</label>
        <input id="categoria" name="categoria" value={datos.categoria} onChange={manejarCambio}
          className="campo" placeholder="Ej. Abarrotes" />
        {errores.categoria && <p className="mensaje-error">{errores.categoria}</p>}
      </div>

      <div className="md:col-span-2">
        <label className="etiqueta" htmlFor="descripcion">Descripción</label>
        <textarea id="descripcion" name="descripcion" value={datos.descripcion}
          onChange={manejarCambio} className="campo" rows={2}
          placeholder="Descripción del producto" />
        {errores.descripcion && <p className="mensaje-error">{errores.descripcion}</p>}
      </div>

      <div>
        <label className="etiqueta" htmlFor="precio">Precio (COP)</label>
        <input id="precio" name="precio" type="number" min="0" value={datos.precio}
          onChange={manejarCambio} className="campo" placeholder="5000" />
        {errores.precio && <p className="mensaje-error">{errores.precio}</p>}
      </div>

      <div>
        <label className="etiqueta" htmlFor="stock">Cantidad disponible</label>
        <input id="stock" name="stock" type="number" min="0" step="1" value={datos.stock}
          onChange={manejarCambio} className="campo" placeholder="20" />
        {errores.stock && <p className="mensaje-error">{errores.stock}</p>}
      </div>

      <div>
        <label className="etiqueta" htmlFor="estado">Estado</label>
        <select id="estado" name="estado" value={datos.estado} onChange={manejarCambio}
          className="campo">
          <option value="activo">Activo</option>
          <option value="inactivo">Inactivo</option>
        </select>
      </div>

      <div className="flex items-end gap-2 md:justify-end">
        {alCancelar && (
          <button type="button" onClick={alCancelar} className="boton-secundario">
            Cancelar
          </button>
        )}
        <button type="submit" className="boton-primario">
          {productoEnEdicion ? 'Guardar cambios' : 'Agregar producto'}
        </button>
      </div>
    </form>
  )
}
