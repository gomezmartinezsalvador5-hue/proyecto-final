import { obtenerMaterial, eliminarMaterial } from "./API.js";

(function () {
    const listado = document.querySelector('#listado-clientes');
    const exportarExcelBtn = document.getElementById('exportar-empleados-excel'); // Botón para exportar a Excel
    document.addEventListener('DOMContentLoaded', mostrarEmpleados);
    listado.addEventListener('click', confirmarEliminar);
    exportarExcelBtn.addEventListener('click', exportarAExcel); 
    async function mostrarEmpleados() {
        const materiales = await obtenerMaterial();

        materiales.forEach(materialt => {
            const { codMaterial,marca,tipoMaterial,material,precio_Compra,ancho,alto,espesor,stock,descripcion,estado_Material} = materialt;

            const row = document.createElement('tr');
            row.innerHTML += `
                <td >
                    <p class="text-gray-700">${codMaterial}</p>
                </td>
                
                <td >
                    <p class="text-sm leading-5 font-medium text-gray-700 text-lg font-bold"> ${marca?.marca || 'Sin area'} </p>
                    <p class="text-sm leading-10 text-gray-700"> ${tipoMaterial?.tipoMaterial || 'Sin cargos'} </p>
                </td>
                <td >
                    <p class="text-sm leading-5 font-medium text-gray-700 text-lg font-bold"> ${material} </p>
                    <p class="text-sm leading-10 text-gray-700"> ${precio_Compra} </p>
                </td>
                <td >
                    <p class="text-sm leading-5 font-medium text-gray-700 text-lg font-bold"> ${ancho} </p>
                    <p class="text-sm leading-10 text-gray-700"> ${alto} </p>
                </td>
                <td >
                    <p class="text-sm leading-5 font-medium text-gray-700 text-lg font-bold"> ${espesor} </p>
                    <p class="text-sm leading-10 text-gray-700"> ${stock} </p>
                </td>
                <td >
                    <p class="text-gray-700">${descripcion}</p>
                </td>
                <td >    
                    <p class="text-gray-600">${estado_Material}</p>
                </td>
                <td class="px-6 py-4 whitespace-no-wrap border-b border-gray-200 text-sm leading-5">
                    <a href="editarmaterial.html?id=${codMaterial}" class="btn btn-sm btn-warning me-2 transition">
                    <i class="fas fa-edit mr-1"></i> Editar
                    </a>
                    <a href="#" data-cliente="${codMaterial}" class="btn btn-sm btn-danger transition eliminar">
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
                eliminarMaterial(empleadoId);
                
            }
        }
    }
    async function exportarAExcel() {
        const usuariosempleados = await obtenerMaterial();

        // Formatear los datos para Excel
        const datosParaExportar = usuariosempleados.map(({ codMaterial,marca,tipoMaterial,material,precio_Compra,ancho,alto,espesor,stock,descripcion,estado_Material}) => ({
            'ID Empleado': codMaterial,
            'marca': marca?.marca,
            'tipo material': tipoMaterial?.tipoMaterial,
            'material': material,
            'precio de compra': precio_Compra,
            'ancho': ancho,
            'alto': alto,
            'espesor': espesor,
            'stock': stock,
            'descripcion': descripcion,
            'estado_Material': estado_Material
        }));

        // Crear una hoja de trabajo de Excel
        const worksheet = XLSX.utils.json_to_sheet(datosParaExportar);

        // Crear un libro de trabajo
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Usuarios Empleados");

        // Descargar el archivo Excel
        XLSX.writeFile(workbook, 'material.xlsx');
    }

})();