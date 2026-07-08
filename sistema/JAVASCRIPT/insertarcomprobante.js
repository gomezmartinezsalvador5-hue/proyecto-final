import { obtenercomprobante, obtenerDetalle2, eliminarcomprobante } from "./API.js";

(function () {
    const listado = document.querySelector('#listado-clientes');
     listado.addEventListener('click', confirmarEliminar);
    const exportarExcelBtn = document.getElementById('exportar-empleados-excel');
    const buscarSerieInput = document.getElementById('buscar-Serie');
    let comprobantes = []; // Variable para almacenar los comprobantes

    document.addEventListener('DOMContentLoaded', mostrarEmpleados);
    exportarExcelBtn.addEventListener('click', exportarAExcel);
    buscarSerieInput.addEventListener('input', buscarPorNumeroSerie);

    async function mostrarEmpleados() {
        comprobantes = await obtenercomprobante(); // Guarda los comprobantes en la variable
        actualizarTabla(comprobantes); // Muestra todos los comprobantes inicialmente
    }

    function actualizarTabla(data) {
        listado.innerHTML = ''; // Limpia la tabla antes de agregar nuevas filas

        data.forEach(comprobante => {
            const { numSerie, pedidos, empleado, tipoComprobante, fecEmision, estado_Comprobante,subtotal,igv,total } = comprobante;

            const row = document.createElement('tr');
            row.innerHTML += `
                <td >
                    <p class="text-gray-700">${numSerie}</p>
                </td>
                <td >    
                    <p class="text-gray-600">${pedidos?.numPedido || 'Sin numeropedido'}</p>
                </td>
                <td >
                    <p class="text-gray-700">${empleado?.nombres || 'Sin cliente'}</p>
                </td>
                <td >    
                    <p class="text-gray-600">${tipoComprobante?.tipoComprobante || 'Sin formapago'}</p>
                </td>
                <td >    
                    <p class="text-gray-600">${fecEmision}</p>
                </td>
                <td >    
                    <p class="text-gray-600">${estado_Comprobante}</p>
                </td>
                 <td >    
                    <p class="text-gray-600">${subtotal}</p>
                </td>
                 <td >    
                    <p class="text-gray-600">${igv}</p>
                </td>
                 <td >    
                    <p class="text-gray-600">${total}</p>
                </td>
                <td >
                    
                    <a href="#" data-cliente="${numSerie}" class="btn btn-sm btn-danger transition eliminar">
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
                    eliminarcomprobante(empleadoId);
                    
                }
            }
        }
    async function exportarAExcel() {
        const empleados = await obtenercomprobante();

        // Formatear los datos para Excel
        const datosParaExportar = empleados.map(({ numSerie, pedidos, empleado, tipoComprobante, fecEmision, estado_Comprobante}) => ({
            'Serie Comprobante': numSerie,
            'Pedido': pedidos?.numPedido,
            'Empleado': empleado?.nombres,
            'Tipo Comprobante': tipoComprobante?.tipoComprobante,
            'Fecha de Emision': fecEmision,
            'Estado': estado_Comprobante,
           
        }));

        // Crear una hoja de trabajo de Excel
        const worksheet = XLSX.utils.json_to_sheet(datosParaExportar);

        // Crear un libro de trabajo
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Empleados");

        // Descargar el archivo Excel
        XLSX.writeFile(workbook, 'Comprobante.xlsx');
    }
    async function buscarPorNumeroSerie(e) {
        const textoBusqueda = e.target.value.toLowerCase(); // Captura el texto de búsqueda y lo convierte a minúsculas
        const resultados = comprobantes.filter(comprobante =>
            comprobante.numSerie.toLowerCase().includes(textoBusqueda)
        ); // Filtra los comprobantes que coincidan con el número de serie
        actualizarTabla(resultados); // Actualiza la tabla con los resultados

        if (resultados.length === 1) {
            const comprobanteSeleccionado = resultados[0];
            const numeroPedido = comprobanteSeleccionado.pedidos?.numPedido;

            if (!numeroPedido) {
                alert('Este número de serie no tiene un número de pedido asociado.');
                return;
            }

            const detalleComprobante = await obtenerDetalle2(numeroPedido); // Filtrar detalles solo para el número de pedido
            generarPDF(comprobanteSeleccionado, detalleComprobante);
        }
    }

    function generarPDF(comprobante, detalle) {
        const doc = new window.jspdf.jsPDF({
            format: [80, 160], // Ancho 80mm y altura 150mm (tipo recibo)
            unit: 'mm',
        });
        const logoUrl = '../CSS/logotaller.jpeg'; // Cambia la URL de la imagen según la ubicación del archivo
    const imgWidth = 30;  // Ancho del logo en mm
    const imgHeight = 15; // Alto del logo en mm
    doc.addImage(logoUrl, 'JPEG', 25, 5, imgWidth, imgHeight);
        // Datos del encabezado
        doc.setFontSize(8);
        doc.text("RUC: 12345678901", 40, 10, null, null, 'center');
        doc.text("Roy Production Shop", 40, 15, null, null, 'center');
        doc.text("Av. Argentina 454", 40, 20, null, null, 'center');

        // Línea divisora
        doc.setLineWidth(0.5);
        doc.line(5, 25, 75, 25);

        // Datos del comprobante
        doc.setFontSize(10);
        doc.text(`Serie: ${comprobante.numSerie}`, 5, 30);
        doc.text(`Cliente: ${comprobante.pedidos?.cliente?.nombres || 'Desconocido'}`, 5, 35);
        doc.text(`Empleado: ${comprobante.empleado?.nombres || 'Desconocido'}`, 5, 40);

        // Línea divisora
        doc.line(5, 45, 75, 45);

        // Detalle de productos vendidos
        doc.setFontSize(9);
        doc.text("Descripción", 5, 50);
        doc.text("Cant.", 45, 50);
        doc.text("Precio", 60, 50);

        let yPosition = 55;
        detalle.forEach(item => {
            const descripcion = item.producto?.descripcion || 'N/A';
            const cantidad = item.cantidad || '0';
            const precio = `S/ ${item.precioUnitario?.toFixed(2) || '0.00'}`;

            // Dividir descripción larga
            const lineasDescripcion = doc.splitTextToSize(descripcion, 40);
            doc.text(lineasDescripcion[0], 5, yPosition);
            doc.text(`${cantidad}`, 45, yPosition);
            doc.text(`${precio}`, 60, yPosition);

            // Si hay más líneas de descripción, mostrar abajo
            for (let i = 1; i < lineasDescripcion.length; i++) {
                yPosition += 4;
                doc.text(lineasDescripcion[i], 5, yPosition);
            }

            yPosition += 7;
        });

       // === Cálculo de totales ===
    const total = detalle.reduce((acc, item) => acc + item.cantidad * item.precioUnitario, 0);
    const subtotal = total / 1.18;
    const igv = total - subtotal;

    // Mostrar los importes
    yPosition += 5;
    doc.setFontSize(10);
    doc.text(`Subtotal: S/ ${subtotal.toFixed(2)}`, 5, yPosition);
    yPosition += 5;
    doc.text(`IGV (18%): S/ ${igv.toFixed(2)}`, 5, yPosition);
    yPosition += 5;
    doc.setFontSize(12);
    doc.text(`Total: S/ ${total.toFixed(2)}`, 5, yPosition);


        // Guardar el PDF
        doc.save(`comprobante_${comprobante.numSerie}.pdf`);
    }
})();
