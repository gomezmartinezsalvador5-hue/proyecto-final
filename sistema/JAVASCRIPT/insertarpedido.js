import { obtenerPedido, eliminarpedido } from "./API.js";

(function () {
    const listado = document.querySelector('#listado-clientes');

    document.addEventListener('DOMContentLoaded', mostrarEmpleados);
    listado.addEventListener('click', confirmarEliminar);

    async function mostrarEmpleados() {
        const empleados = await obtenerPedido();

        empleados.forEach(pedido => {
            const {numPedido,cliente,empleado,tipoPedido,fec_Pedido,fec_Entrega,estado_Pedido,obsEstadoPedido } = pedido;

            const row = document.createElement('tr');
            row.innerHTML += `
                <td >
                    <p class="text-gray-700">${numPedido}</p>
                </td>
               
                <td >
                    <p class="text-gray-700">${cliente?.nombres || 'sin nombre'}</p>
                </td>
                 <td >
                    <p class="text-gray-700">${empleado?.nombres || 'sin nombre'}</p>
                </td>
                 <td >
                    <p class="text-gray-700">${tipoPedido?.tipoPedido || 'sin nombre'}</p>
                </td>
                 
                <td >    
                    <p class="text-gray-600">${fec_Pedido}</p>
                </td>
                 <td >    
                    <p class="text-gray-600">${fec_Entrega}</p>
                </td>
                <td >    
                    <p class="text-gray-600">${estado_Pedido}</p>
                </td>
                <td >    
                    <p class="text-gray-600">${obsEstadoPedido}</p>
                </td>
                <td class="px-6 py-4 whitespace-no-wrap border-b border-gray-200 text-sm leading-5">
                    <a href="editarpedido.html?id=${numPedido}" class="btn btn-sm btn-warning me-2 transition">
                    <i class="fas fa-edit mr-1"></i> Editar
                    </a>
                    <a href="#" data-cliente="${numPedido}" class="btn btn-sm btn-danger transition eliminar">
                     <i class="fas fa-trash-alt mr-1"></i> Eliminar
                    </a>
                </td>
            `;
            listado.appendChild(row);
        });
    }

    function confirmarEliminar(e) {
        if (e.target.classList.contains('eliminar')) {
            const empleadoId = e.target.dataset.cliente;

            const confirmar = confirm('¿Deseas eliminar este registro?');
            if (confirmar) {
                eliminarpedido(empleadoId);
                
            }
        }
    }

})();