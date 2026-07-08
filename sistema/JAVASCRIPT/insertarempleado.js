import { obtenerempleado, eliminarempleado } from "./API.js";

(function () {
    const listado = document.querySelector('#listado-clientes');
    const exportarExcelBtn = document.getElementById('exportar-empleados-excel');

    document.addEventListener('DOMContentLoaded', () => {
        mostrarEmpleados();
    });
    listado.addEventListener('click', confirmarEliminar);
    exportarExcelBtn.addEventListener('click', exportarAExcel);

    async function mostrarEmpleados() {
        const empleados = await obtenerempleado();

        empleados.forEach(empleado => {
            const { codEmpleado, nombres, apellidos, telefono, fec_Contrato, distritos, areas, cargos, estado_Empleado, foto } = empleado;

            const row = document.createElement('tr');
            row.innerHTML += `
                <td >
                    <p class="text-gray-700">${codEmpleado}</p>
                </td>
                <td >
                    <p class="text-sm leading-5 font-medium text-gray-700 text-lg font-bold"> ${nombres} </p>
                    <p class="text-sm leading-10 text-gray-700"> ${apellidos} </p>
                </td>
                <td >
                    <p class="text-gray-700">${telefono}</p>
                </td>
                <td >    
                    <p class="text-gray-600">${fec_Contrato}</p>
                </td>
                <td >    
                    <p class="text-gray-600">${distritos?.distrito || 'Sin distrito'}</p>
                </td>
                <td >
                    <p class="text-sm leading-5 font-medium text-gray-700 text-lg font-bold"> ${areas?.area || 'Sin area'} </p>
                    <p class="text-sm leading-10 text-gray-700"> ${cargos?.cargo || 'Sin cargos'} </p>
                </td>
                <td >    
                    <p class="text-gray-600">${estado_Empleado}</p>
                </td>
                <td >    
                <td>
                    <img src="data:image/jpeg;base64,${foto}" alt="Foto de ${nombres}" class="img-thumbnail rounded-circle" style="width: 64px; height: 64px; object-fit: cover;">
                </td>

                </td>
                <td class="px-6 py-4 whitespace-no-wrap border-b border-gray-200 text-sm leading-5">
                    <a href="editarempleado.html?id=${codEmpleado}" class="btn btn-sm btn-warning me-2 transition">
                        <i class="fas fa-edit mr-1"></i> Editar
                    </a>
                    <a href="#" data-cliente="${codEmpleado}" class="btn btn-sm btn-danger transition eliminar">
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
                eliminarempleado(empleadoId);
            }
        }
    }

    async function exportarAExcel() {
        const empleados = await obtenerempleado();

        // Formatear los datos para Excel
        const datosParaExportar = empleados.map(({ codEmpleado, nombres, apellidos, telefono, fec_Contrato, distritos, areas, cargos, estado_Empleado }) => ({
            'ID Empleado': codEmpleado,
            'Nombres': nombres,
            'Apellidos': apellidos,
            'Teléfono': telefono,
            'Fecha de Contrato': fec_Contrato,
            'Distrito': distritos?.distrito || 'Sin distrito',
            'Área': areas?.area || 'Sin área',
            'Cargo': cargos?.cargo || 'Sin cargo',
            'Estado': estado_Empleado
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
