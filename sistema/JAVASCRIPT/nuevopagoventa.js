import { obtenerPedidos7, obtenerClientes7,obtenerFormasDePago7,crearPagoVenta} from './API.js';
import {mostrarAlerta} from './funcionesusuario.js';
(function(){
    const formulario = document.querySelector('#formularioPagoVenta')
    const selectPedido = document.querySelector('#numPedido');
    const selectCliente = document.querySelector('#codCliente');
    const selectFormaPago = document.querySelector('#codFormaPago');
    const pedidoSeleccionada = document.querySelector('#pedidoSeleccionada');
    const clienteSeleccionada = document.querySelector('#clienteSeleccionada');
    const formapagoSeleccionada = document.querySelector('#formapagoSeleccionada');
    
    document.addEventListener('DOMContentLoaded', async () => {

       
        const pedidos = await obtenerPedidos7();
        const selectPedidos = document.querySelector('#numPedido');
        pedidos.forEach(pedido => {
            const option = document.createElement('option');
            option.value = pedido.numPedido;
            option.textContent = pedido.numPedido;
            selectPedidos.appendChild(option);
        });

        const clientes = await obtenerClientes7();
        const selectClientes = document.querySelector('#codCliente');
        clientes.forEach(cliente => {
            const option = document.createElement('option');
            option.value = cliente.codCliente;
            option.textContent = cliente.nombres;
            selectClientes.appendChild(option);
        });

        const formasPago = await obtenerFormasDePago7();
        const selectFormasPago = document.querySelector('#codFormaPago');
        formasPago.forEach(forma => {
            const option = document.createElement('option');
            option.value = forma.codFormaPago;
            option.textContent = forma.formaPago;
            selectFormasPago.appendChild(option);
        });

      
    });
    // Event listeners para actualizar la tabla en tiempo real
    selectPedido.addEventListener('change', () => {
        const selectedPedidoText = selectPedido.options[selectPedido.selectedIndex].text;
        pedidoSeleccionada.textContent = selectedPedidoText !== 'Seleccionar Pedido' ? selectedPedidoText : '-';
    });

    selectCliente.addEventListener('change', () => {
        const selectedClienteText = selectCliente.options[selectCliente.selectedIndex].text;
        clienteSeleccionada.textContent = selectedClienteText !== 'Seleccionar Cliente' ? selectedClienteText : '-';
    });
    selectFormaPago.addEventListener('change', () => {
        const selectedFormaText = selectFormaPago.options[selectFormaPago.selectedIndex].text;
        formapagoSeleccionada.textContent = selectedFormaText !== 'Seleccionar Forma' ? selectedFormaText : '-';
    });

    formulario.addEventListener('submit',validardistrito);

    async function validardistrito(e) {
        e.preventDefault();
        const codPagoVenta = document.querySelector('#codPagoVenta').value
        const numPedido = selectPedido.value || '';  
        const codCliente = selectCliente.value || '';
        const codFormaPago = selectFormaPago.value || '';
        const total = parseFloat(document.querySelector('#total').value || 0).toFixed(2);
       
        const pagoventa= {
            codPagoVenta,
            numPedido,
            codCliente,
            codFormaPago,
            total
        }
        
        // Validación de campos y contraseña
        if (numPedido === '' || codCliente === '', codFormaPago === '' || total === '' || codPagoVenta === ''
        ) {
            mostrarAlerta('Tiene que llenar los campos son obligatorios');
        }  else {
            crearPagoVenta(pagoventa);
        }
    } 
    
})();