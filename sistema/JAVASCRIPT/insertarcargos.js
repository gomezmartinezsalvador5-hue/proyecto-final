import { obtenerCargo, eliminarCargo } from "./API.js";

(function () {
    const listado = document.querySelector('#listado-clientes');

    document.addEventListener('DOMContentLoaded', mostrarCargos);
    listado.addEventListener('click', confirmarEliminar);

    async function mostrarCargos() {
        const cargos = await obtenerCargo();

        cargos.forEach(cargot => {
            const { cargo, codCargo } = cargot;

            const row = document.createElement('tr');
            row.innerHTML += `
                <td>
                    <p class="text-gray-700">${codCargo}</p>
                </td>
                <td>
                    <p class="text-gray-700">${cargo}</p>
                </td>
                
                <td class="px-6 py-4 whitespace-no-wrap border-b border-gray-200 text-sm leading-5">
                    <a href="editarcargo.html?id=${codCargo}" class="btn btn-sm btn-warning me-2 transition">
                    <i class="fas fa-edit mr-1"></i> Editar
                    </a>
                    <a href="#" data-cliente="${codCargo} "class="btn btn-sm btn-danger transition eliminar">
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
                eliminarCargo(clienteId);
                
            }
        }
    }

})();