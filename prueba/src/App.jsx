import { useState } from 'react'
import Sidebar from './components/Sidebar'
import useLocalStorage from './hooks/useLocalStorage'
import CrearPedido from './Pages/CrearPedido'
import Inicio from './Pages/Inicio'
import Pedidos from './Pages/Pedidos'
import Productos from './Pages/Productos'
import { actualizarEstadoPedido, crearPedido } from './services/pedidos'

export default function App() {
  const [paginaActiva, setPaginaActiva] = useState('inicio')
  const [productos, setProductos] = useLocalStorage('vecipaya.productos', [])
  const [pedidos, setPedidos] = useLocalStorage('vecipaya.pedidos', [])

  // Los errores de negocio se lanzan desde los servicios y los muestra cada página.
  function registrarPedido({ cliente, direccion, items }) {
    const resultado = crearPedido({ productos, pedidos, cliente, direccion, items })
    setProductos(resultado.productos)
    setPedidos(resultado.pedidos)
  }

  function cambiarEstadoPedido(pedidoId, nuevoEstado) {
    const resultado = actualizarEstadoPedido({ productos, pedidos, pedidoId, nuevoEstado })
    setProductos(resultado.productos)
    setPedidos(resultado.pedidos)
  }

  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <Sidebar paginaActiva={paginaActiva} cambiarPagina={setPaginaActiva} />

      <main className="flex-1 p-4 md:p-8">
        {paginaActiva === 'inicio' && <Inicio productos={productos} pedidos={pedidos} />}
        {paginaActiva === 'productos' && (
          <Productos productos={productos} setProductos={setProductos} />
        )}
        {paginaActiva === 'crearPedido' && (
          <CrearPedido productos={productos} alCrearPedido={registrarPedido} />
        )}
        {paginaActiva === 'pedidos' && (
          <Pedidos pedidos={pedidos} alCambiarEstado={cambiarEstadoPedido} />
        )}
      </main>
    </div>
  )
}
