import { obtenercliente, eliminarcliente } from "./API.js";

(function () {
    const listado = document.querySelector('#listado-clientes');
    const exportarExcelBtn = document.getElementById('exportar-empleados-excel');
    document.addEventListener('DOMContentLoaded', mostrarEmpleados);
    listado.addEventListener('click', confirmarEliminar);
    exportarExcelBtn.addEventListener('click', exportarAExcel);
    async function mostrarEmpleados() {
        const clientes = await obtenercliente();

        clientes.forEach(cliente => {
            const { codCliente,nombres,apellidos,telefono,dni,distritos,fec_Registro} = cliente;

            const row = document.createElement('tr');
            row.innerHTML += `
                <td >
                    <p class="text-gray-700">${codCliente}</p>
                </td>
                <td >
                    <p class="text-sm leading-5 font-medium text-gray-700 text-lg font-bold"> ${nombres} </p>
                    <p class="text-sm leading-10 text-gray-700"> ${apellidos} </p>
                </td>
                <td >
                    <p class="text-gray-700">${dni}</p>
                </td>
                 <td >    
                    <p class="text-gray-600">${distritos?.distrito || 'Sin distrito'}</p>
                </td>
                
                <td >    
                    <p class="text-gray-600">${telefono}</p>
                </td>
                <td >    
                    <p class="text-gray-600">${fec_Registro}</p>
                </td>
                <td class="px-6 py-4 whitespace-no-wrap border-b border-gray-200 text-sm leading-5">
                    <a href="editarcliente.html?id=${codCliente}" class="btn btn-sm btn-warning me-2 transition">
                    <i class="fas fa-edit mr-1"></i> Editar
                    </a>
                    <a href="#" data-cliente="${codCliente}" class="btn btn-sm btn-danger transition eliminar">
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
                eliminarcliente(empleadoId);
                
            }
        }
    }
    async function exportarAExcel() {
        const empleados = await obtenercliente();

        // Formatear los datos para Excel
        const datosParaExportar = empleados.map(({ codCliente,nombres,apellidos,telefono,dni,distritos,fec_Registro }) => ({
            'ID Cliente': codCliente,
            'Nombres': nombres,
            'Apellidos': apellidos,
            'Teléfono': telefono,
            'Dni': dni,
            'Distritos': distritos?.distrito ,
            'Fecha de Registro': fec_Registro,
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