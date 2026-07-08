import { obtenerpagoventa, eliminarpagoventa } from "./API.js";

(function () {
    const listado = document.querySelector('#listado-clientes');
    const exportarExcelBtn = document.getElementById('exportar-empleados-excel');
    document.addEventListener('DOMContentLoaded', mostrarEmpleados);
    listado.addEventListener('click', confirmarEliminar);
    exportarExcelBtn.addEventListener('click', exportarAExcel); 
    async function mostrarEmpleados() {
        const productos = await obtenerpagoventa();

        productos.forEach(pagoventa => {
            const { codPagoVenta,pedidos,cliente,formaPago,total} = pagoventa;

            const row = document.createElement('tr');
            row.innerHTML += `
                <td >
                    <p class="text-gray-700">${codPagoVenta}</p>
                </td>
                <td >    
                    <p class="text-gray-600">${pedidos?.numPedido || 'Sin numeroperidod'}</p>
                </td>
                
                <td >
                    <p class="text-gray-700">${cliente?.nombres || 'Sin cliente'}</p>
                </td>
                <td >    
                    <p class="text-gray-600">${formaPago?.formaPago || 'Sin formapago'}</p>
                </td>
                <td >    
                    <p class="text-gray-600">${total}</p>
                </td>
               
                <td class="px-6 py-4 whitespace-no-wrap border-b border-gray-200 text-sm leading-5">
                    <a href="editarpagoventa.html?id=${codPagoVenta}" class="btn btn-sm btn-warning me-2 transition">
                    <i class="fas fa-edit mr-1"></i> Editar
                    </a>
                    <a href="#" data-cliente="${codPagoVenta}" class="btn btn-sm btn-danger transition eliminar">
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
                eliminarpagoventa(empleadoId);
                
            }
        }
    }
    async function exportarAExcel() {
        const empleados = await obtenerpagoventa();

        // Formatear los datos para Excel
        const datosParaExportar = empleados.map(({ codPagoVenta, pedidos, cliente, formaPago, total}) => ({
            'ID PAGOVENTA': codPagoVenta,
            'Pedido': pedidos?.numPedido || 'Sin distrito',
            'Cliente': cliente?.nombres || 'Sin área',
            'formaPago': formaPago?.formaPago || 'Sin cargo',
            'Estado': total
        }));

        // Crear una hoja de trabajo de Excel
        const worksheet = XLSX.utils.json_to_sheet(datosParaExportar);

        // Crear un libro de trabajo
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Empleados");

        // Descargar el archivo Excel
        XLSX.writeFile(workbook, 'empleados.xlsx');
    }
})();