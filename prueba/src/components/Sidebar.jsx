const opcionesMenu = [
  { id: 'inicio', texto: 'Inicio' },
  { id: 'productos', texto: 'Productos' },
  { id: 'crearPedido', texto: 'Realizar pedido' },
  { id: 'pedidos', texto: 'Pedidos' },
]

export default function Sidebar({ paginaActiva, cambiarPagina }) {
  return (
    <aside className="bg-blue-950 p-4 text-white md:min-h-screen md:w-60 md:shrink-0">
      <div className="mb-4 md:mb-8">
        <h1 className="text-xl font-bold">VeciPa'Ya 2</h1>
        <p className="text-xs text-violet-300">Panel administrativo</p>
      </div>

      <nav className="flex flex-wrap gap-2 md:flex-col">
        {opcionesMenu.map((opcion) => (
          <button
            key={opcion.id}
            onClick={() => cambiarPagina(opcion.id)}
            className={`cursor-pointer rounded-lg px-3 py-2 text-left text-sm transition ${
              paginaActiva === opcion.id
                ? 'bg-violet-600 font-medium'
                : 'text-blue-100 hover:bg-blue-900'
            }`}
          >
            {opcion.texto}
          </button>
        ))}
      </nav>
    </aside>
  )
}
