Gestión de productos y pedidos

Aplicación web para administrar el catálogo de un comercio local y los pedidos de sus clientes. Prueba técnica de practicantes.

## Tecnologías

- React 19 + Vite
- JavaScript (ES modules)
- Tailwind CSS 4
- LocalStorage para la persistencia (no requiere backend)

## Instalación y ejecución

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # compilación de producción
npm run lint     # revisión de código
```

## Funcionalidades

- **Inicio:** resumen con totales de productos y pedidos, y últimos pedidos.
- **Productos:** crear, listar, editar, eliminar, buscar por nombre y filtrar por categoría y estado.
- **Realizar pedido:** catálogo de productos activos, carrito con cantidades y total automático.
- **Pedidos:** consulta, detalle y cambio de estado.

## Estructura

```
src/
├── components/   Piezas de interfaz reutilizables
├── pages/        Una página por sección del menú
├── services/     Reglas de negocio (funciones puras, sin React)
├── hooks/        useLocalStorage
└── utils/        Formato y validaciones
```

## Decisiones técnicas

- **Lógica separada de la interfaz:** `services/pedidos.js` y `services/productos.js` contienen las reglas (validar stock, descontar, devolver inventario, transiciones de estado). Reciben el estado actual y devuelven el nuevo.
- **Histórico de pedidos:** cada pedido guarda una copia del nombre y precio de sus productos. La eliminación de productos es lógica (`eliminado: true`), por lo que no afecta pedidos anteriores.
- **Inventario:** se descuenta al crear el pedido. Al cancelar un pedido pendiente o en preparación se devuelve una sola vez (campo `inventarioDevuelto`).
- **Estados:** Pendiente → En preparación → En camino → Entregado. Solo se puede cancelar desde Pendiente o En preparación. Entregado y Cancelado son finales.
- **Navegación:** estado de React (`paginaActiva`) en lugar de React Router, suficiente para cuatro secciones.

## Limitación

Los datos viven en el LocalStorage del navegador: no se comparten entre dispositivos ni usuarios.

## Dificultades y soluciones

Dificultades a la hora de realizar la logica de los pedidos,dificil cuando no tienes mucha expericencia haciendo este tipo de logicas y solo creas paginas webs informativas. tambien demore como 30 minutos solucionando un error que tneia en el panel de producto que al agregar producto no se llamaba el componente productoForm.

el primero lo solucione con ayuda de inteligencia artifical y el de la llamada de componente solo fue llamar el componente con el nombre correcto

por lo general uso css pero decidi incluir tailwind (aprendiendo aun )con el uso de IA para que el codigo quedara mas compacto y no se dividiera tanto. 