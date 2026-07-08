import { obtenerproducto, eliminarproducto } from "./API.js";

(function () {
    const listado = document.querySelector('#listado-clientes');

    document.addEventListener('DOMContentLoaded', mostrarEmpleados);
    listado.addEventListener('click', confirmarEliminar);

    async function mostrarEmpleados() {
        const productos = await obtenerproducto();

        productos.forEach(productoo => {
            const { codProducto,material,precio_Venta,stock,descripcion,foto} = productoo;

            const row = document.createElement('tr');
            row.innerHTML += `
                <td >
                    <p class="text-gray-700">${codProducto}</p>
                </td>
                <td >    
                    <p class="text-gray-600">${material?.material || 'Sin cargos'}</p>
                </td>
                
                <td >
                    <p class="text-gray-700">${precio_Venta}</p>
                </td>
                <td >    
                    <p class="text-gray-600">${stock}</p>
                </td>
                <td >    
                    <p class="text-gray-600">${descripcion}</p>
                </td>
                <td >    
                   
                    <img src="data:image/jpeg;base64,${foto}" alt="Foto de ${descripcion}" class="img-thumbnail rounded-circle" style="width: 64px; height: 64px; object-fit: cover;">
                </td>
                <td class="px-6 py-4 whitespace-no-wrap border-b border-gray-200 text-sm leading-5">
                    <a href="editarproducto.html?id=${codProducto}" class="btn btn-sm btn-warning me-2 transition">
                    <i class="fas fa-edit mr-1"></i> Editar
                    </a>
                    <a href="#" data-cliente="${codProducto}" class="btn btn-sm btn-danger transition eliminar">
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
                eliminarproducto(empleadoId);
                
            }
        }
    }

})();