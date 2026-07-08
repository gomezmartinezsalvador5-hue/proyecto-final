import { obtenerTipoMaterial, eliminarTipoMaterial} from "./API.js";

(function () {
    const listado = document.querySelector('#listado-clientes');

    document.addEventListener('DOMContentLoaded', mostrarTipos);
    listado.addEventListener('click', confirmarEliminar);

    async function mostrarTipos() {
        const tipos = await obtenerTipoMaterial();

        tipos.forEach(tipot => {
            const { tipoMaterial, codTipoMaterial } = tipot;

            const row = document.createElement('tr');
            row.innerHTML += `
                <td >
                    <p class="text-gray-700">${codTipoMaterial}</p>
                </td>
                <td >
                    <p class="text-gray-700">${tipoMaterial}</p>
                </td>
                
                <td class="px-6 py-4 whitespace-no-wrap border-b border-gray-200 text-sm leading-5">
                    <a href="editartipomaterial.html?id=${codTipoMaterial}" class="btn btn-sm btn-warning me-2 transition">
                    <i class="fas fa-edit mr-1"></i> Editar
                    </a>
                    <a href="#" data-cliente="${codTipoMaterial}" class="btn btn-sm btn-danger transition eliminar">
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
                eliminarTipoMaterial(clienteId);
                
            }
        }
    }

})();