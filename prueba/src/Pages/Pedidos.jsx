import { useState } from 'react'
import PedidoTabla, { PedidoDetalle } from '../components/PedidoTabla'

export default function Pedidos({ pedidos, alCambiarEstado }) {
  const [pedidoSeleccionadoId, setPedidoSeleccionadoId] = useState(null)
  const [mensajeError, setMensajeError] = useState('')

  const pedidosOrdenados = [...pedidos].reverse()
  const pedidoSeleccionado = pedidos.find((p) => p.id === pedidoSeleccionadoId)

  function cambiarEstado(pedidoId, nuevoEstado) {
    setMensajeError('')
    try {
      alCambiarEstado(pedidoId, nuevoEstado)
    } catch (error) {
      setMensajeError(error.message)
    }
  }

  return (
    <section>
      <h2 className="titulo-pagina">Pedidos</h2>

      {mensajeError && (
        <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{mensajeError}</p>
      )}

      <PedidoTabla
        pedidos={pedidosOrdenados}
        pedidoSeleccionadoId={pedidoSeleccionadoId}
        alSeleccionar={setPedidoSeleccionadoId}
        alCambiarEstado={cambiarEstado}
      />

      {pedidoSeleccionado && (
        <PedidoDetalle
          pedido={pedidoSeleccionado}
          alCerrar={() => setPedidoSeleccionadoId(null)}
        />
      )}
    </section>
  )
}
