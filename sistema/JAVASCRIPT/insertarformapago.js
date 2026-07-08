import { obtenerFormaPago, eliminarFormaPago } from "./API.js";

(function () {
    const listado = document.querySelector('#listado-clientes');

    document.addEventListener('DOMContentLoaded', mostrarMarcas);
    listado.addEventListener('click', confirmarEliminar);

    async function mostrarMarcas() {
        const marcas = await obtenerFormaPago();

        marcas.forEach(format => {
            const { formaPago, codFormaPago } = format;

            const row = document.createElement('tr');
            row.innerHTML += `
                <td >
                    <p class="text-gray-700">${codFormaPago}</p>
                </td>
                <td >
                    <p class="text-gray-700">${formaPago}</p>
                </td>
                
                <td class="px-6 py-4 whitespace-no-wrap border-b border-gray-200 text-sm leading-5">
                    
                    <a href="#" data-cliente="${codFormaPago}" class="btn btn-sm btn-danger transition eliminar">
                    <i class="fas fa-trash-alt mr-1"></i> Eliminar
                    </a>
                </td>
            `;
            listado.appendChild(row);
        });
    }

    function confirmarEliminar(e) {
        if (e.target.classList.contains('eliminar')) {
            const clienteId = e.target.dataset.cliente;

            const confirmar = confirm('¿Deseas eliminar este registro?');
            if (confirmar) {
                eliminarFormaPago(clienteId);
                
            }
        }
    }

})();