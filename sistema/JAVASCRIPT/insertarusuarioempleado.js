import { obtenerUsuarioEmpleado, eliminarUsuarioEmpleado } from "./API.js";

(function () {
    const listado = document.querySelector('#listado-clientes');
    const exportarExcelBtn = document.getElementById('exportar-empleados-excel'); // Botón para exportar a Excel

    document.addEventListener('DOMContentLoaded', mostrarDistrito);
    listado.addEventListener('click', confirmarEliminar);
    exportarExcelBtn.addEventListener('click', exportarAExcel); // Escuchar el evento del botón de exportación

    async function mostrarDistrito() {
        const usuariosempleados = await obtenerUsuarioEmpleado();

        usuariosempleados.forEach(usuarios => {
            const { codEmpleado, codUsuario, password, fec_Registro, estado_Usuario } = usuarios;

            const row = document.createElement('tr');
            row.innerHTML += `
                <td >
                    <p class="text-gray-700">${codEmpleado}</p>
                </td>
                <td >
                    <p class="text-gray-700">${codUsuario}</p>
                </td>
                <td >
                    <p class="text-gray-700">${password}</p>
                </td>
                <td >
                    <p class="text-gray-700">${fec_Registro}</p>
                </td>
                <td >
                    <p class="text-gray-700">${estado_Usuario}</p>
                </td>
                <td class="px-6 py-4 whitespace-no-wrap border-b border-gray-200 text-sm leading-5">
                    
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
            const clienteId = e.target.dataset.cliente;

            const confirmar = confirm('¿Deseas eliminar este registro?');
            if (confirmar) {
                eliminarUsuarioEmpleado(clienteId);
            }
        }
    }

    async function exportarAExcel() {
        const usuariosempleados = await obtenerUsuarioEmpleado();

        // Formatear los datos para Excel
        const datosParaExportar = usuariosempleados.map(({ codEmpleado, codUsuario, password, fec_Registro, estado_Usuario }) => ({
            'ID Empleado': codEmpleado,
            'Código Usuario': codUsuario,
            'Contraseña': password,
            'Fecha de Registro': fec_Registro,
            'Estado de Usuario': estado_Usuario
        }));

        // Crear una hoja de trabajo de Excel
        const worksheet = XLSX.utils.json_to_sheet(datosParaExportar);

        // Crear un libro de trabajo
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Usuarios Empleados");

        // Descargar el archivo Excel
        XLSX.writeFile(workbook, 'usuarios_empleados.xlsx');
    }
})();