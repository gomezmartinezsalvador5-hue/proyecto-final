import { obtenerPedidos8, obtenerEmpleado8,obtenerTipoComprobante8,crearComprobante,obtenerDetalle2} from './API.js';
import {mostrarAlerta} from './funcionesusuario.js';
(function(){
    const formulario = document.querySelector('#formularioComprobante')
    const selectPedido = document.querySelector('#numPedido');
    const selectEmpleado = document.querySelector('#codEmpleado');
    const selectTipoComprobante = document.querySelector('#codTipoComprobante');
    const pedidoSeleccionada = document.querySelector('#pedidoSeleccionada');
    const empleadoSeleccionada = document.querySelector('#empleadoSeleccionada');
    const tipoComprobanteSeleccionada = document.querySelector('#tipoComprobanteSeleccionada');
    
    document.addEventListener('DOMContentLoaded', async () => {

       
        const pedidos = await obtenerPedidos8();
        const selectPedidos = document.querySelector('#numPedido');
        pedidos.forEach(pedido => {
            const option = document.createElement('option');
            option.value = pedido.numPedido;
            option.textContent = pedido.numPedido;
            selectPedidos.appendChild(option);
        });

        const empleados = await obtenerEmpleado8();
        const selectEmpleados = document.querySelector('#codEmpleado');
        empleados.forEach(empleado => {
            const option = document.createElement('option');
            option.value = empleado.codEmpleado;
            option.textContent = empleado.nombres;
            selectEmpleados.appendChild(option);
        });

        const tipocomprobantes = await obtenerTipoComprobante8();
        const selecttipo = document.querySelector('#codTipoComprobante');
        tipocomprobantes.forEach(tipo => {
            const option = document.createElement('option');
            option.value = tipo.codTipoComprobante;
            option.textContent = tipo.tipoComprobante; 
            selecttipo.appendChild(option);
        });

      
    });
    // Event listeners para actualizar la tabla en tiempo real
    selectPedido.addEventListener('change', async () => {
    const selectedPedidoText = selectPedido.options[selectPedido.selectedIndex].text;
    pedidoSeleccionada.textContent = selectedPedidoText !== 'Seleccionar Pedido' ? selectedPedidoText : '-';

    const numPedido = selectPedido.value;
    if (numPedido) {
        try {
            // Esperar a que se resuelva la promesa
            const detalles = await obtenerDetalle2(numPedido);

            if (!Array.isArray(detalles)) {
                console.error('obtenerDetalle2 no devolvió un array:', detalles);
                return;
            }

           const totalDetalle = detalles.reduce((acc, item) => acc + (item.cantidad * item.precioUnitario), 0);

// Sacar subtotal e IGV
const subtotal = totalDetalle / 1.18;
const igv = totalDetalle - subtotal;

// Mostrar en los inputs
document.querySelector('#subtotal').value = subtotal.toFixed(2);
document.querySelector('#igv').value = igv.toFixed(2);
document.querySelector('#total').value = totalDetalle.toFixed(2);
        } catch (error) {
            console.error('Error al obtener detalles del pedido:', error);
        }
    }
});

    selectEmpleado.addEventListener('change', () => {
        const selectedEmpleadoText = selectEmpleado.options[selectEmpleado.selectedIndex].text;
        empleadoSeleccionada.textContent = selectedEmpleadoText !== 'Seleccionar Empleado' ? selectedEmpleadoText : '-';
    });
    selectTipoComprobante.addEventListener('change', () => {
        const selectedtipocText = selectTipoComprobante.options[selectTipoComprobante.selectedIndex].text;
        tipoComprobanteSeleccionada.textContent = selectedtipocText !== 'Seleccionar Forma' ? selectedtipocText : '-';
    });

    formulario.addEventListener('submit',validardistrito);

    async function validardistrito(e) {
        e.preventDefault();
        const numSerie = document.querySelector('#numSerie').value
        const numPedido = selectPedido.value || '';  
        const codEmpleado = selectEmpleado.value || '';
        const codTipoComprobante = selectTipoComprobante.value || '';
        const fecEmision = document.querySelector('#fecEmision').value
        const formato = document.querySelector('#formato').value
        const estado_Comprobante = document.querySelector('#estado_Comprobante').value

         const subtotal = parseFloat(document.querySelector('#subtotal').value) || 0;
    const igv = parseFloat(document.querySelector('#igv').value) || 0;
    const total = parseFloat(document.querySelector('#total').value) || 0;
       
        const tiposc= {
            numSerie,
            numPedido,
            codEmpleado,
            codTipoComprobante,
            fecEmision,
            formato,
            estado_Comprobante,
            subtotal,
        igv,
        total
        }
        
        // Validación de campos y contraseña
        if (numPedido === '' || codTipoComprobante === '', codEmpleado === '' || fecEmision === '' || numSerie === '' || formato === '' || estado_Comprobante === ''
        ) {
            mostrarAlerta('Tiene que llenar los campos son obligatorios');
        }  else {
            crearComprobante(tiposc);
        }
    } 
    
})();