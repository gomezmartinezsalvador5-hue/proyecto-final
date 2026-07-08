import { obtenerDetallesPedido } from './API.js'; // Asegúrate de que esta función esté correctamente importada

document.addEventListener('DOMContentLoaded', async () => {
    const detallesPedidoTableBody = document.querySelector('#detalle-pedido-body');
    const totalVentaField = document.querySelector('#total-venta');
    
    // Función para cargar los detalles del pedido
    async function cargarDetallesPedido(numPedido) {
        try {
            const detalles = await obtenerDetallesPedido(numPedido);
            if (detalles && detalles.length > 0) {
                detallesPedidoTableBody.innerHTML = '';
                let totalPedido = 0;
    
                detalles.forEach(detalle => {
                    const row = document.createElement('tr');
                    const totalProducto = detalle.cantidad * detalle.precioUnitario;
    
                    row.innerHTML = `
                        <td class="py-2 px-4 border-b">${detalle.numPedido}</td>
                        <td class="py-2 px-4 border-b">${detalle.tipoMaterial}</td>
                        <td class="py-2 px-4 border-b">${detalle.producto}</td>
                        <td class="py-2 px-4 border-b">${detalle.cantidad}</td>
                        <td class="py-2 px-4 border-b">${detalle.precioUnitario.toFixed(2)}</td>
                        <td class="py-2 px-4 border-b">${totalProducto.toFixed(2)}</td>
                    `;
                    detallesPedidoTableBody.appendChild(row);
    
                    totalPedido += totalProducto;
                });
    
                totalVentaField.textContent = `$${totalPedido.toFixed(2)}`;
            } else {
                detallesPedidoTableBody.innerHTML = '<tr><td colspan="6" class="py-2 text-center">No hay detalles para mostrar.</td></tr>';
            }
        } catch (error) {
            console.error('Error al cargar los detalles del pedido:', error);
        }
    }
    

    // Cargar detalles cuando se carga la página
    await cargarDetallesPedido();
});
