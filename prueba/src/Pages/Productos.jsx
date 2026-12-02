import { useState } from 'react'
import ProductoForm from '../components/ProductoForm'
import ProductoLista from '../components/ProductoLista'
import {
  actualizarProducto,
  agregarProducto,
  eliminarProducto,
  obtenerProductosVisibles,
} from '../services/productos'

export default function Productos({ productos, setProductos }) {
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [productoEnEdicion, setProductoEnEdicion] = useState(null)
  const [busqueda, setBusqueda] = useState('')
  const [categoriaFiltro, setCategoriaFiltro] = useState('')
  const [estadoFiltro, setEstadoFiltro] = useState('')

  const productosVisibles = obtenerProductosVisibles(productos)
  const categorias = [...new Set(productosVisibles.map((p) => p.categoria))]

  const productosFiltrados = productosVisibles.filter(
    (producto) =>
      producto.nombre.toLowerCase().includes(busqueda.trim().toLowerCase()) &&
      (categoriaFiltro === '' || producto.categoria === categoriaFiltro) &&
      (estadoFiltro === '' || producto.estado === estadoFiltro),
  )

  function guardarProducto(datos) {
    if (productoEnEdicion) {
      setProductos(actualizarProducto(productos, productoEnEdicion.id, datos))
    } else {
      setProductos(agregarProducto(productos, datos))
    }
    cerrarFormulario()
  }

  function pedirEliminacion(producto) {
    const confirmado = window.confirm(`¿Eliminar "${producto.nombre}"?`)
    if (confirmado) setProductos(eliminarProducto(productos, producto.id))
  }

  function abrirEdicion(producto) {
    setProductoEnEdicion(producto)
    setMostrarFormulario(true)
  }

  function cerrarFormulario() {
    setProductoEnEdicion(null)
    setMostrarFormulario(false)
  }

  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="titulo-pagina mb-0">Productos</h2>
        {!mostrarFormulario && (
          <button onClick={() => setMostrarFormulario(true)} className="boton-primario">
            Agregar producto
          </button>
        )}
      </div>

      {mostrarFormulario && (
        <ProductoForm
          // La key reinicia el formulario al cambiar entre crear y editar.
          key={productoEnEdicion?.id ?? 'nuevo'}
          productoEnEdicion={productoEnEdicion}
          alGuardar={guardarProducto}
          alCancelar={cerrarFormulario}
        />
      )}

      <div className="mb-4 grid gap-3 md:grid-cols-3">
        <input
          value={busqueda}
          onChange={(evento) => setBusqueda(evento.target.value)}
          className="campo"
          placeholder="Buscar por nombre..."
          aria-label="Buscar producto por nombre"
        />
        <select
          value={categoriaFiltro}
          onChange={(evento) => setCategoriaFiltro(evento.target.value)}
          className="campo"
          aria-label="Filtrar por categoría"
        >
          <option value="">Todas las categorías</option>
          {categorias.map((categoria) => (
            <option key={categoria} value={categoria}>{categoria}</option>
          ))}
        </select>
        <select
          value={estadoFiltro}
          onChange={(evento) => setEstadoFiltro(evento.target.value)}
          className="campo"
          aria-label="Filtrar por estado"
        >
          <option value="">Todos los estados</option>
          <option value="activo">Activo</option>
          <option value="inactivo">Inactivo</option>
        </select>
      </div>

      <ProductoLista
        productos={productosFiltrados}
        alEditar={abrirEdicion}
        alEliminar={pedirEliminacion}
      />
    </section>
  )
}
