import { obtenerDetalle, eliminarDetalle } from "./API.js";

(function () {
    const listado = document.querySelector('#listado-clientes');
    const exportarExcelBtn = document.getElementById('exportar-empleados-excel');
    document.addEventListener('DOMContentLoaded', mostrarDetalles);
    listado.addEventListener('click', confirmarEliminar);
    exportarExcelBtn.addEventListener('click', exportarAExcel); 
    // Función para mostrar los detalles
    async function mostrarDetalles() {
        try {
            const detalles = await obtenerDetalle();

            // Limpia el listado antes de agregar nuevas filas
            listado.innerHTML = '';

            detalles.forEach(detalle => {
                const {
                    pedido,
                    producto,
                    tipoMaterial,
                    precioUnitario,
                    cantidad
                } = detalle;

                const row = document.createElement('tr');
                row.innerHTML = `
                    <td >
                        <p class="text-gray-700">${pedido?.numPedido}</p>
                    </td>
                    <td >
                        <p class="text-gray-700">${producto?.descripcion || 'Sin producto'}</p>
                    </td>
                    <td >
                        <p class="text-gray-700">${tipoMaterial?.tipoMaterial || 'Sin tipo'}</p>
                    </td>
                    <td >
                        <p class="text-gray-700">${precioUnitario ? precioUnitario.toFixed(2) : '0.00'}</p>
                    </td>
                    <td >
                        <p class="text-gray-700">${cantidad || '0'}</p>
                    </td>
                    <td class="px-6 py-4 whitespace-no-wrap border-b border-gray-200 text-sm leading-5">
                    
                        <a href="#" data-id="${pedido.numPedido}" class="btn btn-sm btn-danger transition eliminar">
                            <i class="fas fa-trash-alt mr-1"></i> Eliminar
                        </a>
                    </td>
                `;
                listado.appendChild(row);
            });
        } catch (error) {
            console.error('Error al mostrar los detalles:', error);
        }
    }

    // Función para confirmar y eliminar un detalle
    function confirmarEliminar(e) {
        if (e.target.classList.contains('eliminar')) {
            const idDetalle = e.target.dataset.id;

            const confirmar = confirm('¿Deseas eliminar este detalle?');
            if (confirmar) {
                eliminarDetalle(idDetalle)
                    .then(() => {
                        alert('Detalle eliminado correctamente.');
                        mostrarDetalles(); // Actualiza la lista
                    })
                    .catch(error => {
                        console.error('Error al eliminar el detalle:', error);
                        alert('Hubo un error al eliminar el detalle.');
                    });
            }
        }
    }
    async function exportarAExcel() {
        const empleados = await obtenerDetalle();

        // Formatear los datos para Excel
        const datosParaExportar = empleados.map(({  pedido,
            producto,
            tipoMaterial,
            precioUnitario,
            cantidad}) => ({
            'NumPedido': pedido?.numPedido,
            'TipoMaterial': tipoMaterial?.tipoMaterial || 'Sin distrito',
            'producto':  producto?.descripcion  || 'Sin área',
            'cantidad': cantidad || 'Sin cargo',
            'precio unitario': precioUnitario
        }));

        // Crear una hoja de trabajo de Excel
        const worksheet = XLSX.utils.json_to_sheet(datosParaExportar);

        // Crear un libro de trabajo
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Empleados");

        // Descargar el archivo Excel
        XLSX.writeFile(workbook, 'detallepedidos.xlsx');
    }
})();
