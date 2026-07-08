import {nuevoPedido} from './API.js';
import {mostrarAlerta} from './funcionesusuario.js';
import { obtenerCliente3, obtenerEmpleadp3,obtenerTipoPedido3 } from './API.js';
(function(){
    const formulario = document.querySelector('#formularioNuevoPedidos')
    const selectCliente = document.querySelector('#codCliente');
    const selectEmpleado = document.querySelector('#codEmpleado');
    const selectTipoPedido = document.querySelector('#codTipoPedido');
    const clienteSeleccionada = document.querySelector('#clienteSeleccionada');
    const empleadoSeleccionada = document.querySelector('#empleadoSeleccionada');
    const tipopedidoSeleccionada = document.querySelector('#tipopedidoSeleccionada');

    document.addEventListener('DOMContentLoaded', async () => {
       
        const clientes = await obtenerCliente3();
        const selectclientes = document.querySelector('#codCliente');
        clientes.forEach(clientet => {
            const option = document.createElement('option');
            option.value = clientet.codCliente;
            option.textContent = clientet.nombres;
            selectclientes.appendChild(option);
        });

        
        const empleados = await obtenerEmpleadp3();
        const selectempleados = document.querySelector('#codEmpleado');
        empleados.forEach(empleadot => {
            const option = document.createElement('option');
            option.value = empleadot.codEmpleado;
            option.textContent = empleadot.nombres;
            selectempleados.appendChild(option);
        });

        const cargos = await obtenerTipoPedido3();
        const selecttipoPedidos = document.querySelector('#codTipoPedido');
        cargos.forEach(tipoPedidot => {
            const option = document.createElement('option');
            option.value = tipoPedidot.codTipoPedido;
            option.textContent = tipoPedidot.tipoPedido;
            selecttipoPedidos.appendChild(option);
        });
    });
    // Event listeners para actualizar la tabla en tiempo real
    selectCliente.addEventListener('change', () => {
        const selectedClienteText = selectCliente.options[selectCliente.selectedIndex].text;
        clienteSeleccionada.textContent = selectedClienteText !== 'Seleccionar Cliente' ? selectedClienteText : '-';
    });

    selectEmpleado.addEventListener('change', () => {
        const selectedEmpleadoText = selectEmpleado.options[selectEmpleado.selectedIndex].text;
        empleadoSeleccionada.textContent = selectedEmpleadoText !== 'Seleccionar Empleado' ? selectedEmpleadoText : '-';
    });
    selectTipoPedido.addEventListener('change', () => {
        const selectedTipoText = selectTipoPedido.options[selectTipoPedido.selectedIndex].text;
        tipopedidoSeleccionada.textContent = selectedTipoText !== 'Seleccionar Tipos' ? selectedTipoText : '-';
    });
    

    formulario.addEventListener('submit',validardistrito);

    async function validardistrito(e) {
        e.preventDefault();
      
        const codCliente = selectCliente.value || '';  
        const codEmpleado = selectEmpleado.value || '';        
        const codTipoPedido = selectTipoPedido.value || '';      
        const fec_Pedido = document.querySelector('#fec_Pedido').value || '';
        const fec_Entrega = document.querySelector('#fec_Entrega').value || '';
        const estado_Pedido = document.querySelector('#estado_Pedido').value || '';
        const obsEstadoPedido = document.querySelector('#obsEstadoPedido').value || '';
       
        const pedidos= {
            codCliente,
            codEmpleado,
            codTipoPedido,
            fec_Pedido,
            fec_Entrega,
            estado_Pedido,
            obsEstadoPedido
           
        }
        

        // Validación de campos y contraseña
        if (codCliente === '' || codEmpleado === '', codTipoPedido === '' || fec_Pedido === ''|| fec_Entrega === '', estado_Pedido === '' || obsEstadoPedido === ''
          
        ) {
            mostrarAlerta('Tiene que llenar los campos son obligatorios');
        }  else {
            nuevoPedido(pedidos);
        }
    } 
   
})();