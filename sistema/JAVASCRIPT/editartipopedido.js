import { obtenerTipoPedido1, editarTipoPedido } from "./API.js";
(function(){

    //campos del formulario
        const tipoPedidoinput = document.querySelector('#tipoPedido');
        const idInput = document.querySelector('#id');


    document.addEventListener('DOMContentLoaded',async ()=>{

    const parametrosURL = new URLSearchParams(window.location.search)
    const idMarca = parametrosURL.get('id') //este codigo metra el id

    const areas = await obtenerTipoPedido1(idMarca)
    mostrarMarca1(areas)

    //submit al formulario
    const formulario = document.querySelector('#formularioEditarTipoPedido')
    formulario.addEventListener('submit',validarMarca)
})
function mostrarMarca1(tipos){
    const  {tipoPedido,codTipoPedido} = tipos 
  
	tipoPedidoinput.value = tipoPedido;
    idInput.value = codTipoPedido
}
function validarMarca(e){
    e.preventDefault()
    const tipot ={
        tipoPedido:tipoPedidoinput.value,
       
        codTipoPedido: idInput.value
    }
    //validamos 
    if(tipoPedidoinput.value === ''){
        mostrarAlerta('Tiene que llenar los campos')
    }
    
    editarTipoPedido(tipot)
}
})()