import {obtenerpagoventa2, obtenercliente6,obtenerNumpedido6,obtenerFormaPago6,editarpagoventa } from "./API.js";
(function(){

    //campos del formulario
        const numPedidoinput = document.querySelector('#numPedido');
        const codClienteinput =  document.querySelector('#codCliente');
        const codFormaPagoinput = document.querySelector('#codFormaPago'); ;        
        const totalinput = document.querySelector('#total');
        const idInput = document.querySelector('#id');


    document.addEventListener('DOMContentLoaded',async ()=>{

    const parametrosURL = new URLSearchParams(window.location.search)
    const idEmpleado = parametrosURL.get('id'); 

    try {
        
        await cargarCliente(idEmpleado);  
        await cargarNumpedido(idEmpleado);
        await cargarFormadePago(idEmpleado); 


        const pedido = await obtenerpagoventa2(idEmpleado)
        mostrarEmplado1(pedido)


     
        const formulario = document.querySelector('#formularioEditarPagoventa1')
    formulario.addEventListener('submit',validarEmpleado)
    } catch (error) {
        console.error('Error al cargar los datos:', error);
    }
})

async function cargarCliente(idEmpleado) { 
            
    const clientes = await obtenercliente6();
    clientes.forEach(clientet => {
        const option = document.createElement('option');
        option.value = clientet.codCliente;
        option.textContent = clientet.nombres;
        codClienteinput.appendChild(option);
    });

    
    const clientess = await obtenerpagoventa2(idEmpleado);
    codClienteinput.value = clientess.codCliente;
    
}

async function cargarNumpedido(idEmpleado) { 
    const nums = await obtenerNumpedido6();
    nums.forEach(numpt => {
        const option = document.createElement('option');
        option.value = numpt.numPedido;
        option.textContent = numpt.numPedido;
        numPedidoinput.appendChild(option);
});


const empleadoss = await obtenerpagoventa2(idEmpleado);
numPedidoinput.value = empleadoss.numPedido;
 
} 

async function cargarFormadePago(idEmpleado) { 
    const formas = await obtenerFormaPago6();
    formas.forEach(formt => {
        const option = document.createElement('option');
        option.value = formt.codFormaPago;
        option.textContent = formt.formaPago;
        codFormaPagoinput.appendChild(option);
});


const formasp = await obtenerpagoventa2(idEmpleado);
codFormaPagoinput.value = formasp.codFormaPago;
 
} 


function mostrarEmplado1(materiale){
    const  {codPagoVenta,
        numPedido,
        codCliente,
        codFormaPago,
        total
         } = materiale 
  
        numPedidoinput.value=numPedido;
        codClienteinput.value=codCliente;
        codFormaPagoinput.value=codFormaPago;
        totalinput.value=total;
        idInput.value = codPagoVenta
}
function validarEmpleado(e){
    e.preventDefault()
    const pedidot ={
       
        numPedido:numPedidoinput.value,
        codCliente:codClienteinput.value,
        codFormaPago:codFormaPagoinput.value,
        total:parseFloat(totalinput.value).toFixed(2),
        codPagoVenta: idInput.value
    }
    //validamos 
    if(codClienteinput === '' || numPedidoinput === '', codFormaPagoinput === '' || totalinput === ''
        ){
        mostrarAlerta('Tiene que llenar los campos')
    }
    
    editarpagoventa(pedidot)
}
})()