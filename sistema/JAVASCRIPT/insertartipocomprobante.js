import { obtenerTipoComprobante, eliminarTipoComprobante } from "./API.js";

(function () {
    const listado = document.querySelector('#listado-clientes');

    document.addEventListener('DOMContentLoaded', mostrarAreas);
    listado.addEventListener('click', confirmarEliminar);

    async function mostrarAreas() {
        const areas = await obtenerTipoComprobante();

        areas.forEach(areat => {
            const { tipoComprobante, codTipoComprobante } = areat;

            const row = document.createElement('tr');
            row.innerHTML += `
                <td class="px-6 py-4 whitespace-no-wrap border-b border-gray-200">
                    <p class="text-gray-700">${codTipoComprobante}</p>
                </td>
                <td class="px-6 py-4 whitespace-no-wrap border-b border-gray-200">
                    <p class="text-gray-700">${tipoComprobante}</p>
                </td>
                
                <td class="px-6 py-4 whitespace-no-wrap border-b border-gray-200 text-sm leading-5">
                   
                    <a href="#" data-cliente="${codTipoComprobante}" class="btn btn-sm btn-danger transition eliminar">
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
                eliminarTipoComprobante(clienteId);
                
            }
        }
    }

})();