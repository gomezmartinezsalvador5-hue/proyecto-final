import {obtenerpedido2, obtenercliente5,obtenerempleado5,obtenerTipoPedido5,editarpedido } from "./API.js";
(function(){

    //campos del formulario
        const codClienteinput = document.querySelector('#codCliente');
        const codEmpleadoinput =  document.querySelector('#codEmpleado');
        const codTipoPedidoinput = document.querySelector('#codTipoPedido'); ;        
        const fec_Pedidoinput = document.querySelector('#fec_Pedido');
        const fec_Entregainput = document.querySelector('#fec_Entrega');
        const estado_Pedidoinput = document.querySelector('#estado_Pedido');
        const obsEstadoPedidoinput = document.querySelector('#obsEstadoPedido');
        
        const idInput = document.querySelector('#id');


    document.addEventListener('DOMContentLoaded',async ()=>{

    const parametrosURL = new URLSearchParams(window.location.search)
    const idEmpleado = parseInt(parametrosURL.get('id')); 

    try {
        
        await cargarCliente(idEmpleado);  
        await cargarEmpleado(idEmpleado);
        await cargarTipoPedido(idEmpleado); 


        const pedido = await obtenerpedido2(idEmpleado)
        mostrarEmplado1(pedido)


     
        const formulario = document.querySelector('#formularioEditarPedido1')
    formulario.addEventListener('submit',validarEmpleado)
    } catch (error) {
        console.error('Error al cargar los datos:', error);
    }
})

async function cargarCliente(idEmpleado) { 
            
    const clientes = await obtenercliente5();
    clientes.forEach(clientet => {
        const option = document.createElement('option');
        option.value = clientet.codCliente;
        option.textContent = clientet.nombres;
        codClienteinput.appendChild(option);
    });

    
    const clientess = await obtenerpedido2(idEmpleado);
    codClienteinput.value = clientess.codCliente;
    
}

async function cargarEmpleado(idEmpleado) { 
    const empleados = await obtenerempleado5();
    empleados.forEach(empleadot => {
        const option = document.createElement('option');
        option.value = empleadot.codEmpleado;
        option.textContent = empleadot.nombres;
        codEmpleadoinput.appendChild(option);
});


const empleadoss = await obtenerpedido2(idEmpleado);
codEmpleadoinput.value = empleadoss.codEmpleado;
 
} 

async function cargarTipoPedido(idEmpleado) { 
    const tipos = await obtenerTipoPedido5();
    tipos.forEach(tipost => {
        const option = document.createElement('option');
        option.value = tipost.codTipoPedido;
        option.textContent = tipost.tipoPedido;
        codTipoPedidoinput.appendChild(option);
});


const tiposs = await obtenerpedido2(idEmpleado);
codTipoPedidoinput.value = tiposs.codTipoPedido;
 
} 


function mostrarEmplado1(materiale){
    const  {numPedido,
        codCliente,
        codEmpleado,
        codTipoPedido,
        fec_Pedido,
        fec_Entrega,
        estado_Pedido,
        obsEstadoPedido
         } = materiale 
  
        
        codClienteinput.value=codCliente;
        codEmpleadoinput.value=codEmpleado;
        codTipoPedidoinput.value=codTipoPedido;
        fec_Pedidoinput.value=fec_Pedido;
        
        fec_Entregainput.value=fec_Entrega;
        estado_Pedidoinput.value=estado_Pedido;
        obsEstadoPedidoinput.value=obsEstadoPedido;
        idInput.value = numPedido
}
function validarEmpleado(e){
    e.preventDefault()
    const pedidot ={
       
        codCliente:codClienteinput.value,
        codEmpleado:codEmpleadoinput.value,
        codTipoPedido:codTipoPedidoinput.value,
        fec_Pedido:fec_Pedidoinput.value,
        
        fec_Entrega:fec_Entregainput.value,
        estado_Pedido:estado_Pedidoinput.value,
        obsEstadoPedido:obsEstadoPedidoinput.value,
        numPedido: parseInt(idInput.value)
    }
    //validamos 
    if(codClienteinput === '' || codEmpleadoinput === '', codTipoPedidoinput === '' || fec_Pedidoinput === ''|| fec_Entregainput === '', estado_Pedidoinput === '' || obsEstadoPedidoinput === ''
        ){
        mostrarAlerta('Tiene que llenar los campos')
    }
    
    editarpedido(pedidot)
}
})()